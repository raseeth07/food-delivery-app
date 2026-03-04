import { motion } from "framer-motion";
import { categoryDta } from "../../data/staticData";
import SectionHead from "../SectionHead";
import { staggerContainer, fadeIn } from "../../utils/animations";

function Category() {
  return (
    <motion.div
      variants={staggerContainer}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.25 }}
    >
      <SectionHead title={"Category"} to={"/menu"} />
      <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-6">
        {categoryDta.map((img, index) => {
          return (
            <motion.div
              variants={fadeIn("up", "spring", index * 0.1, 0.75)}
              key={img.id}
              className="group relative h-[140px] w-[140px] sm:h-[180px] sm:w-[180px] luxury-card !p-0 overflow-hidden flex items-center justify-center"
              whileHover={{ y: -10, boxShadow: "0 0 30px rgba(212, 175, 55, 0.4)" }}
            >
              <div className="relative h-[85%] w-[85%] overflow-hidden rounded-2xl border-2 border-accent/30 shadow-gold group-hover:border-accent group-hover:shadow-gold-lg transition-all duration-700">
                <motion.img
                  src={img.img}
                  alt=""
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                {/* Gold Highlight Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-accent/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
              </div>

              {/* Subtle Label on Hover (Optional but adds to UX) */}
              <div className="absolute bottom-0 w-full bg-primary/80 backdrop-blur-md py-1 translate-y-full group-hover:translate-y-0 transition-transform duration-500 border-t border-accent/20">
                <span className="text-[10px] font-black uppercase tracking-luxury text-gold block text-center">view menu</span>
              </div>
            </motion.div>
          );
        })}
      </div>
    </motion.div>
  );
}

export default Category;
