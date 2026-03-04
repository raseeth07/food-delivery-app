import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import "swiper/css/navigation";
import "swiper/css";
import { ClientsData } from "../../data/staticData";

import photo from "../../assets/ratings.jpg";

function ClientRatings() {
  return (
    <div className="py-24 bg-primary rounded-[3rem] relative overflow-hidden border border-accent/20 shadow-gold">
      <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-accent to-transparent opacity-80"></div>

      <div className="text-center mb-16">
        <h2 className="text-4xl md:text-5xl font-serif font-black mb-4 uppercase tracking-luxury luxury-text-shine">Patron Experiences</h2>
        <div className="w-32 h-[1px] bg-accent mx-auto"></div>
      </div>

      <Swiper
        modules={[Autoplay]}
        className="h-[450px] w-full"
        spaceBetween={40}
        slidesPerView={1}
        speed={1500}
        autoplay={{
          delay: 5000,
          disableOnInteraction: false
        }}
        loop={true}
        breakpoints={{
          640: { slidesPerView: 1 },
          768: { slidesPerView: 2 },
          1024: { slidesPerView: 3 },
        }}
      >
        {ClientsData.map((r) => {
          return (
            <SwiperSlide key={r.id} className="h-full py-12">
              <div className="relative h-full flex flex-col items-center justify-center p-10 text-center luxury-card mx-4">
                <div className="absolute -top-10">
                  <img
                    src={r.image}
                    alt={r.name}
                    className="h-24 w-24 rounded-full border-4 border-accent shadow-gold-lg object-cover grayscale hover:grayscale-0 transition-all duration-700"
                  />
                </div>

                <div className="mt-12 mb-6 text-gold text-3xl">★★★★★</div>

                <p className="text-secondaryText italic mb-8 leading-loose font-light tracking-widest text-sm">"{r.description}"</p>

                <h3 className="font-serif font-black uppercase tracking-[0.3em] text-sm text-accent">{r.name}</h3>
                <span className="text-[10px] text-secondaryText/60 mt-2 tracking-[0.5em] uppercase">Distinguished Patron</span>
              </div>
            </SwiperSlide>
          );
        })}
      </Swiper>
    </div>
  );
}

export default ClientRatings;
