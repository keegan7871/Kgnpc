// import { useState } from "react";

// export default function ContactForm() {
//   // Estados para controlar la carga y el mensaje de éxito
//   const [isSubmitting, setIsSubmitting] = useState(false);
//   const [showSuccessMessage, setShowSuccessMessage] = useState(false);

//   const handleSubmit = async (e) => {
//     e.preventDefault(); // Evita que la página se recargue o redirija
//     setIsSubmitting(true);

//     const formData = new FormData(e.target);

//     try {
//       // Enviamos los datos usando fetch en lugar de la acción por defecto del form
//       const response = await fetch("https://getform.io/f/awnypzpb", {
//         method: "POST",
//         body: formData,
//         headers: {
//           Accept: "application/json",
//         },
//       });

//       if (response.ok) {
//         // Si se envió bien:
//         setShowSuccessMessage(true); // Mostramos el mensaje
//         e.target.reset(); // Limpiamos los campos del formulario

//         // Ocultamos el mensaje automáticamente después de 5 segundos
//         setTimeout(() => {
//           setShowSuccessMessage(false);
//         }, 5000);
//       }
//     } catch (error) {
//       console.error("Error al enviar el formulario:", error);
//     } finally {
//       setIsSubmitting(false);
//     }
//   };

//   return (
//     <div className="relative">
//       <form
//         onSubmit={handleSubmit}
//         className="
//           w-full max-w-lg mx-auto p-6 rounded-xl bg-backgroundp/50
//           flex flex-col gap-6
//         "
//         aria-label="Formulario de contacto"
//       >
//         {/* Nombre */}
//         <div className="flex flex-col gap-1">
//           <label htmlFor="name" className="text-texts font-semibold">
//             Nombre
//           </label>
//           <input
//             id="name"
//             type="text"
//             name="name"
//             placeholder="Nombre completo"
//             className="
//               rounded-lg p-3 bg-backgroundp/30 border border-backgroundp/50
//               text-texts focus:border-textp outline-none
//             "
//             required
//           />
//         </div>

//         {/* Teléfono */}
//         <div className="flex flex-col gap-1">
//           <label htmlFor="phone" className="text-texts font-semibold">
//             Teléfono
//           </label>
//           <input
//             id="phone"
//             type="tel"
//             name="phone"
//             placeholder="11 2345 6789"
//             className="
//               rounded-lg p-3 bg-backgroundp/30 border border-backgroundp/50
//               text-texts focus:border-textp outline-none
//             "
//             required
//           />
//         </div>

//         {/* Email */}
//         <div className="flex flex-col gap-1">
//           <label htmlFor="email" className="text-texts font-semibold">
//             Email <span className="text-gray-400">(opcional)</span>
//           </label>
//           <input
//             id="email"
//             type="email"
//             name="email"
//             placeholder="ejemplo@gmail.com"
//             className="
//               rounded-lg p-3 bg-backgroundp/30 border border-backgroundp/50
//               text-texts focus:border-textp outline-none
//             "
//           />
//         </div>

//         {/* Problema */}
//         <div className="flex flex-col gap-1">
//           <label htmlFor="message" className="text-texts font-semibold">
//             Descripción del problema
//           </label>
//           <textarea
//             id="message"
//             name="message"
//             placeholder="Contame qué problema tiene el equipo..."
//             className="
//               rounded-lg p-3 bg-backgroundp/30 border border-backgroundp/50
//               text-texts focus:border-textp outline-none
//               min-h-[120px]
//               resize-none
//             "
//             required
//           />
//         </div>

//         {/* Botón */}
//         <button
//           className={`
//             mt-4 p-3 rounded-lg bg-textp text-white font-semibold
//             transition-all flex justify-center items-center
//             ${
//               isSubmitting
//                 ? "opacity-70 cursor-not-allowed"
//                 : "hover:bg-[#7130f4]"
//             }
//           `}
//           type="submit"
//           disabled={isSubmitting}
//         >
//           {isSubmitting ? "Enviando..." : "Enviar solicitud"}
//         </button>
//       </form>

//       {/* Mensaje Flotante (Toast) */}
//       {showSuccessMessage && (
//         <div className="fixed bottom-5 right-5 bg-green-500 text-white px-6 py-3 rounded-lg shadow-xl z-50 animate-bounce md:animate-none md:transition-all">
//           <div className="flex items-center gap-2">
//             <svg
//               xmlns="http://www.w3.org/2000/svg"
//               className="h-6 w-6"
//               fill="none"
//               viewBox="0 0 24 24"
//               stroke="currentColor"
//             >
//               <path
//                 strokeLinecap="round"
//                 strokeLinejoin="round"
//                 strokeWidth={2}
//                 d="M5 13l4 4L19 7"
//               />
//             </svg>
//             <span className="font-medium">Enviado correctamente</span>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }

import { useState } from "react";

export default function ContactForm() {
  // Estados
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccessMessage, setShowSuccessMessage] = useState(false);

  // Manejo del envío
  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (isSubmitting) return; // evita doble envío
    setIsSubmitting(true);

    const form = e.currentTarget as HTMLFormElement;
    const formData = new FormData(form);

    try {
      const response = await fetch("https://getform.io/f/awnypzpb", {
        method: "POST",
        body: formData,
        headers: {
          Accept: "application/json",
        },
      });

      if (response.ok) {
        setShowSuccessMessage(true);
        form.reset();

        setTimeout(() => {
          setShowSuccessMessage(false);
        }, 5000);
      }
    } catch (error) {
      console.error("Error al enviar el formulario:", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="relative">
      <form
        onSubmit={handleSubmit}
        className="
          w-full max-w-lg mx-auto p-6 rounded-xl bg-backgroundp/50
          flex flex-col gap-6
        "
        aria-label="Formulario de contacto"
      >
        {/* Nombre */}
        <div className="flex flex-col gap-1">
          <label htmlFor="name" className="text-texts font-semibold">
            Nombre
          </label>
          <input
            id="name"
            type="text"
            name="name"
            placeholder="Nombre completo"
            className="
              rounded-lg p-3 bg-backgroundp/30 border border-backgroundp/50
              text-texts focus:border-textp outline-none
            "
            required
          />
        </div>

        {/* Teléfono */}
        <div className="flex flex-col gap-1">
          <label htmlFor="phone" className="text-texts font-semibold">
            Teléfono
          </label>
          <input
            id="phone"
            type="tel"
            name="phone"
            placeholder="11 2345 6789"
            className="
              rounded-lg p-3 bg-backgroundp/30 border border-backgroundp/50
              text-texts focus:border-textp outline-none
            "
            required
          />
        </div>

        {/* Email */}
        <div className="flex flex-col gap-1">
          <label htmlFor="email" className="text-texts font-semibold">
            Email <span className="text-gray-400">(opcional)</span>
          </label>
          <input
            id="email"
            type="email"
            name="email"
            placeholder="ejemplo@gmail.com"
            className="
              rounded-lg p-3 bg-backgroundp/30 border border-backgroundp/50
              text-texts focus:border-textp outline-none
            "
          />
        </div>

        {/* Problema */}
        <div className="flex flex-col gap-1">
          <label htmlFor="message" className="text-texts font-semibold">
            Descripción del problema
          </label>
          <textarea
            id="message"
            name="message"
            placeholder="Contame qué problema tiene el equipo..."
            className="
              rounded-lg p-3 bg-backgroundp/30 border border-backgroundp/50
              text-texts focus:border-textp outline-none
              min-h-[120px]
              resize-none
            "
            required
          />
        </div>

        {/* Botón */}
        <button
          className={`
            mt-4 p-3 rounded-lg bg-textp text-white font-semibold
            transition-all flex justify-center items-center
            ${
              isSubmitting
                ? "opacity-70 cursor-not-allowed"
                : "hover:bg-[#7130f4]"
            }
          `}
          type="submit"
          disabled={isSubmitting}
        >
          {isSubmitting ? "Enviando..." : "Enviar solicitud"}
        </button>
      </form>

      {/* Toast de éxito */}
      {showSuccessMessage && (
        <div className="fixed bottom-5 right-5 bg-green-500 text-white px-6 py-3 rounded-lg shadow-xl z-50 animate-bounce md:animate-none md:transition-all">
          <div className="flex items-center gap-2">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-6 w-6"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M5 13l4 4L19 7"
              />
            </svg>
            <span className="font-medium">Enviado correctamente</span>
          </div>
        </div>
      )}
    </div>
  );
}
