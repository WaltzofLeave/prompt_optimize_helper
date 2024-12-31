import React,{ useState } from "react";

const ChatControl = () => {
    const [isButtonActive, setIsButtonActive] = useState(false);
    const [text, setText] = useState('');
    const [rows, setRows] = useState(1);  // 初始行数设置为5

    // 计算文本行数
    const handleInputChange = (event: React.ChangeEvent<HTMLTextAreaElement>) => {
        const newText = event.target.value;
        setText(newText);
        const lineCount = Math.max(1, newText.split('\n').length);
        setRows(lineCount);
    };

        // 处理文本框的输入

    // 切换按钮状态
    const toggleButtonState = () => {
        setIsButtonActive((prevState) => !prevState);
    };

    return (
        <form className="w-full" onSubmit={(e) => e.preventDefault()}>
            <div className="relative flex flex-col">
                <div className="w-full bg-sidebar-surface-hovered flex cursor-text flex-col rounded-3xl px-2.5 py-1 transition-colors contain-inline-size bg-[#f4f4f4] dark:bg-token-main-surface-secondary">
                    <div
                        className="text-token-text-primary overflow-auto default-browser">
                        <textarea
                            className="w-full h-auto min-h-10 max-h-52 resize-none border-0 bg-transparent px-2 py-2 text-token-text-primary placeholder:text-token-text-secondary outline-none"
                            placeholder="Message ChatGPT"
                            data-virtualkeyboard="true"
                            value={text}
                            onChange={handleInputChange}
                            rows={rows}>
                        </textarea>

                    </div>

                    {/* SVG按钮
                    */}
                    <div className="flex justify-between items-center mt-2">
                        <button
                            type="button"
                            onClick={toggleButtonState}
                            className={`flex items-center justify-center h-8 w-8 rounded-lg ${isButtonActive ? 'bg-blue-500' : 'bg-gray-300'}`}
                            aria-label="Toggle Activation"
                        >
                            <svg
                                width="24"
                                height="24"
                                viewBox="0 0 24 24"
                                fill="none"
                                xmlns="http://www.w3.org/2000/svg"
                            >
                                <path
                                    fillRule="evenodd"
                                    clipRule="evenodd"
                                    d="M13 4C13 3.44772 13.4477 3 14 3H20C20.5523 3 21 3.44772 21 4V10C21 10.5523 20.5523 11 20 11C19.4477 11 19 10.5523 19 10V6.41421L15.2071 10.2071C14.8166 10.5976 14.1834 10.5976 13.7929 10.2071C13.4024 9.81658 13.4024 9.18342 13.7929 8.79289L17.5858 5H14C13.4477 5 13 4.55228 13 4Z"
                                    fill="currentColor"
                                ></path>
                            </svg>
                        </button>
                    </div>

                </div>
            </div>
        </form>
    );
};

export default ChatControl;
