import React from 'react';
import ChatBodyHead from './ChatBodyHead';
import ChatBodyContent from './ChatBodyContent';
import ChatBodyTail from "@/components/chatbody/ChatBodyTail.tsx";

const ChatBody: React.FC = () => {
    return (
        <div className="relative flex h-full max-w-full flex-1 flex-col overflow-hidden">
            <main className="relative h-full w-full flex-1 overflow-auto transition-width">
                <div role="presentation" className="composer-parent flex h-full flex-col focus-visible:outline-0">
                    <ChatBodyHead />
                    <ChatBodyContent />
                    <ChatBodyTail/>
                </div>
            </main>
        </div>
    );
};

export default ChatBody;
