import { IoMenu } from "react-icons/io5";

const MobileMenuButton = ({ onClick }) => {
  return (
    <button
      type="button"
      aria-label="Open Menu"
      className="icon"
      onClick={onClick}
    >
      <IoMenu size={20} />
    </button>
  );
};

export default MobileMenuButton;
