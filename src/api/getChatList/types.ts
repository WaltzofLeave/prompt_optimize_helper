export interface ChatListItem {
    chat_uuid: string;
    archived: string;
    abilities: string;
    update_time: string;
    title: string;
}
export interface ChatListResponse {
    list: ChatListItem[];
}