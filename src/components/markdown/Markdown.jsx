import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import rehypeRaw from "rehype-raw";
import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";
import { oneDark } from "react-syntax-highlighter/dist/esm/styles/prism";

export const Markdown = ({ text = "" }) => {

  const cleanText = text
    .replace(/Copy\s*Download/gi, "")
    .replace(/\n{3,}/g, "\n\n")
    .trim();

  return (
    <ReactMarkdown
      remarkPlugins={[remarkGfm]}
      rehypePlugins={[rehypeRaw]}
      components={{

        p: ({ children, ...props }) => {
          return (
            <div className="markdown-paragraph" {...props}>
              {children}
            </div>
          );
        },

        code({ inline, className, children, ...props }) {
          const match = /language-(\w+)/.exec(className || "");

          if (!inline && match) {
            return (
              <SyntaxHighlighter
                style={oneDark}
                language={match[1]}
                PreTag="div"
                {...props}
              >
                {String(children).replace(/\n$/, "")}
              </SyntaxHighlighter>
            );
          }

          return (
            <code className={className} {...props}>
              {children}
            </code>
          );
        },

        
        pre({ children }) {
          return <>{children}</>;
        },

        img({ src, alt, ...props }) {
          return (
            <img
              src={src}
              alt={alt || ""}
              style={{
                maxWidth: "100%",
                height: "auto",
                borderRadius: "8px",
                margin: "16px 0",
              }}
              {...props}
            />
          );
        },

        a({ href, children, ...props }) {
          return (
            <a href={href} target="_blank" rel="noopener noreferrer" {...props}>
              {children}
            </a>
          );
        },
      }}
    >
      {cleanText}
    </ReactMarkdown>
  );
};