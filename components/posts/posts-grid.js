import styles from "./posts-grid.module.css";
import PostItem from "./post-item";

export default function PostGrid(props) {
  const { posts } = props;

  return (
    <ul className={styles.grid}>
      {posts.map((item) => (
        <PostItem key={item.slug} post={item} />
      ))}
    </ul>
  );
}
