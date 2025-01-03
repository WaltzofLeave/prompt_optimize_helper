import React from 'react';
import ChatGPTAvatar from "@/components/chatbody/ChatGPTArticle.tsx";
import UserArticle from "@/components/chatbody/UserArticle.tsx";

export interface Message {
    role: string;
    content: string;
}

interface ChatBodyContentProps {
    messages: Message[];  // 接收来自父组件的消息对象数组
    output: string;  // 当前流式拼接的消息
}

const ChatBodyContent: React.FC<ChatBodyContentProps> = ({ messages, output }) => {
    console.log(messages)
    return (
        <div className="overflow-y-auto flex-1 overflow-x-hidden">
            <div className="mx-auto flex flex-1 gap-4 text-left text-base md:gap-5 lg:gap-6 md:max-w-3xl lg:max-w-[40rem] xl:max-w-[48rem]">
                <div className="flex-1">
                    <div className="mb-2">
                        <UserArticle content={"123123123aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa"}></UserArticle>

                        {messages.map((message, index) => (
                            message.role === 'user'
                                ? <UserArticle key={index} content={message.content} />
                                : <ChatGPTAvatar key={index} content={message.content} />
                        ))}

                        {/* 显示拼接后的聊天内容 */}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ChatBodyContent;