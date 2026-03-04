import { blogData } from "../../data/staticData";
import BlogItem from "./BlogItem";
import SectionHead from "../SectionHead";

function BlogsList() {
  return (
    <div className="py-10">
      <SectionHead title={"Our Food Stories"} showLink={false} />

      <div className="flex flex-col gap-12 max-w-5xl mx-auto">
        {blogData.map((blog) => (
          <BlogItem key={blog.id} blog={blog} />
        ))}
      </div>
    </div>
  );
}

export default BlogsList;
