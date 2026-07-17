import { useState } from "react";
import { GiHamburgerMenu } from "react-icons/gi";
import clsx from "clsx";
import Navbar from "@/components/header/Navbar";

export default function SmallMenu() {
  const [open, setOpen] = useState(false);

  const toggleMenu = () => {
    setOpen((prev) => !prev);
  };

  return (
    <div className="relative lg:hidden">
      <GiHamburgerMenu size={20} onClick={toggleMenu} />

      <div
        className={clsx(
          "absolute right-0 top-11 p-7 border border-primary/15 bg-card/80 backdrop-blur-3xl rounded-2xl transition-all ease-in-out duration-500",
          open
            ? "translate-y-0 scale-100 opacity-100 visible pointer-events-auto"
            : "-translate-y-3 scale-95 opacity-0 invisible pointer-events-none",
        )}
        onClick={toggleMenu}
      >
        <Navbar mobile />
      </div>
    </div>
  );
}
