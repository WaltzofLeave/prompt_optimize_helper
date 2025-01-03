import React, {useState} from 'react';
import ChatBodyHead from './ChatBodyHead';
import ChatBodyContent from './ChatBodyContent';
import ChatBodyTail from "@/components/chatbody/ChatBodyTail.tsx";
import {Message} from "./ChatBodyContent";

const fetchStreamedData = async (prev_messages:Message[],setMessages: React.Dispatch<React.SetStateAction<Message[]>>, setOutput: React.Dispatch<React.SetStateAction<string>>) => {
    setMessages((prevMessages) => [
        ...prevMessages,
        { role: 'assistant',content: '' },
    ]);
    const requestPayload = {
        model: 'doubao-lite-32k',  // 请根据实际情况使用模型名称
        messages: [
            ...prev_messages,
            {
                role: 'user',
                content: '请你写一个复杂的markdown带数学公式，请不要把它放在代码块中！,并写一段代码块,请用$$来表示公式而不是\\\[',
            },
        ],
        stream: true,  // 启用流式输出
        temperature: 0.7,  // 设置温度
        max_tokens: 1000,  // 设置最大 token 数
        n: 1
    };

    try {
        const response = await fetch('https://api.v3.cm/v1/chat/completions', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': 'Bearer sk-dNlvyjmxnmSRLhEr942995081c1e499091A4B477CfD1Bb99',  // 请替换为实际的 API 密钥
            },
            body: JSON.stringify(requestPayload),
        });

        if (response.body) {
            const reader = response.body.getReader();
            const decoder = new TextDecoder();
            let done = false;
            let output_s = '';  // 用于拼接的字符串
            while (!done) {
                const { value, done: readerDone } = await reader.read();
                done = readerDone;
                const chunk = decoder.decode(value, { stream: true });

                // 解析流式返回的每一行数据
                const data = chunk.split('\n').filter(Boolean);
                for (const line of data) {
                    if (line.startsWith('data: ')) {
                        const jsonStr = line.slice(6);  // 从第6个字符开始获取
                        if (jsonStr === '[DONE]') {
                            console.log('Streaming finished');
                            return;  // 或者执行其他处理逻辑
                        }

                        try {
                            const parsedData = JSON.parse(jsonStr);
                            const content = parsedData?.choices?.[0]?.delta?.content;

                            if (content) {
                                // 拼接输出字符串
                                output_s += content;
                                setOutput(output_s);
                                setMessages((prevMessages) => [
                                    ...prevMessages.slice(0, prevMessages.length - 1),
                                    { role: 'assistant',content: output_s },
                                ]);

                                // 更新消息对象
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
    const [messages, setMessages] = useState<Message[]>([]);  // 用于存储消息对象
    const [output, setOutput] = useState<string>('');  // 用于拼接流式数据的字符串

    const handleFetchData = () => {
        fetchStreamedData(messages,setMessages, setOutput);  // 调用 fetchStreamedData 更新消息和拼接字符串
    };
    return (
        <div className="relative flex h-full max-w-full flex-1 flex-col overflow-hidden">
            <main className="relative h-full w-full flex-1 overflow-y-auto transition-width">
                <div role="presentation" className="composer-parent flex h-full flex-col focus-visible:outline-0">
                    <ChatBodyHead />
                    <ChatBodyContent messages={messages} output={output}/>
                    <ChatBodyTail onFetchData={handleFetchData}/>
                </div>
            </main>
        </div>
    );
};

export default ChatBody;
