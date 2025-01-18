import { ChatListResponse } from './types';

export const getChatList = async (): Promise<ChatListResponse> => {
    try {
        const response = await fetch('/api/chat-list');
        const data: ChatListResponse = await response.json();
        return data;
    }catch (error: unknown) {  // 添加 unknown 类型
        if (error instanceof Error) {
            throw error; // 直接抛出原始错误
        }
        // 如果不是 Error 实例，转换成 Error
        throw new Error(typeof error === 'string' ? error : 'Failed to fetch chat list');
    }
};