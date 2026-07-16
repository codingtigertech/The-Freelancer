import Logo from "@/assets/images/logo.webp";

export default function FooterBrand() {
  return (
    <div>
      <div className="flex items-center gap-4">
        <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-primary/15 bg-primary/10">
          <img
            src={Logo}
            alt="Educated Labour"
            className="h-11 w-11 rounded-xl object-cover"
          />
        </div>

        <div>
          <h3 className="text-xl font-semibold text-white">Educated Labour</h3>

          <p className="text-sm text-muted">Amravati, Maharashtra</p>
        </div>
      </div>

      <p className="mt-8 max-w-md leading-7 text-text">
        Providing trusted manpower for exhibitions, cleaning, warehouse
        operations, loading, shifting and event support across Amravati and
        nearby areas.
      </p>
    </div>
  );
}
