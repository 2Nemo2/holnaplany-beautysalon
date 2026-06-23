export default function Hero() {
  return (
    <section
      className="relative min-h-screen flex flex-col items-center justify-center text-center px-6 overflow-hidden"
      style={{
        background:
          "linear-gradient(135deg, #f9ece8 0%, #f0d5cf 50%, #f9ece8 100%)",
      }}
    >
      {/* Dekoratív körök a háttérben */}
      <div
        className="absolute top-0 left-0 w-64 h-64 rounded-full opacity-20"
        style={{
          background: "radial-gradient(circle, #c8847a, transparent)",
          transform: "translate(-30%, -30%)",
        }}
      />
      <div
        className="absolute bottom-0 right-0 w-96 h-96 rounded-full opacity-20"
        style={{
          background: "radial-gradient(circle, #c8847a, transparent)",
          transform: "translate(30%, 30%)",
        }}
      />
      {/* Tartalom */}
      <div className="relative z-10 flex flex-col items-center gap-4">
        {/* Kis dekoratív vonal */}
        <div className="flex items-center gap-3 mb-2">
          <div className="h-px w-12" style={{ background: "#c8847a" }} />
          <span style={{ color: "#c8847a", fontSize: "1.2rem" }}>♥️</span>
          <div className="h-px w-12" style={{ background: "#c8847a" }} />
        </div>
        {/* Főcím */}
        <h1
          className="text-6xl md:text-8xl font-bold tracking-widest uppercase"
          style={{ color: "#a0524a", fontFamily: "var(--font-playfair)" }}
        >
          Holnaplány
        </h1>
        {/* Script alcím */}
        <p
          className="text-5xl md:text-6xl font-script"
          style={{ color: "#c8847a", fontFamily: "var(--font-great-vibes)" }}
        >
          beautysalon
        </p>
        {/* Szlogen */}
        <p
          className="mt-4 text-lg md:text-xl tracking-wide max-w-md"
          style={{ color: "#5a3a35", fontFamily: "var(--font-lato)" }}
        >
          Megújulás a tekintetedtől a lépteidig!
        </p>
        {/* Értékek */}
        <p
          className="text-sm tracking-widest uppercase mt-2"
          style={{ color: "#c8847a" }}
        >
          Szépség • Ápolás • Nőiesség • Magabiztosság
        </p>
        {/* CTA gombok */}
        <div className="flex flex-col sm:flex-row gap-4 mt-8">
          <a
            href="#idopont"
            className="px-8 py-3 rounded-full text-white font-semibold tracking-wide transition-all duration-300 hover:opacity-90 hover:scale-105"
            style={{ background: "linear-gradient(135deg, #c8847a, #a0524a)" }}
          >
            Foglalj időpontot
          </a>
          <a
            href="#szolgaltatasok"
            className="px-8 py-3 rounded-full font-semibold tracking-wide border-2 transition-all duration-300 hover:scale-105"
            style={{ borderColor: "#c8847a", color: "#c8847a" }}
          >
            Szolgáltatások
          </a>
        </div>
      </div>
      {/* Lefelé mutató nyíl */}
      <div
        className="absolute bottom-8 animate-bounce"
        style={{ color: "#c8847a" }}
      >
        <svg
          width="24"
          height="24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          viewBox="0 0 24 24"
        >
          <path d="M12 5v14M5 12l7 7 7-7" />
        </svg>
      </div>
    </section>
  );
}
