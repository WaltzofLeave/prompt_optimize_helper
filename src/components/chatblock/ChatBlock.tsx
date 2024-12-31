import React from 'react';

interface ChatBlockProps {
    message: string;
}

const ChatBlock: React.FC<ChatBlockProps> = ({ message }) => {
    return (
        <div className="flex flex-col p-2 mb-4 justify-center">
            <div className="text-token-text-primary">{message}</div>
        </div>
    );
};

export default ChatBlock;
