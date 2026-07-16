import { FiChevronDown } from "react-icons/fi";
import clsx from "clsx";

export default function FAQItem({ question, answer , isOpen , onToggle }) {

  return (
    <article
      data-faq-item
      className="overflow-hidden rounded-3xl border border-primary/10 bg-card/60 backdrop-blur-2xl transition-all duration-300"
    >
      <button
        onClick={onToggle}
        className="flex w-full items-center justify-between px-7 py-6 text-left"
      >
        <h3 className="text-lg font-semibold">{question}</h3>

        <FiChevronDown
          className={clsx(
            "text-primary transition-transform duration-300",
            isOpen && "rotate-180",
          )}
          size={22}
        />
      </button>

      <div
        className={clsx(
          "grid transition-all duration-300",
          isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]",
        )}
      >
        <div className="overflow-hidden">
          <p className="px-7 pb-6 leading-7 text-text">{answer}</p>
        </div>
      </div>
    </article>
  );
}
