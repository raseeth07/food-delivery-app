import {
  Container,
  HomeSlider,
  PopularDishes,
  Category,
  OurBurger,
  ChooseWhatYouWant,
  ClientRatings,
  HowItWorks,
  TrustBadges,
  OfferBanner,
  LatestNews,
  TodaysSpecial,
} from "../components";

import { motion } from "framer-motion";
import { pageVariants } from "../utils/animations";
import { useLocation } from "react-router-dom";
import { useEffect } from "react";

function Home() {
  const { hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const element = document.getElementById(hash.substring(1));
      if (element) {
        element.scrollIntoView({ behavior: "smooth" });
      }
    }
  }, [hash]);

  return (
    <motion.div
      variants={pageVariants}
      initial="hidden"
      animate="visible"
      exit="exit"
    >
      <HomeSlider />

      {/* Trust Badges - Brand Assurance */}
      <TrustBadges />

      <Container>
        <div className="mt-[60px] flex flex-col gap-[80px]">
          {/* Categories - Visual Discovery */}
          <Category />

          {/* How It Works - Process Explanation */}
          <HowItWorks />

          {/* Story Section - Emotional Connection */}
          <OurBurger />

          {/* Best Sellers - Conversion */}
          <PopularDishes />

          {/* Today's Special Section - Daily Menu */}
          <TodaysSpecial />
        </div>
      </Container>

      {/* Full Width Offer Banner - Disruption/CTA */}
      <div className="mt-[80px]">
        <OfferBanner />
      </div>

      <Container>
        <div className="mt-[80px] flex flex-col gap-[80px]">
          {/* Service Features */}
          <ChooseWhatYouWant />

          {/* Social Proof - Trust */}
          <ClientRatings />

          {/* Blog Section */}
          <LatestNews />
        </div>
      </Container>
    </motion.div>
  );
}

export default Home;
