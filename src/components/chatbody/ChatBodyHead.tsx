import React from 'react';
import {Select,SelectTrigger,SelectContent,SelectItem,SelectValue} from "@/components/ui/select.tsx";

const ChatBodyHead: React.FC = () => {
    return (
        <div className="h-[56px] overflow-hidden">
            <div className="draggable no-draggable-children sticky top-0 p-3 mb-1.5 flex items-center justify-between z-10 h-header-height font-semibold bg-token-main-surface-primary max-md:hidden">
                <div className="m-auto text-base px-3 md:px-4 w-full md:px-5 lg:px-4 xl:px-5">
                    <div className="flex border-none focus:ring-0 outline-none">
                            <Select>
                                <SelectTrigger className="w-auto">
                                    <SelectValue placeholder="ChatGPT-4o"/>
                                    <span className="pr-1"> </span>
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="ChatGPT-4o ">ChatGPT-4o </SelectItem>
                                    <SelectItem value="o1-preview ">o1-preview </SelectItem>
                                    <SelectItem value="o1-mini ">o1-mini </SelectItem>
                                    <SelectItem value="ChatGPT-4o-mini ">ChatGPT-4o-mini </SelectItem>
                                    <SelectItem value="Claude-3-Sonnet ">Claude-3-Sonnet </SelectItem>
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