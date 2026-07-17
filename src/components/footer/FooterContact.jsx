import { FaInstagram, FaPhoneAlt } from "react-icons/fa";
import { FiMapPin } from "react-icons/fi";
import { data, socials } from "@/data";

export default function FooterContact() {
  return (
    <div>
      <h4 className="text-lg font-semibold text-white">Contact</h4>

      <div className="mt-6 space-y-5">
        <div className="flex gap-3">
          <FiMapPin className="mt-1 text-primary" />
          <span className="text-text">{data.footer.address}</span>
        </div>

        <div className="flex gap-3">
          <FaPhoneAlt className="mt-1 text-primary" />

          <a
            href={data.cta.buttons.primary.href}
            className="text-text hover:text-primary"
          >
            {socials.whatsapp}
          </a>
        </div>

        <div className="flex gap-3">
          <FaInstagram className="mt-1 text-primary" />

          <a
            href={socials.instagram_url}
            target="_blank"
            rel="noreferrer"
            className="text-text hover:text-primary"
          >
            {socials.instagram_handle}
          </a>
        </div>
      </div>
    </div>
  );
}
