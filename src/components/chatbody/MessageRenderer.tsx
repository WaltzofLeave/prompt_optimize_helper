import React from 'react';
import ReactMarkdown from 'react-markdown';
import 'github-markdown-css/github-markdown.css';
import 'katex/dist/katex.css';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { coy } from 'react-syntax-highlighter/dist/esm/styles/prism';

// 消息接口定义
interface Message {
    role: 'user' | 'assistant';
    content: string;
}

const MessageRenderer: React.FC<{ message: Message }> = ({ message }) => {
    // 处理内容，将 \[ \] 和 \(\) 替换为 KaTeX 支持的格式
    const processLatex = (content: string) => {
        // 将 \[ \] 包裹的公式转换为 $$ ... $$
        content = content.replace(/\\\[(.*?)\\\]/g, '$$$$$1$$');  // 匹配 \[ \] 之间的内容
        // 将 \( \) 包裹的公式转换为 $ ... $
        content = content.replace(/\\\((.*?)\\\)/g, '$$$1$');   // 匹配 \( \) 之间的内容
        return content;
    };

    // 渲染 Markdown 和 LaTeX
    const renderMarkdown = (content: string) => {
        // 先处理 LaTeX
        const processedContent = processLatex(content);

        return (
            <ReactMarkdown
                children={processedContent}
                remarkPlugins={[remarkMath]} // 使用 remark-math 插件
                rehypePlugins={[rehypeKatex]} // 使用 rehype-katex 插件
                components={{
                    h1: 'h3',
                    h2: 'h4',
                    h3: 'h5',
                    h4: 'h6',
                    code({ node, inline, className, children, ...props }) {
                        const match = /language-(\w+)/.exec(className || '');
                        return !inline && match ? (
                            <SyntaxHighlighter
                                children={String(children).replace(/\n$/, '')}
                                style={coy}
                                language={match[1]}
                                PreTag="div"
                                {...props}
                            />
                        ) : (
                            <code className={className} {...props}>
                                {children}
                            </code>
                        );
                    },
                }}
            />
        );
    };

    return (
        <div className="markdown-body">
            <div>{renderMarkdown(message.content)}</div>
        </div>
    );
};

export default MessageRenderer;
