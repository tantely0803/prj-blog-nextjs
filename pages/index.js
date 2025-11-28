import Hero from "../components/home-page/hero";
import FeaturedPosts from "../components/home-page/featured-posts";
import { Fragment } from "react";
import { getFeaturedPosts } from "../lib/posts-utils";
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

export default function HomePage(props) {
  return (
    <Fragment>
      <Head>
        <title>Max' Blog</title>
        <meta
          name="description"
          content="I pot about programing and web developement"
        />
      </Head>
      <Hero />
      <FeaturedPosts posts={props.posts} />
    </Fragment>
  );
}

export function getStaticProps() {
  const featuredPosts = getFeaturedPosts();

  return {
    props: {
      posts: featuredPosts,
    },
    revalidate: 180,
  };
}
