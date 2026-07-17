import FooterBrand from "@/components/footer/FooterBrand";
import FooterLinks from "@/components/footer/FooterLinks";
import FooterContact from "@/components/footer/FooterContact";
import FooterBottom from "@/components/footer/FooterBottom";

export default function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-primary/10 bg-surface">
      <div
        className="absolute left-1/2 top-0 h-80 w-80 -translate-x-1/2 rounded-full bg-primary/8 
        blur-[120px]"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-5 py-20">
        <div className="grid gap-14 lg:grid-cols-[1.3fr_1fr_1fr]">
          <FooterBrand />
          <FooterLinks />
          <FooterContact />
        </div>

        <FooterBottom />
      </div>
    </footer>
  );
}
