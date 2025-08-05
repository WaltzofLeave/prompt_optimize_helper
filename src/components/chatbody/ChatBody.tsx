import React, { useState } from 'react';
import ChatBodyHead from './ChatBodyHead';
import ChatBodyContent from './ChatBodyContent';
import ChatBodyTail from "@/components/chatbody/ChatBodyTail.tsx";
import { Message } from "./ChatBodyContent";

// Function to handle streamed API responses for a specific window
const fetchStreamedData = async (
    windowIndex: number,
    prev_messages: Message[],
    setAllMessages: React.Dispatch<React.SetStateAction<Message[][]>>,
    setAllOutputs: React.Dispatch<React.SetStateAction<string[]>>,
    model_choice: string
) => {
    // Update messages for this specific window
    setAllMessages((prevAllMessages) => {
        const newAllMessages = [...prevAllMessages];
        newAllMessages[windowIndex] = [
            ...newAllMessages[windowIndex],
            { role: 'assistant', content: '' }
        ];
        return newAllMessages;
    });

    // Handle message history limitation (last 7 messages)
    var sending_messages;
    if (prev_messages.length <= 7) {
        sending_messages = [...prev_messages];
    } else {
        const l = prev_messages.length;
        sending_messages = prev_messages.slice(l - 7, l);
    }
    console.log(sending_messages);

    // Create request payload
    const requestPayload = {
        model: model_choice,
        messages: [...sending_messages],
        stream: true,
        temperature: 0.7,
        max_tokens: 1000,
        n: 1
    };

    try {
        const response = await fetch('https://api.vveai.com/v1/chat/completions', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': 'Bearer sk-dNlvyjmxnmSRLhEr942995081c1e499091A4B477CfD1Bb99',
            },
            body: JSON.stringify(requestPayload),
        });

        if (response.body) {
            const reader = response.body.getReader();
            const decoder = new TextDecoder();
            let done = false;
            let output_s = '';

            while (!done) {
                const { value, done: readerDone } = await reader.read();
                done = readerDone;
                const chunk = decoder.decode(value, { stream: true });

                // Parse each line of streamed data
                const data = chunk.split('\n').filter(Boolean);
                for (const line of data) {
                    if (line.startsWith('data: ')) {
                        const jsonStr = line.slice(6);
                        if (jsonStr === '[DONE]') {
                            return;
                        }

                        try {
                            const parsedData = JSON.parse(jsonStr);
                            const content = parsedData?.choices?.[0]?.delta?.content;

                            if (content) {
                                // Update output for this specific window
                                output_s += content;

                                setAllOutputs((prevOutputs) => {
                                    const newOutputs = [...prevOutputs];
                                    newOutputs[windowIndex] = output_s;
                                    return newOutputs;
                                });

                                // Update messages for this specific window
                                setAllMessages((prevAllMessages) => {
                                    const newAllMessages = [...prevAllMessages];
                                    const windowMessages = [...newAllMessages[windowIndex]];
                                    windowMessages[windowMessages.length - 1] = {
                                        role: 'assistant',
                                        content: output_s
                                    };
                                    newAllMessages[windowIndex] = windowMessages;
                                    return newAllMessages;
                                });
                            }
                        } catch (error) {
                            console.error('Error parsing streamed data:', error);
                        }
                    }
                }
            }
        }
    } catch (error) {
        console.error('Error fetching streamed data:', error);
    }
};

const ChatBody: React.FC = () => {
    // Array of suffixes to add to each input
    const suffixes = [
        "with detailed explanations",
        "with step-by-step breakdown",
        "summarized briefly",
        "focusing on practical applications",
        "explaining to a beginner",
        "with advanced technical details",
        "with real-world examples",
        "with pros and cons analysis",
        "focusing on historical context",
        "with future predictions",
        "with comparative analysis",
        "with visual descriptions"
    ];

    // Create state for 12 chat windows
    const [allMessages, setAllMessages] = useState<Message[][]>(
        Array(12).fill([]).map(() => [])
    );
    const [allOutputs, setAllOutputs] = useState<string[]>(Array(12).fill(''));
    const [input, setInput] = useState<string>('');
    const [systemInput, setSystemInput] = useState<string>(''); // 新增系统消息状态
    const [modelChoice, setModelChoice] = useState<string>('claude-3-5-sonnet-all');

    // Function to handle sending requests to all windows
    const handleFetchData = (input_gotten: string, model_choice: string) => {
        setInput(input_gotten);

        // For each window, add the suffix and send the request
        for (let i = 0; i < 12; i++) {
            const windowInput = input_gotten.replace(/\{\{content\}\}/g, suffixes[i]);

            // Prepare messages array with system message if provided
            const messagesToAdd: Message[] = [];

            // Add system message if it exists
            if (systemInput.trim()) {
                messagesToAdd.push({ role: "system", content: systemInput });
            }

            // Add user message
            messagesToAdd.push({ role: "user", content: windowInput });

            // Update messages for this window
            setAllMessages((prevAllMessages) => {
                const newAllMessages = [...prevAllMessages];
                newAllMessages[i] = [
                    ...newAllMessages[i],
                    ...messagesToAdd
                ];
                return newAllMessages;
            });

            // Send the request for this window
            fetchStreamedData(
                i,
                [...allMessages[i], ...messagesToAdd],
                setAllMessages,
                setAllOutputs,
                model_choice
            );
        }
    };

    return (
        <div className="relative flex h-full max-w-full flex-1 flex-col overflow-hidden">
            <main className="relative h-full w-full flex-1 overflow-y-auto transition-width">
                <div role="presentation" className="composer-parent flex h-full flex-col focus-visible:outline-0">
                    <ChatBodyHead setModelChoice={setModelChoice} />

                    {/* 系统消息输入区域 */}
                    <div className="p-4 border-b bg-gray-50">
                        <label htmlFor="system-input" className="block text-sm font-medium text-gray-700 mb-2">
                            系统消息 (System Message):
                        </label>
                        <textarea
                            id="system-input"
                            value={systemInput}
                            onChange={(e) => setSystemInput(e.target.value)}
                            placeholder="输入系统消息，将应用到所有对话窗口..."
                            className="w-full p-2 border border-gray-300 rounded-md resize-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                            rows={3}
                        />
                    </div>

                    {/* Create a 3x4 grid of chat windows */}
                    <div className="grid grid-cols-4 grid-rows-3 gap-2 p-2">
                        {Array.from({ length: 12 }).map((_, index) => (
                            <div key={index} className="border rounded p-2 overflow-hidden">
                                <div className="text-xs font-bold mb-1">
                                    {suffixes[index]}
                                </div>
                                <div className="h-[300px] overflow-y-auto">
                                    <ChatBodyContent
                                        messages={allMessages[index]}
                                        output={allOutputs[index]}
                                    />
                                </div>
                            </div>
                        ))}
                    </div>

                    <ChatBodyTail onFetchData={(input_gotten: string) =>
                        handleFetchData(input_gotten, modelChoice)
                    }/>
                </div>
            </main>
        </div>
    );
};

export default ChatBody;
