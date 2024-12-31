import React from 'react'
import SidebarHead from './SidebarHead.tsx'
import SidebarBody from './SidebarBody'

const Sidebar: React.FC = () => {
    return (
        <div className="z-[21] flex-shrink-0 overflow-x-hidden bg-token-sidebar-surface-primary max-md:!w-0 " style={{ width: '260px' }}>
            <div className="h-full w-[260px]">
                <div className="flex h-full min-h-0 flex-col">
                    <SidebarHead />
                    <SidebarBody />
                </div>
            </div>
        </div>
    )
}

export default Sidebar