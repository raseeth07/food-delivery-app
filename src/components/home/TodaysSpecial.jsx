import { todaysSpecialData } from "../../data/staticData";
import SectionHead from "../SectionHead";
import { motion } from "framer-motion";
import { fadeIn } from "../../utils/animations";
import { Link } from "react-router-dom";

function TodaysSpecial() {
    return (
        <div id="special">
            <SectionHead title={"Today's Special"} showLink={false} />

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
                {todaysSpecialData.map((item, index) => (
                    <motion.div
                        key={item.id}
                        variants={fadeIn("up", "spring", index * 0.2, 0.8)}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, amount: 0.1 }}
                        className="group flex flex-col items-center"
                    >
                        {/* Image Container - Large, Rounded, Gold Border */}
                        <div className="relative w-full aspect-[4/3] rounded-3xl overflow-hidden border-2 border-gold/30 shadow-gold group-hover:shadow-gold-lg transition-all duration-500 mb-6">
                            <img
                                src={item.image}
                                alt={item.title}
                                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                            />
                        </div>

                        {/* Content */}
                        <div className="text-center flex flex-col items-center gap-3 w-full">
                            <h3 className="text-2xl font-serif font-bold text-gold tracking-wide">
                                {item.title}
                            </h3>

                            <p className="text-secondaryText font-light text-base">
                                {item.description}
                            </p>

                            <p className="text-2xl font-black text-gold mt-1">
                                ${item.price}
                            </p>

                            <Link to="/orders" className="mt-4">
                                <button className="px-8 py-3 bg-[#020617] border border-gold text-gold text-sm font-black tracking-widest uppercase rounded-full hover:shadow-[0_0_20px_rgba(212,175,55,0.6)] hover:bg-gold hover:text-[#020617] transition-all duration-300">
                                    Order Now
                                </button>
                            </Link>
                        </div>
                    </motion.div>
                ))}
            </div>
        </div>
    )
}

export default TodaysSpecial;
