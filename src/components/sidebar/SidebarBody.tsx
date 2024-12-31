import React from 'react'
import SidebarChatItem from './SidebarChatItem'
import {ChatProvider} from "@/context/ChatContext.tsx";
import SidebarModelChoose from "@/components/sidebar/SidebarModelChoose.tsx";

const SidebarBody: React.FC = () => {
    return (
        <ChatProvider>
        <div className="flex-col flex-1 transition-opacity duration-500 relative -mr-2 pr-2 overflow-y-auto">
            <div className="group/sidebar">
                <SidebarModelChoose/>
                <div
                    className="flex flex-col gap-2 text-token-text-primary text-sm h-full justify-center items-center empty:hidden mt-5 pb-2">
                    <SidebarChatItem/>
                </div>
            </div>
        </div>
        </ChatProvider>
    )
}
export default SidebarBody
