import React from 'react';
import {Select,SelectTrigger,SelectContent,SelectItem,SelectValue} from "@/components/ui/select.tsx";
interface ChatBodyHeadProps {
    setModelChoice: (input:string) => void;  // 接收父组件传递的触发数据获取的方法
}

const ChatBodyHead: React.FC<ChatBodyHeadProps> = ({setModelChoice}) => {
    const substitution = {"claude-3-5-sonnet-all":["gpt-4o-all"],"claude-3-5-sonnet-latest":["gpt-4o"]}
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
                                    <SelectValue placeholder="claude-3-5-sonnet-all"/>
                                    <span className="pr-1"> </span>
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="claude-3-5-sonnet-all">Claude-3.5-sonnet-all </SelectItem>
                                    <SelectItem value="gpt-4o">ChatGPT-4o</SelectItem>
                                    <SelectItem value="gpt-4o-mini">ChatGPT-4o-mini </SelectItem>
                                    <SelectItem value="gemini-1.5-pro-latest">Gemini-1.5-pro</SelectItem>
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