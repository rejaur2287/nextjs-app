import Link from "next/link";
import React from "react";
import style from "./post.module.css";

export const getPost = async () => {
  const res = await fetch("https://jsonplaceholder.typicode.com/posts");
  const data = await res.json();
  return data;
};

export const metadata = {
  title: "All Posts",
  description: "Loading JSON Placeholder Posts using Server Component",
};

export default async function Posts() {
  const posts = await getPost();
  return (
    <div className="grid grid-cols-4 gap-8">
      {posts.map((singlePost) => {
        return (
          <div key={singlePost.id} className="border-2 border-slate-300">
            <p className={`text-2xl font-bold ${style["post-title"]}`}>
              {singlePost.title}
            </p>
            <p className="font-semibold">{singlePost.body}</p>
            <Link href={`/posts/${singlePost.id}`}>
              <button className="bg-amber-600 p-2">Details</button>
            </Link>
          </div>
        );
      })}
    </div>
  );
}
