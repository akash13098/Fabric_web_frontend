const Marquee = () => {
  const text = "RUBIA • TERRY RUBIA • CAMBRIC • SINCE 1974 • ";
  const repeated = text.repeat(6);

  return (
    <section className="py-8 overflow-hidden border-y border-border bg-background">
      <div className="marquee-track">
        <span className="font-heading text-xl md:text-2xl tracking-[0.3em] text-gold/70 whitespace-nowrap">
          {repeated}
        </span>
        <span className="font-heading text-xl md:text-2xl tracking-[0.3em] text-gold/70 whitespace-nowrap">
          {repeated}
        </span>
      </div>
    </section>
  );
};

export default Marquee;
