import Form from "../components/form";
import LinkButton from "../components/linkButton";

export default function Contact() {
  return (
    <section className="bg-[#202020] w-full py-16" id="Contact">
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 px-6 items-center">
        {/* Texto */}
        <div className="flex flex-col items-center md:items-start text-center md:text-left gap-6">
          <h3
            className="text-3xl md:text-4xl font-headline font-bold tracking-tighter text-white"
            aria-label="¿Listo para solucionar tu problema?"
          >
            ¿Listo para solucionar tu problema?
          </h3>

          <p
            className="text-lg md:text-xl text-[#A3A3A3] max-w-xl"
            aria-label="Mensaje invitando a escribir para obtener un diagnóstico técnico"
          >
            No dejes que una falla técnica frene tu día. Escríbeme ahora para un
            diagnóstico.
          </p>

          <LinkButton
            className="bg-[#25D366] text-white text-lg font-bold rounded-sm px-4 py-2 hover:bg-[#159443] transition w-full text-center"
            link="https://api.whatsapp.com/send/?phone=541136870503&text&type=phone_number&app_absent=0"
            text="Contactanos por whatsapp"
            target="_blank"
            aria-label="Abrir WhatsApp para contactar soporte técnico"
          />
        </div>

        {/* Formulario */}
        <Form aria-label="Formulario de contacto" />
      </div>
    </section>
  );
}
