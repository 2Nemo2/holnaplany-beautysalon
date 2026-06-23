const placeholderImages = [
  {
    id: 1,
    src: "https://picsum.photos/seed/nails1/600/600",
    alt: "Körömépítés",
  },
  { id: 2, src: "https://picsum.photos/seed/nails2/600/600", alt: "Manikűr" },
  { id: 3, src: "https://picsum.photos/seed/nails3/600/600", alt: "Géllakk" },
  { id: 4, src: "https://picsum.photos/seed/nails4/600/600", alt: "Pedikűr" },
  { id: 5, src: "https://picsum.photos/seed/nails5/600/600", alt: "Szempilla" },
  { id: 6, src: "https://picsum.photos/seed/nails6/600/600", alt: "Masszázs" },
];
export default function Gallery() {
  return (
    <section
      id="galeria"
      className="py-24 px-6"
      style={{ background: "#f9ece8" }}
    >
      <div className="max-w-5xl mx-auto">
        {/* Szekció fejléc */}
        <div className="text-center mb-16">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="h-px w-12" style={{ background: "#c8847a" }} />
            <span style={{ color: "#c8847a" }}>♥️</span>
            <div className="h-px w-12" style={{ background: "#c8847a" }} />
          </div>
          <h2
            className="text-4xl md:text-5xl font-bold mb-3"
            style={{ color: "#a0524a" }}
          >
            Galéria
          </h2>
          <p
            className="font-script text-3xl"
            style={{ color: "#c8847a", fontFamily: "var(--font-great-vibes)" }}
          >
            munkáink
          </p>
        </div>
        {/* Képek grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {placeholderImages.map((image) => (
            <div
              key={image.id}
              className="relative aspect-square overflow-hidden rounded-2xl group cursor-pointer"
              style={{ border: "1px solid rgba(200,132,122,0.2)" }}
            >
              <img
                src={image.src}
                alt={image.alt}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
              {/* Hover overlay */}
              <div
                className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                style={{ background: "rgba(160,82,74,0.5)" }}
              >
                <span className="text-white text-lg font-semibold tracking-wide">
                  {image.alt}
                </span>
              </div>
            </div>
          ))}
        </div>
        {/* Megjegyzés a placeholderről */}
        <p className="text-center mt-8 text-sm" style={{ color: "#c8847a" }}>
          ✨ Hamarosan valódi munkáink is megjelennek itt!
        </p>
      </div>
    </section>
  );
}
