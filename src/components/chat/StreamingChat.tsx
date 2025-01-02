import React, { useState, useEffect, useRef } from 'react';

interface StreamingChatProps {
    prompt: string;
}

const StreamingChat: React.FC<StreamingChatProps> = ({ prompt }) => {
    const [messages, setMessages] = useState<string[]>([]);
    const [isStreaming, setIsStreaming] = useState<boolean>(false);
    const [error, setError] = useState<string | null>(null);
    const abortController = useRef<AbortController | null>(null);

    useEffect(() => {
        // 清理 AbortController
        return () => {
            if (abortController.current) {
                abortController.current.abort();
            }
        };
    }, []);

    const fetchStreamingResponse = async () => {
        if (isStreaming) return;

        setMessages([]);  // Clear previous messages
        setError(null);
        setIsStreaming(true);

        // Create an AbortController instance to cancel the request if needed
        const controller = new AbortController();
        abortController.current = controller;

        try {
            const res = await fetch('https://api.openai.com/v1/completions', {
                method: 'POST',
                headers: {
                    'Authorization': `Bearer YOUR_OPENAI_API_KEY`, // Replace with your OpenAI API key
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    model: 'gpt-4',
                    prompt: prompt,
                    max_tokens: 1000,
                    stream: true,
                    temperature: 0.7,
                }),
                signal: controller.signal,
            });

            if (!res.ok) {
                throw new Error('Failed to fetch streaming response');
            }

            const reader = res.body?.getReader();
            const decoder = new TextDecoder();
            let done = false;
            let result = '';

            while (!done) {
                const { value, done: readerDone } = await reader!.read();
                done = readerDone;
                result += decoder.decode(value, { stream: true });

                // Process the result and append it to the message
                setMessages((prev) => [...prev, result]);
            }
        } catch (err:any) {
            if (err.name === 'AbortError') {
                console.log('Request aborted');
            } else {
                setError(`Error: ${err.message}`);
            }
        } finally {
            setIsStreaming(false);
        }
    };

    return (
        <div>
            <button
                onClick={fetchStreamingResponse}
                disabled={isStreaming}
                className="bg-blue-500 text-white p-2 rounded"
            >
                {isStreaming ? 'Streaming...' : 'Start Streaming'}
            </button>

            {error && <div className="text-red-500 mt-2">{error}</div>}

            <div className="mt-4">
                {messages.length > 0 ? (
                    <div>
                        {messages.map((msg, index) => (
                            <p key={index} className="text-gray-800">{msg}</p>
                        ))}
                    </div>
                ) : (
                    <p className="text-gray-400">No messages yet...</p>
                )}
            </div>
        </div>
    );
};

export default StreamingChat;
