export default function WhyChooseCard({ icon: Icon, title, description }) {
  return (
    <article
      data-choose-card
      className="group relative overflow-hidden rounded-3xl border border-primary/10 bg-card/60 p-7 backdrop-blur-2xl transition-all duration-500 hover:-translate-y-2 hover:border-primary/25
    hover:bg-card/80 hover:shadow-[0_20px_60px_rgba(94,215,  96,.12)]"
    >
      <div className="absolute -right-10 -top-10 w-28 h-28 rounded-full bg-primary/10 blur-3xl opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

      <div className="relative flex justify-center items-center w-16 h-16 rounded-2xl border border-primary/10 bg-primary/10 transition-transform duration-500 group-hover:scale-110">
        <Icon className="text-2xl text-primary" />
      </div>

      <h3 className="mt-7 text-xl font-semibold">{title}</h3>

      <p className="mt-3 leading-7 text-text">{description}</p>
    </article>
  );
}
