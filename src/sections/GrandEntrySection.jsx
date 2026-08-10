const GrandEntrySection = () => {
  return (
    <section className="grand-entry-section relative w-full overflow-hidden">
      <div className="relative w-full h-[60vh] sm:h-[70vh] md:h-[85vh] lg:h-screen">
        <picture>
          <source
            type="image/avif"
            srcSet="/images/grand-entry/grand-entry-768.avif 768w, /images/grand-entry/grand-entry-1280.avif 1280w, /images/grand-entry/grand-entry-1920.avif 1920w, /images/grand-entry/grand-entry-2560.avif 2560w"
            sizes="100vw"
          />
          <source
            type="image/webp"
            srcSet="/images/grand-entry/grand-entry-768.webp 768w, /images/grand-entry/grand-entry-1280.webp 1280w, /images/grand-entry/grand-entry-1920.webp 1920w, /images/grand-entry/grand-entry-2560.webp 2560w"
            sizes="100vw"
          />
          <img
            src="/images/grand-entry/grand-entry-1920.webp"
            alt="Grand Entry At AarunyaVillas – Gated Community Villas In Tukkuguda"
            className="absolute inset-0 w-full h-full object-cover"
            loading="lazy"
            decoding="async"
          />
        </picture>

        {/* Gradient overlay for legible text */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-black/30" />

        <div className="relative z-10 h-full flex flex-col items-center justify-end text-center px-5 sm:px-8 pb-12 sm:pb-16 md:pb-20 lg:pb-24">
          <span className="hidden md:inline-block text-[10px] sm:text-xs uppercase tracking-[0.35em] text-white/80 font-paragraph mb-3 sm:mb-4">
            Arrive in Grandeur
          </span>
          <h2 className="hidden md:block text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-bold leading-[1.05] tracking-tight text-white drop-shadow-[0_2px_12px_rgba(0,0,0,0.45)]">
            A Grand Entry
          </h2>
          <p className="mt-4 sm:mt-5 max-w-xl font-paragraph text-sm sm:text-base md:text-lg leading-relaxed text-white/85">
            A sweeping, landscaped arrival sets the tone, where every homecoming
            feels like stepping into a private sanctuary.
          </p>
        </div>
      </div>
    </section>
  );
};

export default GrandEntrySection;
