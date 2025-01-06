import React from 'react';
import {Select,SelectTrigger,SelectContent,SelectItem,SelectValue} from "@/components/ui/select.tsx";
interface ChatBodyHeadProps {
    setModelChoice: (input:string) => void;  // 接收父组件传递的触发数据获取的方法
}

const ChatBodyHead: React.FC<ChatBodyHeadProps> = ({setModelChoice}) => {
    const handleSelectChange = (value: string) => {
        setModelChoice(value);  // 调用父组件传递的函数，并传递选中的值
    };
    return (
        <div className="h-[56px] overflow-hidden">
            <div className="draggable no-draggable-children sticky top-0 p-3 mb-1.5 flex items-center justify-between z-10 h-header-height font-semibold bg-token-main-surface-primary max-md:hidden">
                <div className="m-auto text-base px-3 md:px-4 w-full md:px-5 lg:px-4 xl:px-5">
                    <div className="flex border-none focus:ring-0 outline-none">
                            <Select onValueChange={handleSelectChange}>
                                <SelectTrigger className="w-auto">
                                    <SelectValue placeholder="ChatGPT-4o"/>
                                    <span className="pr-1"> </span>
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="claude-3-5-sonnet-all">claude-3-5-sonnet-all </SelectItem>
                                    <SelectItem value="gpt-4o-mini">ChatGPT-4o-mini </SelectItem>
                                    <SelectItem value="doubao-lite-32k">DouBao-lite-32k </SelectItem>
                                </SelectContent>
                            </Select>

                    </div>
                    {/* 可加入模型选择、聊天设置等 */}
                </div>
            </div>
        </div>
    );
};

export default ChatBodyHead;