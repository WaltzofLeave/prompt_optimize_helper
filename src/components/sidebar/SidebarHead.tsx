import React from 'react'
import CloseSidebar from './CloseSidebar.tsx'

const SidebarHead: React.FC = () => {
    return (
        <div className="flex justify-between flex h-[60px] items-center md:h-header-height px-3">
        <span className="hidden"></span>
            <span className="flex">
        <CloseSidebar />
        </span>
        </div>
)
}

export default SidebarHead