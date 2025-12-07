import { Wrench, GaugeCircle, Cpu } from "lucide-react";
import Cards from "../components/cards";

export default function Services() {
  return (
    <section className="bg-[#202020]" id="Services">
      <div className="flex-col flex items-center text-center gap-6 py-16 md:py-24 lg:py-32 px-6 md:px-12 lg:px-24">
        <h2
          className="text-4xl md:text-4xl lg:text-6xl font-headline font-bold tracking-tighter text-white"
          aria-label="Soluciones Informáticas a tu Medida"
        >
          Soluciones Informáticas a tu Medida
        </h2>

        <p
          className="text-lg md:text-xl text-muted-foreground text-[#A3A3A3] max-w-3xl"
          aria-label="Descripción introductoria de los servicios informáticos"
        >
          Desde reparaciones complejas hasta la creación de tu PC soñada,
          ofrezco un servicio completo, transparente y garantizado para que tu
          equipo rinda al máximo.
        </p>
      </div>

      <div className="flex gap-5 flex-wrap justify-center px-6 md:px-12 lg:px-24 pb-16 md:pb-24 lg:pb-32">
        <Cards
          icon={Wrench}
          title="Reparación y Mantenimiento"
          description="¿Tu PC no enciende, se reinicia o hace ruidos? Diagnóstico y reparación de fallos de hardware. Limpieza profunda y mantenimiento preventivo para alargar la vida de tu equipo."
          aria-label="Servicio de reparación y mantenimiento"
        />
        <Cards
          icon={GaugeCircle}
          title="Optimización y Software"
          description="Eliminación de virus, formateo e instalación de Windows y programas. Optimizo tu sistema para que funcione a máxima velocidad. ¡Deja atrás la lentitud!"
          aria-label="Servicio de optimización y software"
        />
        <Cards
          icon={Cpu}
          title="Armado y Actualización (Upgrades)"
          description="Asesoría para armar tu PC ideal (Gamer, Diseño, Oficina) ajustada a tu presupuesto. Actualizo tus componentes (SSD, RAM, Placa de video) para potenciar tu computadora."
          aria-label="Servicio de armado y actualización de computadora"
        />
      </div>
    </section>
  );
}
