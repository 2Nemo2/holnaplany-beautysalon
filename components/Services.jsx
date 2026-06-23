import servicesData from "@/public/data/services.json";
export default function Services() {
  const { services } = servicesData;
  return (
    <section
      id="szolgaltatasok"
      className="py-24 px-6"
      style={{
        background: "linear-gradient(180deg, #f9ece8 0%, #f0d5cf 100%)",
      }}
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
            Szolgáltatások
          </h2>
          <p
            className="font-script text-3xl"
            style={{ color: "#c8847a", fontFamily: "var(--font-great-vibes)" }}
          >
            amiket kínálunk
          </p>
        </div>
        {/* Kártyák grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service) => (
            <div
              key={service.id}
              className="rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow duration-300"
              style={{
                background: "rgba(255,255,255,0.6)",
                backdropFilter: "blur(8px)",
                border: "1px solid rgba(200,132,122,0.2)",
              }}
            >
              {/* Ikon és név */}
              <div className="flex items-center gap-3 mb-4">
                <span className="text-3xl">{service.icon}</span>
                <h3 className="text-xl font-bold" style={{ color: "#a0524a" }}>
                  {service.name}
                </h3>
              </div>
              {/* Árlista */}
              <ul className="space-y-2">
                {service.items.map((item, index) => (
                  <li
                    key={index}
                    className="flex justify-between items-center text-sm py-2"
                    style={{
                      borderBottom:
                        index < service.items.length - 1
                          ? "1px solid rgba(200,132,122,0.15)"
                          : "none",
                    }}
                  >
                    <span style={{ color: "#5a3a35" }}>{item.name}</span>
                    <span
                      className="font-semibold ml-4 whitespace-nowrap"
                      style={{ color: "#c8847a" }}
                    >
                      {item.price.toLocaleString("hu-HU")} Ft
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
