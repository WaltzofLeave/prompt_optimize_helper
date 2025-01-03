import React from 'react';
import ChatControl from '../chatblock/ChatControl';

interface ChatBodyTailProps {
    onFetchData: (input:string) => void;  // 接收父组件传递的触发数据获取的方法
}
const ChatBodyTail: React.FC<ChatBodyTailProps> = ({ onFetchData }) => {
    return (
        <div className="relative md:pt-0 dark:border-white/20 md:border-transparent md:dark:border-transparent w-full ">
            <div className="md:pt-0 dark:border-white/20 md:border-transparent md:dark:border-transparent w-full">
                <div className="mx-auto flex flex-1 gap-4 text-base md:gap-5 lg:gap-6 md:max-w-3xl lg:max-w-[40rem] xl:max-w-[48rem]">
                    <ChatControl onFetchData={onFetchData}/>
                </div>
            </div>
            <div className="justify-center text-xs p-2" style={{ color: '#5D5D5D' }}>
                ChatGPT may be weak.Try more models.

            </div>
        </div>
    );
};

export default ChatBodyTail;