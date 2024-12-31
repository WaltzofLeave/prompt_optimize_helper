import React, { createContext, useContext, useState, ReactNode } from 'react';

// 定义 Context 存储的数据类型
interface ChatContextType {
    selectedChatId: string | null;
    setSelectedChatId: (id: string | null) => void;
}

// 创建一个空的 Context
const ChatContext = createContext<ChatContextType | undefined>(undefined);

// 创建提供者组件
export const ChatProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [selectedChatId, setSelectedChatId] = useState<string | null>(null);

    return (
        <ChatContext.Provider value={{ selectedChatId, setSelectedChatId }}>
            {children}
        </ChatContext.Provider>
    );
};

// 创建一个钩子来简化访问 Context
export const useChatContext = (): ChatContextType => {
    const context = useContext(ChatContext);
    if (!context) {
        throw new Error('useChatContext must be used within a ChatProvider');
    }
    return context;
};
