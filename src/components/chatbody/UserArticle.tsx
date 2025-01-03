import React from 'react';

interface UserArticleProps {
    content: string;  // 用来渲染的内容
    userChatWidth?: string;  // 可选，用户自定义聊天框的宽度
}

const UserArticle: React.FC<UserArticleProps> = ({ content}) => {

    return (
        <div className="ml-[40%] bg-[#F3F3F3] rounded-2xl">
        <div className="flex  w-full flex-col gap-1 empty:hidden items-end rtl:items-start overflow-x-auto">
            <div
                className="relative max-w-[100%] rounded-3xl bg-token-message-surface px-5 py-2.5 whitespace-normal"
            >
                <div className="whitespace-pre-wrap">{content}</div>
            </div>
        </div>
        </div>
    );
};

export default UserArticle;
