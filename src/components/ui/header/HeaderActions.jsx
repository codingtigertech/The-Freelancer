import { FaInstagram } from "react-icons/fa";

const HeaderActions = () => {
  return (
    <div className="flex items-center gap-4">
      <a
        href="https://instagram.com/educated_labour_amravati"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Instagram"
        className="icon transition-colors duration-200 hover:border-primary hover:text-primary"
      >
        <FaInstagram size={20} />
      </a>

      <a
        href="#contact"
        className="rounded-full bg-primary px-6 py-3 
        text-sm font-semibold text-background transition-colors duration-200 
        hover:bg-primary-hover max-lg:flex-1 max-lg:text-center"
      >
        Hire Me
      </a>
    </div>
  );
};

export default HeaderActions;
