import React from 'react';

const ChatBodyHead: React.FC = () => {
    return (
        <div className="flex-1 overflow-hidden">
            <div className="md:pt-0 dark:border-white/20 md:border-transparent md:dark:border-transparent w-full">
                <div className="m-auto text-base px-3 md:px-4 w-full md:px-5 lg:px-4 xl:px-5">
                    {/* 可加入模型选择、聊天设置等 */}
                </div>
            </div>
        </div>
    );
};

export default ChatBodyHead;