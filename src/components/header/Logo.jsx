import { Link } from "react-router-dom";
import logoImage from "../../assets/logo.png";
import halalLogo from "../../assets/halal.jpg";

function Logo({ small }) {
  return (
    <Link to="/" className="flex items-center gap-3 group no-underline">
      {/* Halal Logo */}
      <div className={`relative flex items-center justify-center rounded-full border border-gold/40 bg-black/60 shadow-[0_0_10px_rgba(212,175,55,0.3)] overflow-hidden ${small ? "w-10 h-10 p-0.5" : "w-12 h-12 md:w-16 md:h-16 p-1"}`}>
        <img
          src={halalLogo}
          alt="Halal Logo"
          className="w-full h-full object-cover rounded-full"
        />
      </div>

      {/* Restaurant Name */}
      <div className="flex flex-col items-center justify-center">
        <h1 className={`font-serif font-black tracking-[0.2em] uppercase leading-none luxury-text-shine ${small ? "text-xl" : "text-3xl md:text-4xl"}`}>
          Royal Gold
        </h1>
        <span className={`font-sans tracking-[0.5em] text-accent/80 uppercase ${small ? "text-[8px]" : "text-[10px] md:text-sm"}`}>
          Fine Dining
        </span>
      </div>
    </Link>
  );
}

export default Logo;
