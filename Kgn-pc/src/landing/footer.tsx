import { BsWhatsapp, BsInstagram } from "react-icons/bs";

export default function Footer() {
  return (
    <footer className="bg-backgroundp text-[#A3A3A3] py-6 px-6 md:px-12">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
        <p>
          © 2025 <span className="text-texts font-bold">kgn.pc</span> - Todos
          los derechos reservados.
        </p>
        <a
          href="https://www.google.com/maps/place/KgnPc/@-34.8289737,-58.6646579,20z/data=!4m6!3m5!1s0x95bcdd0310dd6d69:0xbd6d83d3b0af8e52!8m2!3d-34.8288874!4d-58.6646987!16s%2Fg%2F11yqv2t_hp?entry=ttu&g_ep=EgoyMDI1MTIwMi4wIKXMDSoASAFQAw%3D%3D"
          className="text-sm mt-1"
          target="_blank"
        >
          Barrio Golf Manzana 8 Casa 7
        </a>
        <div className="flex gap-3">
          <a
            href="https://www.instagram.com/kgn.pc/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Instagram"
            className="text-xl hover:text-texts transition-colors"
          >
            <BsInstagram />
          </a>

          <a
            href="https://api.whatsapp.com/send/?phone=541136870503&text&type=phone_number&app_absent=0"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="WhatsApp"
            className="text-xl hover:text-texts transition-colors"
          >
            <BsWhatsapp />
          </a>
        </div>
      </div>
    </footer>
  );
}
