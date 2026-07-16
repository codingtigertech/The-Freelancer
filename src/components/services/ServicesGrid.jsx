import { services } from "@/data";
import ServiceCard from "@/components/services/ServiceCard";

export default function ServicesGrid() {
  return (
    <div className="mt-20 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
      {services.map(({ id, icon, title, description }) => (
        <ServiceCard
          key={id}
          icon={icon}
          title={title}
          description={description}
        />
      ))}
    </div>
  );
}
