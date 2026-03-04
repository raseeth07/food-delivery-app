import { useEffect, useState } from "react";
import {
  SectionHead,
  MenuItem,
  GridContainer,
  Loader,
} from "../../components";
import { getAllMenuItems } from "../../redux/features/menuItemsSlice";
import { useDispatch, useSelector } from "react-redux";
import { motion, AnimatePresence } from "framer-motion";
import Empty from "../Empty";
import { MdArrowBack, MdRestaurantMenu } from "react-icons/md";
import { productData } from "../../data/staticData";
import juiceImg from "../../assets/Juice.jpg";
import burgerImg from "../../assets/Burger.png";
import chickenImg from "../../assets/Chicken.png";
import fishImg from "../../assets/Fish.png";
import dessertImg from "../../assets/Dessert.jpg";
import parottaImg from "../../assets/Parotta.jpg";
import riceImg from "../../assets/RIce.jpg";
import biriyaniImg from "../../assets/Biriyani.jpg";
import pizzaImg from "../../assets/pizzaPanner.png";
import noodlesImg from "../../assets/Noodles.jpg";
import curryImg from "../../assets/Curry.jpg";
import iceCreamImg from "../../assets/Ice Cream.jpg";

// Hardcoded categories with luxury images for the entry view
const menuCategories = [
  { id: 1, title: "Burger", slug: "burger", img: burgerImg },
  { id: 2, title: "Pizza", slug: "pizza", img: pizzaImg },
  { id: 3, title: "Chicken", slug: "chicken", img: chickenImg },
  { id: 4, title: "Fish", slug: "fish", img: fishImg },
  { id: 5, title: "Biriyani", slug: "biriyani", img: biriyaniImg },
  { id: 6, title: "Juice", slug: "juice", img: juiceImg },
  { id: 7, title: "Noodles", slug: "noodles", img: noodlesImg },
  { id: 8, title: "Rice", slug: "rice", img: riceImg },
  { id: 9, title: "Porota", slug: "porota", img: parottaImg },
  { id: 10, title: "Curry", slug: "curry", img: curryImg },
  { id: 11, title: "Ice Cream", slug: "iceCream", img: iceCreamImg },
  { id: 12, title: "Dessert", slug: "dessert", img: dessertImg },
];

function MenuList() {
  const dispatch = useDispatch();
  const [view, setView] = useState("categories"); // 'categories' or 'items'
  const [activeCategory, setActiveCategory] = useState(null);
  const { data, loading } = useSelector((state) => state.menu);

  // Use local productData if API data is limited for specific categories
  const sourceData = data?.length > 0 ? data : productData;

  const dataToShow = activeCategory
    ? sourceData.filter((el) => el.category.toLowerCase() === activeCategory.toLowerCase())
    : [];

  useEffect(() => {
    dispatch(getAllMenuItems());
  }, [dispatch]);

  const handleCategoryClick = (categorySlug) => {
    setActiveCategory(categorySlug);
    setView("items");
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleBackToCategories = () => {
    setView("categories");
    setActiveCategory(null);
  };

  if (loading && view === "items") return <Loader />;

  return (
    <div className="min-h-[calc(100vh-80px)] py-10">
      <AnimatePresence mode="wait">
        {view === "categories" ? (
          <motion.div
            key="categories"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="flex flex-col"
          >
            <div className="mb-16 text-center">
              <SectionHead title={"The Royal Collection"} showLink={false} />
              <p className="text-secondaryText font-light tracking-[0.4em] uppercase text-xs mt-4">Select your culinary journey</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 px-4">
              {menuCategories.map((cat, idx) => (
                <motion.div
                  key={cat.id}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: idx * 0.1, duration: 1 }}
                  className="group relative cursor-pointer luxury-card !p-0 overflow-hidden h-[300px]"
                  onClick={() => handleCategoryClick(cat.slug)}
                  whileHover={{ y: -10, boxShadow: "0 0 40px rgba(212, 175, 55, 0.3)" }}
                >
                  <div className="h-full w-full relative">
                    <img
                      src={cat.img}
                      alt={cat.title}
                      className="h-full w-full object-cover transition-transform duration-[2s] group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-primary via-primary/40 to-transparent opacity-80 group-hover:opacity-60 transition-opacity duration-700"></div>

                    <div className="absolute inset-0 flex flex-col items-center justify-end pb-10">
                      <h3 className="text-3xl font-serif font-black uppercase tracking-luxury text-gold drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)] mb-2">
                        {cat.title}
                      </h3>
                      <div className="w-10 h-[2px] bg-accent transition-all duration-700 group-hover:w-32"></div>
                      <span className="mt-4 text-[10px] font-black uppercase tracking-[0.5em] text-accent/0 group-hover:text-accent/100 transition-all duration-700">
                        Explore {cat.title}
                      </span>
                    </div>
                  </div>
                  <div className="absolute inset-0 border-2 border-accent/20 transition-all duration-700 group-hover:border-accent group-hover:m-2"></div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="items"
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -100 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="flex flex-col"
          >
            <div className="flex flex-col md:flex-row items-center justify-between mb-12 gap-6">
              <button
                onClick={handleBackToCategories}
                className="flex items-center gap-3 text-xs font-black uppercase tracking-widest text-accent hover:text-gold transition-all duration-500 group"
              >
                <MdArrowBack className="text-xl group-hover:-translate-x-3 transition-transform duration-500" />
                Back to Estate Collection
              </button>

              <div className="flex items-center gap-4 text-gold">
                <MdRestaurantMenu className="text-2xl" />
                <h2 className="text-3xl font-serif font-black uppercase tracking-luxury luxury-text-shine">
                  {activeCategory} Selection
                </h2>
              </div>
            </div>

            {dataToShow.length > 0 ? (
              <GridContainer>
                {dataToShow.map((item) => (
                  <MenuItem item={item} key={item.id} />
                ))}
              </GridContainer>
            ) : (
              <Empty message={`Our chefs are currently curating the perfect ${activeCategory} selection.`} />
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default MenuList;
