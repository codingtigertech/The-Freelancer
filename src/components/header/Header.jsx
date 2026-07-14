import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import Logo from "@/assets/images/logo.webp";
import { FiMapPin } from "react-icons/fi";
import { FaArrowRight, FaInstagram } from "react-icons/fa";
import NavLink from "@/components/header/NavLink";
import clsx from "clsx";

gsap.registerPlugin(useGSAP);

export default function Header() {
  const headerRef = useRef(null);
  const [scrolled, setScrolled] = useState(false);

  useGSAP(() => {
    gsap.fromTo(
      headerRef.current,
      {
        y: -80,
        opacity: 0,
      },
      { 
        y: 0, 
        opacity: 1, 
        duration: 0.9, 
        ease: "power3.out" 
      },
    );
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <header ref={headerRef} className="fixed inset-x-0 top-0 z-50 px-5 pt-5">
      <div
        className={clsx(
          "mx-auto flex items-center justify-between w-full max-w-7xl rounded-3xl px-7 transition-all duration-500",
          scrolled
            ? "h-16 border border-primary/20 bg-card/80 shadow-[0_12px_40px_rgba(0,0,0,0.45)] backdrop-blur-3xl"
            : "h-18 border border-primary/15 bg-card/65 backdrop-blur-2xl",
        )}
      >
        <a href="/" className="flex items-center gap-4 shrink-0">
          <div className="w-12 h-12 flex justify-center items-center overflow-hidden rounded-2xl border border-primary/20 bg-primary/10">
            <img
              src={Logo}
              alt="Educated Labour"
              className="w-10 h-10 object-cover rounded-2xl"
            />
          </div>

          <div className="leading-tight">
            <h1 className="text-lg font-semibold tracking-tight">
              Educated Labour
            </h1>

            <div className="mt-1 flex items-center gap-1.5 text-xs text-muted">
              <FiMapPin size={13} className="text-primary" />
              <span>Amravati, Maharashtra</span>
            </div>
          </div>
        </a>

        <nav
          className="hidden lg:flex items-center gap-2 rounded-full border border-primary/10 
        bg-surface/50 p-2"
        >
          <NavLink href={"#"} active>
            Home
          </NavLink>
          <NavLink href="#services">Services</NavLink>
          <NavLink href="#about">About</NavLink>
          <NavLink href="#faq">FAQ</NavLink>
          <NavLink href="#contact">Contact</NavLink>
        </nav>

        <div className="flex items-center gap-3">
          <a
            href="https://www.instagram.com/educated_labour_amravati/"
            target="_blank"
            aria-label="Visit on Instagram"
            className="flex items-center justify-center w-11 h-11 rounded-2xl border border-primary/15 
            bg-surface/70 text-muted transition-all duration-300 hover:border-primary/30 hover:bg-card hover:text-primary hover:shadow-[0_0_30px_rgba(94,215,96,0.15)]"
          >
            <FaInstagram size={20} />
          </a>

          <a
            href="#contact"
            className="group inline-flex items-center h-11 gap-2 rounded-2xl bg-primary px-6 text-sm font-semibold text-background transition-all duration-300 hover:-translate-y-0.5 hover:bg-primary-hover hover:shadow-[0_10px_35px_rgba(94,215,96,0.35)]"
          >
            Hire Me
            <FaArrowRight
              size={16}
              className="transition-transform duration-300 group-hover:translate-x-1"
            />
          </a>
        </div>
      </div>
    </header>
  );
}
