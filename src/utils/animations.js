const luxuryEase = [0.6, 0.05, 0.01, 0.99]; // Cubic bezier for smooth, elegant motion

export const pageVariants = {
    hidden: { opacity: 0, scale: 0.98 },
    visible: {
        opacity: 1,
        scale: 1,
        transition: { duration: 0.8, ease: luxuryEase }
    },
    exit: {
        opacity: 0,
        scale: 1.02,
        transition: { duration: 0.5, ease: luxuryEase }
    },
};

export const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: {
            staggerChildren: 0.15,
            delayChildren: 0.3,
        },
    },
};

export const fadeIn = (direction = "up", type = "tween", delay = 0, duration = 1) => ({
    hidden: {
        x: direction === "left" ? 60 : direction === "right" ? -60 : 0,
        y: direction === "up" ? 60 : direction === "down" ? -60 : 0,
        opacity: 0,
    },
    visible: {
        x: 0,
        y: 0,
        opacity: 1,
        transition: {
            type,
            delay,
            duration,
            ease: luxuryEase,
        },
    },
});

export const zoomIn = (delay, duration = 1) => ({
    hidden: {
        scale: 0.9,
        opacity: 0,
    },
    visible: {
        scale: 1,
        opacity: 1,
        transition: {
            type: "tween",
            delay,
            duration,
            ease: luxuryEase,
        },
    },
});

export const slideIn = (direction, type, delay, duration = 1) => ({
    hidden: {
        x: direction === "left" ? "-100%" : direction === "right" ? "100%" : 0,
        y: direction === "up" ? "100%" : direction === "down" ? "100%" : 0,
    },
    visible: {
        x: 0,
        y: 0,
        transition: {
            type,
            delay,
            duration,
            ease: luxuryEase,
        },
    },
});
