import WhyChooseCard from "@/components/whyChoose/WhyChooseCard";
import { whyChooseData } from "@/data";

export default function WhyChooseGrid() {
  return (
    <div className="mt-20 grid gap-8 md:grid-cols-2 xl:grid-cols-4">
      {whyChooseData.map(({ id, icon, title, description }) => (
        <WhyChooseCard
          key={id}
          icon={icon}
          title={title}
          description={description}
        />
      ))}
    </div>
  );
}
