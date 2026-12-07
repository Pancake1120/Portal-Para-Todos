import { cn } from "@/lib/utils";

type Props = {
  /** "escuro" quando a marca fica sobre um fundo escuro. */
  tom?: "claro" | "escuro";
  className?: string;
};

/** Marca do portal: uma pessoa diante de uma porta iluminada, em forma de arco. */
export function Logo({ tom = "claro", className }: Props) {
  const escuro = tom === "escuro";

  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <svg viewBox="0 0 48 48" aria-hidden="true" focusable="false" className="size-11 shrink-0">
        <path
          d="M5 45V23C5 12.5 13.5 4 24 4s19 8.5 19 19v22z"
          className={escuro ? "fill-lilas" : "fill-primary"}
        />
        <path d="M13 45V25c0-6.1 4.9-11 11-11s11 4.9 11 11v20z" className="fill-destaque" />
        <circle cx="24" cy="25.5" r="4" className="fill-tinta" />
        <path d="M17 45v-5.5a7 7 0 0 1 14 0V45z" className="fill-tinta" />
      </svg>
      <span className="flex flex-col font-display leading-none">
        <span className="text-sm font-medium">Portal</span>
        <span className={cn("text-lg font-bold", escuro ? "text-destaque" : "text-primary")}>
          Para Todos
        </span>
      </span>
    </span>
  );
}
