import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { fadeIn } from "../../utils/animations";
import { FiShoppingCart, FiTruck } from "react-icons/fi";
import { FaUtensils } from "react-icons/fa";

const steps = [
    {
        id: 1,
        title: "Pick Your Food",
        description: "Look at our menu and choose what you like.",
        icon: <FaUtensils className="w-6 h-6" />,
    },
    {
        id: 2,
        title: "Place Order",
        description: "Order easily and pay safely.",
        icon: <FiShoppingCart className="w-6 h-6" />,
    },
    {
        id: 3,
        title: "Fast Delivery",
        description: "We cook it fresh and bring it to you fast.",
        icon: <FiTruck className="w-6 h-6" />,
    },
];

function HowItWorks() {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, amount: 0.2 });

    return (
        <section ref={ref} className="py-24 bg-primary relative overflow-hidden">
            {/* Subtle Background Glow/Accent */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full pointer-events-none">
                <div className="absolute top-[10%] left-[20%] w-64 h-64 bg-accent/5 rounded-full blur-[100px]"></div>
                <div className="absolute bottom-[10%] right-[20%] w-64 h-64 bg-accent/5 rounded-full blur-[100px]"></div>
            </div>

            <div className="container mx-auto px-6 text-center relative z-10">
                <motion.h2
                    className="mb-16 text-4xl md:text-5xl font-bold font-serif text-accent tracking-wider"
                    initial={{ opacity: 0, y: 20 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.8 }}
                >
                    How It Works
                </motion.h2>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12 max-w-6xl mx-auto">
                    {steps.map((step, index) => (
                        <motion.div
                            key={step.id}
                            className="relative p-8 rounded-2xl bg-primary border border-accent/20 shadow-[0_0_15px_rgba(212,175,55,0.05)] hover:shadow-[0_0_25px_rgba(212,175,55,0.15)] hover:border-accent/40 transition-all duration-500 group"
                            initial="hidden"
                            animate={isInView ? "visible" : "hidden"}
                            variants={fadeIn("up", "spring", index * 0.2, 0.8)}
                            whileHover={{ y: -8 }}
                        >
                            <div className="mb-6 w-16 h-16 mx-auto flex items-center justify-center rounded-full border border-accent/40 text-accent group-hover:bg-accent group-hover:text-primary transition-all duration-500 shadow-[0_0_10px_rgba(212,175,55,0.1)]">
                                {step.icon}
                            </div>

                            <h3 className="text-xl font-serif font-bold mb-4 text-accent tracking-wide">{step.title}</h3>

                            <p className="text-secondaryText/80 leading-relaxed font-light text-sm md:text-base">
                                {step.description}
                            </p>

                            {/* Connector Line (Desktop Only - Subtle) */}
                            {index !== steps.length - 1 && (
                                <div className="hidden md:block absolute top-[25%] -right-[50%] w-full h-[1px] bg-gradient-to-r from-transparent via-accent/20 to-transparent pointer-events-none z-0"></div>
                            )}
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}

export default HowItWorks;
