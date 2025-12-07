// export default function Cards({
//   title,
//   description,
//   icon: Icon,
// }: {
//   icon: React.ElementType; // recibe el icono como componente
//   title: string;
//   description: string;
// }) {
//   return (
//     <div
//       className="
//         rounded-lg border border-backgroundp/50 p-6 bg-backgroundp/50
//         shadow-md transition-all duration-300 ease-out
//         flex flex-col gap-4
//         items-center
//         hover:-translate-y-2
//         hover:shadow-xl hover:shadow-textp/30
//         hover:border-textp

//       "
//     >
//       <Icon className="w-10 h-10 text-textp" />
//       <h2 className="text-texts text-xl font-bold">{title}</h2>
//       <p className="text-[#A3A3A3]">{description}</p>
//     </div>
//   );
// }

export default function Cards({
  title,
  description,
  icon: Icon,
}: {
  icon: React.ElementType;
  title: string;
  description: string;
}) {
  return (
    <div
      className="
        rounded-lg border border-backgroundp/50 p-6 bg-backgroundp/50 
        shadow-md transition-all duration-300 ease-out
        
        flex flex-col items-center text-center gap-4

        w-full  
        max-w-xs sm:max-w-sm md:max-w-md  
        min-h-[180px] sm:min-h-[300px]

        hover:-translate-y-2
        hover:shadow-xl hover:shadow-textp/30
        hover:border-textp
      "
    >
      <Icon className="w-10 h-10 text-textp" />

      <h2 className="text-texts text-xl font-bold">{title}</h2>

      <p className="text-[#A3A3A3] text-sm sm:text-base">{description}</p>
    </div>
  );
}
