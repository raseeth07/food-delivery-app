import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Link } from "react-router-dom";

function OfferBanner() {
    const ref = useRef(null);
    const { scrollYProgress } = useScroll({
        target: ref,
        offset: ["0 1", "1 0"],
    });

    const scale = useTransform(scrollYProgress, [0, 1], [0.95, 1.05]);

    return (
        <section ref={ref} className="bg-primary py-24 overflow-hidden border-y border-accent/30 relative">
            <motion.div
                className="container mx-auto px-4 text-center relative z-10"
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
            >
                <span className="text-secondaryText font-black uppercase tracking-[0.6em] text-xs mb-6 block">
                    Special Offer
                </span>
                <h2 className="text-6xl md:text-8xl font-serif font-black mb-8 leading-none luxury-text-shine">
                    Big Discount <br />
                    <span className="font-light italic text-accent/50 lowercase tracking-widest mt-2 block">Just For You</span>
                </h2>
                <p className="text-accent/80 max-w-2xl mx-auto mb-12 font-light text-xl tracking-widest leading-loose">
                    Get 30% off on your first order. Use code <span className="text-gold font-bold">ROYAL30</span>.
                </p>

                <Link to="/orders">
                    <motion.button
                        whileHover={{ scale: 1.08, boxShadow: "0 0 30px rgba(212, 175, 55, 0.6)" }}
                        whileTap={{ scale: 0.96 }}
                        className="bg-accent text-primary px-16 py-6 rounded-full font-black uppercase tracking-[0.3em] shadow-gold-lg transition-all duration-700 hover:bg-gold"
                    >
                        Order Now
                    </motion.button>
                </Link>
            </motion.div>

            {/* Cinematic Overlay */}
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-accent/5 via-transparent to-transparent"></div>
        </section>
    );
}

export default OfferBanner;
