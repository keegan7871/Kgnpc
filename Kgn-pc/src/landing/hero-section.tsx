import LinkButton from "../components/linkButton";

export default function HeroSection() {
  return (
    <section
      className="bg-backgroundp flex flex-col-reverse md:flex-row items-center justify-center gap-10 md:gap-14 py-16 md:py-20 lg:py-24 px-6"
      id="Home"
    >
      <div className="flex flex-col gap-6 max-w-lg text-center md:text-left md:items-start items-center">
        <h1
          className="text-4xl md:text-5xl lg:text-6xl font-headline font-bold tracking-tighter text-white leading-tight"
          aria-label="Tu PC al máximo rendimiento"
        >
          Tu PC al <span className="text-textp">máximo rendimiento.</span>
        </h1>

        <p
          className="text-lg md:text-xl text-texts/80 leading-relaxed max-w-md"
          aria-label="Descripción de servicios técnicos de reparación, optimización y armado de PC"
        >
          Reparamos, optimizamos y renovamos tu equipo. Más de 10 años de
          experiencia en soporte técnico y armado de PC. Servicio confiable,
          rápido y con garantía.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
          <LinkButton
            className="bg-textp text-white text-lg font-semibold rounded-md px-4 py-3 hover:bg-[#7130f4] transition w-full sm:w-auto"
            link="https://api.whatsapp.com/send/?phone=541136870503&text&type=phone_number&app_absent=0"
            text="Contactar por WhatsApp"
            target="_blank"
          />

          <LinkButton
            className="bg-white/10 border border-white/10 text-white text-lg font-semibold rounded-md px-4 py-3 hover:bg-white/20 transition w-full sm:w-auto"
            link="#Services"
            text="Ver servicios"
            target="_self"
          />
        </div>
      </div>

      <div className="relative rounded-xl overflow-hidden shadow-2xl shadow-textp/20 max-w-md w-full">
        <img
          src="https://i.imgur.com/MagOA7t.jpeg"
          alt="imagen ilustrativa de una pc armada"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-backgroundp/80 via-backgroundp/40 to-transparent"></div>
      </div>
    </section>
  );
}
