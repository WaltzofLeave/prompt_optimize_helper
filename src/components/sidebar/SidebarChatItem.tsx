import React, {useEffect, useState} from 'react'
import { useChatContext } from "@/context/ChatContext.tsx";
import {getChatList} from "@/api/getChatList";

const SidebarChatItem: React.FC = () => {
    useEffect(() => {
        //const fetchChatList = async ()=>{
        //    const chatList = await getChatList();
        //}
        //fetchChatList()

    }, []);
    const { selectedChatId, setSelectedChatId } = useChatContext();
    //const [chatToday, setChatToday] = useState(selectedChatId);
    const chatToday = [
        "如何写一篇高质量的论文？",
        "什么是区块链技术？"
        ]

    // Define chat arrays
    const chatYesterday = [
        "如何写一篇高质量的论文？",
        "什么是区块链技术？",
        "如何提高英语口语？",
        "如何使用TensorFlow进行深度学习？",
        "什么是自适应学习系统？",
        "如何编写一个API？",
    ];
    const chatLastSevenDays = [
        "如何提高自己的批判性思维能力？",
        "如何学习数据科学？",
        "如何防范网络攻击？",
        "什么是黑客攻击？",
        "如何成为一名数据科学家？",
        "如何理解量子物理学的基本概念？",
        "如何优化我的学习方法？",
        "如何使用AI进行文本分析？",
        "如何使用Git进行版本控制？",
    ];
    const chatItems = [
        "如何有效地管理项目？",
        "如何进行人工智能训练？",
        "如何理解计算机视觉？",
        "如何做情感分析？",
        "什么是云计算？",
        "如何保护个人隐私？",
        "如何理解数据科学与AI的关系？",
        "什么是智能家居？",
        "如何进行面部识别技术开发？",
        "如何做情感计算？",
        "什么是神经网络？",
        "如何优化数据集？",
        "如何创建一个社交网络平台？",
        "如何进行网络爬虫开发？",
        "如何开始使用机器学习框架？",
        "什么是深度卷积神经网络（CNN）？",
        "如何用Python做机器学习？",
        "如何理解人工智能的偏见问题？",
        "如何设计一个高效的数据库系统？",
        "如何分析社交媒体数据？",
        "什么是强化学习？",
        "如何通过数据预测未来趋势？",
        "如何提升代码的可维护性？",
        "如何理解分布式系统的原理？",
        "如何创建一个智能聊天机器人？",
        "如何理解算法复杂度？",
        "如何解决计算机科学中的经典问题？",
        "什么是神经形态计算？",
        "如何使用自然语言生成文本？",
        "如何利用人工智能做健康监测？",
        "如何将人工智能应用到教育中？",
        "如何通过数据分析优化业务？",
        "如何理解跨平台开发？",
        "如何使用深度学习进行自然语言处理？",
        "如何构建一个推荐系统？",
        "如何进行人工智能的伦理审查？",
        "如何设计一个智能电网？",
        "如何使用机器学习进行图像处理？",
        "如何构建一个深度神经网络？",
        "如何提高自己的数据思维能力？",
        "如何理解人工智能的可解释性问题？",
        "什么是量子机器学习？",
        "如何设计一个智能语音助手？",
        "如何防止机器学习中的过拟合？",
        "如何通过机器学习进行语音识别？",
        "如何提高自己的编程能力？",
        "如何理解语义理解和语法分析？",
        "如何构建一个高效的算法？",
        "如何用AI进行智能推荐？",
        "如何设计并实现自动化测试？",
        "如何使用Python进行数据清洗？",
        "如何进行知识图谱构建？",
        "如何使用计算机视觉进行人脸识别？",
        "如何优化机器学习模型的性能？",
        "如何理解人工智能的自我学习能力？",
        "如何进行大数据处理？",
        "如何理解生成对抗网络（GAN）？",
        "如何在深度学习中选择合适的激活函数？",
        "如何分析数据中的异常值？",
        "如何用人工智能进行图像分类？",
        "如何在自然语言处理中使用预训练模型？",
        "如何用机器学习进行情感分析？",
        "如何设计一个智能健康监测系统？",
        "如何理解AI模型的训练过程？",
        "如何在人工智能中实现自适应学习？",
        "如何理解人工智能的反向传播算法？",
        "如何设计一个智能农业系统？",
        "如何评估机器学习模型的表现？",
        "如何用深度学习做语音合成？",
        "如何实现多模态学习？",
    ];

    // Combine all chats
    const allChats = [
        { label: "Today", chats: chatToday },
        { label: "Yesterday", chats: chatYesterday },
        { label: "Previous 7 Days", chats: chatLastSevenDays },
        { label: "Previous", chats: chatItems },
    ];

    return (
        <div className="relative w-full h-full py-2">
            {allChats.map((section, sectionIndex) => (
                <div key={sectionIndex}>
                    <div className="font-medium text-md text-left ml-2 p-2 text-[12px] border-transparent mt-4">{section.label}</div>
                    {section.chats.map((item, i) => (
                        <div
                            className={`no-draggable group rounded-lg active:opacity-90 text-sm relative text-left ml-2 p-2 text-nowrap overflow-ellipsis overflow-hidden max-w-xs hover:bg-sidebar-surface-hovered 
                                ${selectedChatId === `chat-${sectionIndex}-${i}` ? 'bg-sidebar-surface-selected' : 'bg-[var(--item-background-color)]'}`}
                            key={`${sectionIndex}-${i}`}
                            onClick={() => setSelectedChatId(`chat-${sectionIndex}-${i}`)} // Update selectedChatId based on section and index
                        >
                            {item}
                        </div>
                    ))}
                </div>
            ))}
        </div>
    );
}

export default SidebarChatItem;
