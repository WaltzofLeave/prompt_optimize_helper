import React from 'react';

interface UserArticleProps {
    content: string;  // 用来渲染的内容
    userChatWidth?: string;  // 可选，用户自定义聊天框的宽度
}

const UserArticle: React.FC<UserArticleProps> = ({ content}) => {

    return (
        <div className="flex mx-auto w-full flex-col gap-1 empty:hidden items-end rtl:items-start">
            <div
                className="relative max-w-[70%] rounded-3xl bg-token-message-surface px-5 py-2.5 whitespace-normal"
            >
                <div className="whitespace-pre-wrap">{content}</div>
            </div>
        </div>
    );
};

export default UserArticle;
