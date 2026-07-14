import Navigation from "@/components/ui/header/Navigation";

const MobileDrawer = ({ isOpen, onClose }) => {
  return (
    <>
      <div
        onClick={onClose}
        className={`fixed inset-0 z-40 bg-black/50 transition-opacity duration-300 ${isOpen ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0"}`}
      />

      <aside
        className={`fixed top-20 right-0 z-40 p-6 flex flex-col gap-10 w-48 border-l border-card-elevated bg-surface transition-transform duration-300 ${isOpen ? "translate-x-0" : "translate-x-full"}`}
      >
        <Navigation />
      </aside>
    </>
  );
};

export default MobileDrawer;
