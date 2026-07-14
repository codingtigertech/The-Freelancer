import Left from "@/components/ui/hero/Left";

const Hero = () => {
  return (
    <section className="w-full">
      <div className="mx-auto flex min-h-[calc(100svh-10rem)] max-w-7xl items-center justify-between gap-16 px-6 py-16 lg:px-8">
        <Left/>
      </div>
    </section>
  );
};

export default Hero;
