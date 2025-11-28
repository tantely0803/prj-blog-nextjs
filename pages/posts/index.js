import { Fragment } from "react";
import AllPosts from "../../components/posts/all-posts";
import { getAllPosts } from "../../lib/posts-utils";
import Head from "next/head";

const DUMMY_POSTS = [
  {
    slug: "getting-started-with-nextjs",
    title: "Getting satrted with NextJS",
    image: "getting-started-with-nextjs.png",
    except:
      "NextJS is a the React framework for producation - it makes building fullstack React apps ans site a breeze ans ships with built-in SSR.",
    date: "2025-03-06",
  },
  {
    slug: "getting-started-with-nextjs2",
    title: "Getting satrted with NextJS",
    image: "getting-started-with-nextjs2.png",
    except:
      "NextJS is a the React framework for producation - it makes building fullstack React apps ans site a breeze ans ships with built-in SSR.",
    date: "2025-03-06",
  },
  {
    slug: "getting-started-with-nextjs3",
    title: "Getting satrted with NextJS",
    image: "getting-started-with-nextjs3.png",
    except:
      "NextJS is a the React framework for producation - it makes building fullstack React apps ans site a breeze ans ships with built-in SSR.",
    date: "2025-03-06",
  },
  {
    slug: "getting-started-with-nextjs4",
    title: "Getting satrted with NextJS",
    image: "getting-started-with-nextjs4.png",
    except:
      "NextJS is a the React framework for producation - it makes building fullstack React apps ans site a breeze ans ships with built-in SSR.",
    date: "2025-03-06",
  },
];

export default function AllPostsPage(props) {
  return (
    <Fragment>
      <Head>
        <title>All My Posts</title>
        <meta
          name="description"
          content="A list of all programming-related tutorials and posts"
        />
      </Head>
      <AllPosts posts={props.posts} />
    </Fragment>
  );
}

export function getStaticProps() {
  const allPosts = getAllPosts();

  return {
    props: {
      posts: allPosts,
    },
  };
}
