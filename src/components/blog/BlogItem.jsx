import { Link } from "react-router-dom";
import { MdArrowForward } from "react-icons/md";

function BlogItem({ blog }) {
  const { title, image, description } = blog;

  return (
    <div className="group flex flex-col md:flex-row gap-8 items-center md:items-start border-b border-accent/10 pb-12 last:border-0 hover:bg-accent/5 p-6 rounded-3xl transition-all duration-500">
      {/* Image */}
      <div className="w-full md:w-2/5 overflow-hidden rounded-2xl aspect-video md:aspect-[4/3] shadow-lg group-hover:shadow-[0_0_30px_rgba(212,175,55,0.2)] transition-all duration-500">
        <img
          src={image}
          alt={title}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
      </div>

      {/* Content */}
      <div className="w-full md:w-3/5 flex flex-col gap-4">
        <span className="text-gold text-xs font-black tracking-[0.2em] uppercase">
          Food & Lifestyle
        </span>

        <h2 className="text-3xl md:text-4xl font-serif font-black text-accent group-hover:text-gold transition-colors duration-300 leading-tight">
          {title}
        </h2>

        <p className="text-secondaryText text-lg font-light leading-relaxed">
          {description || "A wonderful story about food and culture waiting for you to read."}
        </p>

        <Link
          to="#"
          className="inline-flex items-center gap-2 text-sm font-black uppercase tracking-widest text-accent mt-4 group/link hover:text-gold transition-colors duration-300"
        >
          <span className="border-b-2 border-transparent group-hover/link:border-gold transition-all duration-300">
            Read Story
          </span>
          <MdArrowForward className="text-lg group-hover/link:translate-x-2 transition-transform duration-300" />
        </Link>
      </div>
    </div>
  );
}

export default BlogItem;
