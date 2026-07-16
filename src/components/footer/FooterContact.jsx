import { FaInstagram, FaPhoneAlt } from "react-icons/fa";

import { FiMapPin } from "react-icons/fi";

export default function FooterContact() {
  return (
    <div>
      <h4 className="text-lg font-semibold text-white">Contact</h4>

      <div className="mt-6 space-y-5">
        <div className="flex gap-3">
          <FiMapPin className="mt-1 text-primary" />

          <span className="text-text">Amravati, Maharashtra</span>
        </div>

        <div className="flex gap-3">
          <FaPhoneAlt className="mt-1 text-primary" />

          <a href="tel:+919876543210" className="text-text hover:text-primary">
            +91 XXXXX XXXXX
          </a>
        </div>

        <div className="flex gap-3">
          <FaInstagram className="mt-1 text-primary" />

          <a
            href="https://www.instagram.com/educated_labour_amravati/"
            target="_blank"
            rel="noreferrer"
            className="text-text hover:text-primary"
          >
            @educated_labour_amravati
          </a>
        </div>
      </div>
    </div>
  );
}
