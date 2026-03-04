import SectionHead from "../SectionHead";
import { blogData } from "../../data/staticData";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { MdArrowForward } from "react-icons/md";
import { fadeIn } from "../../utils/animations";

function LatestNews() {
  // Only show the first 3 posts on the home page for a cleaner look
  const recentPosts = blogData.slice(0, 3);

  return (
    <section className="py-20 relative">
      {/* Background Decoration */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-accent/5 rounded-full blur-[100px] pointer-events-none"></div>

      <SectionHead title={"Food Stories"} to={"/blog"} />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
        {recentPosts.map((post, index) => (
          <motion.div
            key={post.id}
            variants={fadeIn("up", "spring", index * 0.2, 0.8)}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
            className="group flex flex-col gap-6"
          >
            {/* Image Container */}
            <div className="relative overflow-hidden rounded-2xl aspect-[4/3] w-full border border-accent/10 shadow-lg group-hover:shadow-[0_0_25px_rgba(212,175,55,0.15)] transition-all duration-500">
              <img
                src={post.image}
                alt={post.title}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors duration-500"></div>
            </div>

            {/* Content */}
            <div className="flex flex-col gap-3">
              <span className="text-secondaryText text-xs font-bold tracking-[0.2em] uppercase">
                Food & Life
              </span>

              <Link to="/blog">
                <h3 className="text-2xl font-serif font-bold text-accent group-hover:text-gold transition-colors duration-300 leading-tight">
                  {post.title}
                </h3>
              </Link>

              <p className="text-secondaryText/80 font-light leading-relaxed line-clamp-2">
                {post.description}
              </p>

              <Link
                to="/blog"
                className="inline-flex items-center gap-2 text-sm font-bold uppercase tracking-widest text-gold mt-2 group/link"
              >
                <span className="border-b border-transparent group-hover/link:border-gold transition-all duration-300">
                  Read More
                </span>
                <MdArrowForward className="group-hover/link:translate-x-2 transition-transform duration-300" />
              </Link>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

export default LatestNews;
