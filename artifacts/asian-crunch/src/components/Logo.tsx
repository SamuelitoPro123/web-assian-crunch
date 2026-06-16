import { Link } from "wouter";

export function Logo({ className = "" }: { className?: string }) {
  return (
    <Link href="/">
      <div className={`flex items-center gap-2 cursor-pointer group ${className}`}>
        <svg
          width="40"
          height="40"
          viewBox="0 0 100 100"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="transition-transform duration-300 group-hover:scale-110"
        >
          <rect x="10" y="10" width="80" height="80" rx="16" fill="hsl(var(--primary))" />
          <path
            d="M50 25L75 75H60L55 65H45L40 75H25L50 25Z"
            fill="hsl(var(--secondary))"
          />
          <circle cx="50" cy="45" r="5" fill="hsl(var(--background))" />
          <path
            d="M30 35C40 30 60 30 70 35"
            stroke="hsl(var(--secondary))"
            strokeWidth="4"
            strokeLinecap="round"
          />
        </svg>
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
