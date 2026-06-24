import contactData from "@/public/data/contact.json";
export default function Contact() {
  const { phone, address, instagram, booking_url, open_hours } = contactData;
  return (
    <section
      id="idopont"
      className="py-24 px-6"
      style={{
        background: "linear-gradient(180deg, #f0d5cf 0%, #f9ece8 100%)",
      }}
    >
      <div className="max-w-3xl mx-auto">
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
            Foglalj időpontot!
          </h2>
          <p
            className="font-script text-3xl"
            style={{ color: "#c8847a", fontFamily: "var(--font-great-vibes)" }}
          >
            várunk szeretettel
          </p>
        </div>
        {/* Kártya */}
        <div
          className="rounded-3xl p-8 md:p-12 shadow-md space-y-6"
          style={{
            background: "rgba(255,255,255,0.7)",
            backdropFilter: "blur(8px)",
            border: "1px solid rgba(200,132,122,0.2)",
          }}
        >
          {/* Foglalás gomb */}
          <div className="text-center mb-8">
            <a
              href={booking_url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block px-10 py-4 rounded-full text-white font-semibold text-lg tracking-wide transition-all duration-300 hover:opacity-90 hover:scale-105"
              style={{
                background: "linear-gradient(135deg, #c8847a, #a0524a)",
              }}
            >
              Időpontfoglalás online →
            </a>
          </div>
          {/* Elválasztó */}
          <div className="flex items-center gap-3">
            <div
              className="h-px flex-1"
              style={{ background: "rgba(200,132,122,0.3)" }}
            />
            <span style={{ color: "#c8847a" }}>♥️</span>
            <div
              className="h-px flex-1"
              style={{ background: "rgba(200,132,122,0.3)" }}
            />
          </div>
          {/* Elérhetőségek */}
          <div className="space-y-4">
            {/* Telefon */}
            <div className="flex items-center gap-4">
              <div
                className="w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0"
                style={{ background: "rgba(200,132,122,0.15)" }}
              >
                <span>📞</span>
              </div>
              <div>
                <p
                  className="text-xs uppercase tracking-widest mb-1"
                  style={{ color: "#c8847a" }}
                >
                  Telefon
                </p>
                <a
                  href={`tel:${phone.replace(/\//g, "")}`}
                  className="font-semibold hover:underline"
                  style={{ color: "#5a3a35" }}
                >
                  {phone}
                </a>
              </div>
            </div>
            {/* Instagram */}
            <div className="flex items-center gap-4">
              <div
                className="w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0"
                style={{ background: "rgba(200,132,122,0.15)" }}
              >
                <span>📸</span>
              </div>
              <div>
                <p
                  className="text-xs uppercase tracking-widest mb-1"
                  style={{ color: "#c8847a" }}
                >
                  Instagram
                </p>
                <div className="flex flex-col gap-1">
                  {instagram.map((account) => (
                    <a
                      key={account.label}
                      href={account.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-semibold hover:underline"
                      style={{ color: "#5a3a35" }}
                    >
                      @{account.label}
                    </a>
                  ))}
                </div>
              </div>
            </div>
            {/* Nyitvatartás */}
            <div className="flex items-center gap-4">
              <div
                className="w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0"
                style={{ background: "rgba(200,132,122,0.15)" }}
              >
                <span>🕐</span>
              </div>
              <div>
                <p
                  className="text-xs uppercase tracking-widest mb-1"
                  style={{ color: "#c8847a" }}
                >
                  Nyitvatartás
                </p>
                <p className="font-semibold" style={{ color: "#5a3a35" }}>
                  {open_hours}
                </p>
              </div>
            </div>
            {/* Cím */}
            <div className="flex items-center gap-4">
              <div
                className="w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0"
                style={{ background: "rgba(200,132,122,0.15)" }}
              >
                <span>📍</span>
              </div>
              <div>
                <p
                  className="text-xs uppercase tracking-widest mb-1"
                  style={{ color: "#c8847a" }}
                >
                  Cím
                </p>
                <a
                  href={`https://maps.google.com/?q=${encodeURIComponent(address)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold hover:underline"
                  style={{ color: "#5a3a35" }}
                >
                  {address}
                </a>
              </div>
            </div>
          </div>
        </div>
        {/* Footer */}
        {/* Google Maps */}
        <div
          className="mt-10 rounded-2xl overflow-hidden shadow-md"
          style={{ border: "1px solid rgba(200,132,122,0.2)" }}
        >
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d4588.147986491693!2d19.054989077467848!3d47.489530996052835!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x4741dc45165b664b%3A0xa2953aaaa72ba42b!2sBudapest%2C%20Veres%20P%C3%A1ln%C3%A9%20u.%2032%2C%201052!5e1!3m2!1shu!2shu!4v1782303339840!5m2!1shu!2shu"
            allowfullscreen=""
            referrerpolicy="strict-origin-when-cross-origin"
            width="100%"
            height="300"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="Holnaplány Beautysalon térkép"
          ></iframe>
        </div>
        <p className="text-center mt-12 text-sm" style={{ color: "#c8847a" }}>
          © {new Date().getFullYear()} Holnaplány Beautysalon · Minden jog
          fenntartva
        </p>
      </div>
    </section>
  );
}
