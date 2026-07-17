import clsx from "clsx";
import { useLocation } from "react-router-dom";
import NavLink from "@/components/header/NavLink";
import { navLinks } from "@/data";

export default function Navbar({ mobile = false }) {
  const location = useLocation();

  return (
    <nav
      className={clsx(
        "items-center p-2",
        mobile
          ? "flex flex-col gap-4 lg:hidden"
          : "hidden lg:flex gap-2 rounded-full border border-primary/10 bg-surface/60",
      )}
    >
      {navLinks.map(({ id, title, href }) => {
        const isActive =
          href === "#"
            ? !location?.hash || location?.hash === "#"
            : location?.hash === href;

        return (
          <NavLink key={id} href={href} active={isActive}>
            {title}
          </NavLink>
        );
      })}
    </nav>
  );
}
