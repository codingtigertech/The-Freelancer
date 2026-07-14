const Logo = () => {
  return (
    <a
      href="/"
      aria-label="The Freelancer Amravati"
      className="flex items-center gap-3"
    >
      <div className="flex items-center justify-center w-16 h-16 rounded-full bg-linear-to-br from-primary to-primary-soft p-0.5">
        <img
          src="/logo.webp"
          alt="The Freelancer Amravati"
          className="w-full h-full rounded-full object-cover"
        />
      </div>

      <div className="flex flex-col">
        <span className="text-base font-semibold leading-none">The Freelancer</span>
        
        <span className="mt-1 text-sm leading-none text-muted">Amravati</span>
      </div>
    </a>
  );
};

export default Logo;
