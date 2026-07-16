import { useState } from "react";
import { faqData } from "@/data";
import FAQItem from "@/components/faq/FAQItem";

export default function FAQAccordion() {
  const [openId, setOpenId] = useState(1);

  return (
    <div className="mt-20 space-y-5">
      {faqData.map(({ id, question, answer }) => (
        <FAQItem
          key={id}
          id={id}
          question={question}
          answer={answer}
          isOpen={openId === id}
          onToggle={() => setOpenId(openId === id ? null : id)}
        />
      ))}
    </div>
  );
}
