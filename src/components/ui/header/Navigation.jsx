import { navLinks } from "@/data";

const Navigation = () => {
  return (
    <nav aria-label="Primary Navigation">
      <ul className="flex max-lg:flex-col lg:items-center gap-8">
        {navLinks.map((link) => (
          <li key={link.name} className="max-lg:border max-lg:border-primary/80 max-lg:py-2 max-lg:rounded-sm">
            <a
              href={link.href}
              className="text-sm font-medium text-text transition-colors duration-200 
              hover:text-white max-lg:px-3"
            >
              {link.name}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
};

export default Navigation;
