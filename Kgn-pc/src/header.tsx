import Logo from "./components/logo.tsx";

export default function Header() {
  return (
    <header className="border-b border-border bg-backgroundp sticky top-0 z-50 px-6 md:px-12 lg:px-16 xl:px-24 2xl:px-32">
      <div className=" flex h-14  items-center">
        <div className="mr-4 flex ">
          <a
            href="#Home"
            className="mr-6 flex items-center space-x-2"
            aria-label="Ir al inicio de la página"
          >
            <Logo className="h-8 w-auto text-textp " />
            <span className="font-bold font-headline text-xl text-white">
              <span className="text-textp">k</span>gn.pc
            </span>
          </a>
        </div>

        <nav className="flex items-center gap-4 sm:gap-6 ml-auto">
          <a
            href="#Services"
            className="transition-colors hover:text-foreground/80 text-texts/60 hover:text-texts/90"
          >
            Servicios
          </a>
          <a
            href="#Contact"
            className="transition-colors hover:text-foreground/80 text-texts/60 hover:text-texts/90"
          >
            Contacto
          </a>
        </nav>
      </div>
    </header>
  );
}
