import clsx from "clsx";

export default function NavLink({ href, children, active = false }) {
  return (
    <a
      href={href}
      className={clsx(
        "group relative px-4 py-2 text-sm font-medium transition-all duration-300",
        active ? "text-white" : "text-muted hover:text-white",
      )}
    >
      {children}
      <span
        className={clsx(
          "absolute bottom-0 left-1/2 h-0.5 -translate-x-1/2 rounded-full bg-primary transition-all duration-300",
          active ? "w-7" : "w-0 group-hover:w-7",
        )}
      />
    </a>
  );
}
