import Logo from "@/assets/images/logo.webp";
import { data } from "@/data";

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
          <h3 className="text-xl font-semibold text-white">
            {data.footer.title}
          </h3>
          <p className="text-sm text-muted">{data.footer.address}</p>
        </div>
      </div>

      <p className="mt-8 max-w-md leading-7 text-text">
        {data.footer.description}
      </p>
    </div>
  );
}
