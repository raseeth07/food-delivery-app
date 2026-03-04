import { ImGithub, ImLinkedin2 } from "react-icons/im";
import { Link } from "react-router-dom";

import Container from "./Container";
import GridContainer from "./GridContainer";

import { motion } from "framer-motion";
import { fadeIn } from "../utils/animations";

function Footer() {
  return (
    <motion.div
      className="mt-[100px] bg-black text-center text-accent relative z-10 border-t border-accent/30 shadow-gold"
      variants={fadeIn("up", "tween", 0.2, 1)}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
    >
      <Container>
        <div className="py-[80px] text-sm relative z-20">
          <GridContainer>
            <div>
              <h5 className="mb-[15px] text-2xl font-serif font-black uppercase tracking-luxury text-gold">Address</h5>
              <p className="text-secondaryText font-light tracking-widest leading-loose">123 Main Street, <br /> City Center, Cairo</p>
            </div>

            <div>
              <h5 className="mb-[15px] text-2xl font-serif font-black uppercase tracking-luxury text-gold">Book a Table</h5>
              <p className="text-secondaryText font-light tracking-widest">
                Call us to book.
                <br /> We are open daily.
              </p>
              <span className="text-accent font-bold mt-2 block text-lg tracking-luxury">(+20) 115 174 7091</span>
            </div>

            <div>
              <h5 className="mb-[15px] text-2xl font-serif font-black uppercase tracking-luxury text-gold">Opening Hours</h5>
              <p className="text-secondaryText font-light tracking-widest">Dinner: 18:00 – 23:00</p>
              <p className="text-secondaryText font-light tracking-widest">Late Night: 23:00 – 02:00</p>
            </div>

            <div>
              <h5 className="mb-[15px] text-2xl font-serif font-black uppercase tracking-luxury text-gold">Newsletter</h5>
              <p className="text-secondaryText font-light tracking-widest mb-4">
                Sign up for updates and offers.
              </p>
              <div className="border border-accent/30 rounded-full mt-[10px] flex items-center relative z-20 overflow-hidden bg-primary/40 backdrop-blur-sm focus-within:border-accent transition-all duration-500">
                <input
                  type="text"
                  placeholder="Email Address"
                  className="w-full bg-transparent p-[15px] outline-none text-accent placeholder:text-secondaryText/50"
                />
                <button className="bg-accent px-6 py-[15px] text-primary font-black uppercase tracking-widest text-[10px] hover:bg-gold transition-colors duration-500">
                  Subscribe
                </button>
              </div>
            </div>

            <div className="flex flex-row items-center justify-center gap-[25px] text-2xl md:flex-col md:justify-start">
              <a
                href="https://github.com/raseeth07"
                target="_blank"
                rel="noopener noreferrer"
                className="text-accent hover:text-gold transition-all duration-500 hover:scale-125 hover:drop-shadow-[0_0_10px_rgba(212,175,55,0.8)]"
              >
                <ImGithub />
              </a>
              <a
                href="https://www.linkedin.com/in/abdulraseeth"
                target="_blank"
                rel="noopener noreferrer"
                className="text-accent hover:text-gold transition-all duration-500 hover:scale-125 hover:drop-shadow-[0_0_10px_rgba(212,175,55,0.8)]"
              >
                <ImLinkedin2 />
              </a>
            </div>
          </GridContainer>
        </div>
      </Container>
      <div className="bg-accent/10 border-t border-accent/20 p-[25px] text-accent/60 text-xs tracking-[0.4em] uppercase relative z-20 flex flex-col items-center gap-4">
        <p>
          Established 2026{" "}
          <a
            href="https://www.linkedin.com/in/abdulraseeth"
            target="_blank"
            rel="noopener noreferrer"
            className="font-bold text-accent hover:text-gold transition-colors duration-500"
          >
            Mohamed Abdul Raseeth
          </a>
          . All Rights Reserved.
        </p>
        <Link to="/admin/login" className="text-[10px] text-accent/40 hover:text-gold transition-all duration-500 font-bold border-b border-transparent hover:border-gold pb-1 italic">
          Staff Portal Entry
        </Link>
      </div>
    </motion.div>
  );
}

export default Footer;
