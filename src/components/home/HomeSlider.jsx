import { Autoplay, EffectFade } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/effect-fade";
import "swiper/css/autoplay";

import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import Button from "../Button";
import { sliderImages } from "../../data/staticData";

function HomeSlider() {
  return (
    <div className="relative h-[calc(100vh-60px)] w-full">
      <Swiper
        modules={[Autoplay, EffectFade]}
        effect="fade"
        speed={2000}
        autoplay={{
          delay: 3500,
          disableOnInteraction: false,
          pauseOnMouseEnter: false,
        }}
        loop={true}
        allowTouchMove={false}
        className="h-full w-full"
      >
        {sliderImages.map((url, index) => (
          <SwiperSlide key={index}>
            <div className="h-full w-full relative overflow-hidden">
              <motion.img
                src={url}
                alt={`Slide ${index + 1}`}
                className="h-full w-full object-cover"
                initial={{ scale: 1 }}
                animate={{ scale: 1.1 }}
                transition={{
                  duration: 6,
                  ease: "linear",
                  repeat: Infinity,
                  repeatType: "reverse"
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-black/10"></div>

              {/* Hero Content Overlay */}
              <div className="absolute inset-0 flex flex-col items-center justify-center text-center text-white z-20 px-4">
                <motion.span
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5, duration: 1.2 }}
                  className="mb-6 text-sm font-black uppercase tracking-[0.6em] text-accent/80"
                >
                  Best Quality Food
                </motion.span>

                <motion.h1
                  initial={{ opacity: 0, y: 40 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.8, duration: 1.5 }}
                  className="mb-10 max-w-5xl text-5xl font-serif font-black leading-[1.1] md:text-7xl lg:text-8xl text-accent/90"
                >
                  Taste the <br /> <span className="luxury-text-shine drop-shadow-[0_0_20px_rgba(212,175,55,0.5)]">Best Food</span>
                </motion.h1>

                <motion.p
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 1.5, duration: 1.5 }}
                  className="mb-12 max-w-2xl text-lg text-secondaryText md:text-xl font-light tracking-[0.2em] leading-relaxed"
                >
                  We make delicious food with fresh ingredients.
                  Order now and enjoy a great meal.
                </motion.p>

                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 2, duration: 1 }}
                >
                  <Link to="/menu">
                    <Button styles="md:px-16 md:py-6 text-sm tracking-[0.3em] font-black border-2 border-accent hover:shadow-gold-lg">
                      See Menu
                    </Button>
                  </Link>
                </motion.div>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
}

export default HomeSlider;
