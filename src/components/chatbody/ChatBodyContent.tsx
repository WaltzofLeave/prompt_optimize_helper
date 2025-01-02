import React, { useEffect, useState } from 'react';

interface OpenAIRequestModel {
    frequency_penalty?: number;
    logit_bias?: null;
    max_tokens?: number;
    messages: Message[];
    model: string;
    n?: number;
    presence_penalty?: number;
    stream?: boolean;
    temperature?: number;
    top_p?: number;
    user?: string;
    [property: string]: any;
}

interface Message {
    content: string;
    role: string;
    [property: string]: any;
}

const fetchStreamedData = async (setMessages: React.Dispatch<React.SetStateAction<string>>) => {
    const requestPayload: OpenAIRequestModel = {
        model: 'gpt-4o-mini', // 请根据实际情况使用模型名称
        messages: [
            {
                role: 'user',
                content: '你好，ChatGPT！',
            },
        ],
        stream: true, // 启用流式输出
        temperature: 0.7, // 设置温度
        max_tokens: 1000, // 设置最大 token 数
    };

    try {
        const response = await fetch('https://api.v3.cm/v1/chat/completions', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': 'Bearer sk-dNlvyjmxnmSRLhEr942995081c1e499091A4B477CfD1Bb99', // 请替换为实际的 API 密钥
            },
            body: JSON.stringify(requestPayload),
        });

        if (response.body) {
            const reader = response.body.getReader();
            const decoder = new TextDecoder();
            let done = false;
            let output = ''; // 用于存储拼接的结果
            while (!done) {
                const { value, done: readerDone } = await reader.read();
                done = readerDone;
                const chunk = decoder.decode(value, { stream: true });

                // 解析流式返回的每一行数据
                const data = chunk.split('\n').filter(Boolean);
                for (const line of data) {
                    // 处理 "data: [DONE]" 这种结束标志
                    if (line.includes('data: [DONE]')) {
                        console.log('Stream finished.');
                        return;
                    }

                    try {
                        // 解析 JSON 数据
                        const parsedData = JSON.parse(line);
                        const content = parsedData?.choices?.[0]?.delta?.content;
                        if (content) {
                            output += content; // 拼接返回的内容
                            setMessages(output); // 每次更新拼接后的内容
                        }
                    } catch (error) {
                        console.error('Error parsing streamed data:', error);
                    }
                }
            }
        }
    } catch (error) {
        console.error('Error fetching streamed data:', error);
    }
};

const ChatBodyContent: React.FC = () => {
    const [messages, setMessages] = useState<string>('');

    useEffect(() => {
        fetchStreamedData(setMessages);
    }, []);

    return (
        <div className="mx-auto flex flex-1 gap-4 text-base md:gap-5 lg:gap-6 md:max-w-3xl lg:max-w-[40rem] xl:max-w-[48rem] overflow-hidden">
            <div className="flex-1">
                {/* 显示拼接后的聊天内容 */}
                <div className="bg-gray-200 p-2 rounded mb-2">
                    <span>{messages}</span>
                </div>
            </div>
        </div>
    );
};

export default ChatBodyContent;
