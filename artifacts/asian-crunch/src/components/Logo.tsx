import { Link } from "wouter";

export function Logo({ className = "" }: { className?: string }) {
  return (
    <Link href="/">
      <div className={`flex items-center gap-2 cursor-pointer group ${className}`}>
        <img
          src="/logo.jpeg"
          alt="Asian Crunch"
          className="w-12 h-12 object-contain rounded-full border border-white/10 transition-transform duration-300 group-hover:scale-110"
        />
        <div className="flex flex-col">
          <span className="font-display font-bold text-xl leading-none tracking-tight text-white uppercase group-hover:text-primary transition-colors">
            Asian Crunch
          </span>
          <span className="text-[0.6rem] font-sans text-secondary font-medium tracking-widest uppercase">
            El Sabor de Asia
          </span>
        </div>
      </div>
    </Link>
  );
}
