
export function chatid_f2b(sectionIndex:number,i:number,allChats:{label:string,chats:string[]}[]):number{
    let idx_before = 0;
    for(let j = 0; j <sectionIndex; j++){
        idx_before += allChats[j].chats.length
    }
    return idx_before + i
}
export function  chatid_b2f(index:number,allChats:{label:string,chats:string[]}[]):{sectionIndex:number,i:number}{
    let sectionIndex = 0
    for(let j = 0; j <allChats.length-1; j++){
        if(index >= allChats[j].chats.length){
            index -= allChats[j].chats.length
            sectionIndex += 1
        }else{
            break
        }
    }
    return {sectionIndex:sectionIndex,i:index}
}

export function chatid_str2index(chatid:string):{sectionIndex:number,i:number}{
    const match = chatid.match(/^chat-(\d+)-(\d+)$/);

    if (match) {
        try {
            const result = {
                sectionIndex: parseInt(match[1], 10),
                i: parseInt(match[2], 10)
            };
            return result
        }catch(e){
            console.error(e);
        }
    } else {
        console.error("String format is invalid");
    }
    return {
        sectionIndex:0,
        i:0
    }
}
export function chatid_index2str(sectionIndex:number,i:number):string{
    return `chat-${sectionIndex}-${i}`
}

export function processChatData(data) {
    const sortedList = data.list.sort((a, b) =>
        new Date(b.update_time).getTime() - new Date(a.update_time).getTime()
    );

    const today = new Date('2025-01-15'); // Current date from context
    const yesterday = new Date(today);
    yesterday.setDate(today.getDate() - 1);
    const sevenDaysAgo = new Date(today);
    sevenDaysAgo.setDate(today.getDate() - 7);

    const chatToday = [];
    const chatYesterday = [];
    const chatLastSevenDays = [];
    const chatItems = [];

    sortedList.forEach(chat => {
        const chatDate = new Date(chat.update_time);

        if (chatDate.toDateString() === today.toDateString()) {
            chatToday.push(chat);
        } else if (chatDate.toDateString() === yesterday.toDateString()) {
            chatYesterday.push(chat);
        } else if (chatDate > sevenDaysAgo) {
            chatLastSevenDays.push(chat);
        } else {
            chatItems.push(chat);
        }
    });

    return [
        { label: "Today", chats: chatToday },
        { label: "Yesterday", chats: chatYesterday },
        { label: "Previous 7 Days", chats: chatLastSevenDays },
        { label: "Previous", chats: chatItems },
    ];
}
