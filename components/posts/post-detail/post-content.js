import PostHeader from "./post-header";
import ReactMarkdown from "react-markdown";
import Image from "next/image";
import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";
import atomDark from 'react-syntax-highlighter/dist/cjs/styles/prism/atom-dark';
import js from 'react-syntax-highlighter/dist/cjs/languages/prism/javascript';
import css from "react-syntax-highlighter/dist/cjs/languages/prism/css";

import styles from "./post-content.module.css";

SyntaxHighlighter.registerLanguage('js', js);
SyntaxHighlighter.registerLanguage("css", css);

const DUMMY_POST = {
  slug: "getting-started-with-nextjs",
  title: "Getting satrted with NextJS",
  image: "getting-started-with-nextjs.png",
  date: "2025-03-06",
  content: "This is  first post",
};

export default function PostContent(props) {
  const { post } = props;

  const imagePath = `/images/posts/${post.image}`;

  const customRenders = {
    // image(image) {
    //   return (
    //     <Image
    //       src={`/images/posts/${image.src}`}
    //       alt={image.alt}
    //       width={600}
    //       height={300}
    //     />
    //   );
    // },
    paragraph(paragraph) {
      const { node } = paragraph;

      if (node.children[0].type === "image") {
        const image = node.children[0];

        return (
          <div className={styles.image}>
            <Image src={`/images/posts/${image.url}`} />
          </div>
        );
      }
      return <p>{paragraph.children}</p>;
    },
    code(code) {
      const { language, value } = code;
      return <SyntaxHighlighter style={atomDark} language={language} children={value}/>;
    },
  };

  return (
    <article className={styles.content}>
      <PostHeader title={post.title} image={imagePath} />
      <ReactMarkdown renderers={customRenders}>
        {(post = content)}
      </ReactMarkdown>
    </article>
  );
}
