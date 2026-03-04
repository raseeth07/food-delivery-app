import { useRef } from "react";
import { motion } from "framer-motion";
import { FaLeaf, FaBolt, FaLock, FaUserTie } from "react-icons/fa";

const trustItems = [
    { id: 1, title: "Fresh Food", icon: <FaLeaf />, desc: "100% Organic" },
    { id: 2, title: "Fast Delivery", icon: <FaBolt />, desc: "Under 30 Mins" },
    { id: 3, title: "Secure Pay", icon: <FaLock />, desc: "100% Safe" },
    { id: 4, title: "Top Chefs", icon: <FaUserTie />, desc: "World Class" },
];

function TrustBadges() {
    const ref = useRef(null);

    return (
        <div ref={ref} className="py-12 bg-primary border-y border-gold/10">
            <div className="container mx-auto px-6">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                    {trustItems.map((item, index) => (
                        <motion.div
                            key={item.id}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1, duration: 0.6 }}
                            whileHover={{ y: -5 }}
                            className="group flex flex-col items-center text-center p-6 border border-gold/20 rounded-xl hover:border-gold/50 hover:shadow-[0_0_15px_rgba(212,175,55,0.1)] transition-all duration-300 bg-primary/50 backdrop-blur-sm"
                        >
                            <div className="w-12 h-12 flex items-center justify-center rounded-full border border-gold/30 text-gold mb-4 group-hover:bg-gold group-hover:text-primary transition-all duration-300 text-lg">
                                {item.icon}
                            </div>

                            <h4 className="font-serif font-bold text-gold text-sm uppercase tracking-widest mb-2">
                                {item.title}
                            </h4>

                            <p className="text-xs text-secondaryText/80 font-light tracking-wider">
                                {item.desc}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </div>
    );
}

export default TrustBadges;
