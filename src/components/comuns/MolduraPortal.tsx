import { cn } from "@/lib/utils";

type Props = {
  src: string;
  alt: string;
  largura: number;
  altura: number;
  /** true só para a imagem principal do topo da página. */
  prioridade?: boolean;
  className?: string;
};

/** Ilustração dentro do arco do portal, a forma que identifica o site. */
export function MolduraPortal({ src, alt, largura, altura, prioridade = false, className }: Props) {
  return (
    <div className={cn("relative mx-auto w-full max-w-sm", className)}>
      <div
        aria-hidden="true"
        className="forma-portal absolute inset-0 translate-x-3 translate-y-3 border-2 border-tinta bg-destaque"
      />
      <img
        src={src}
        alt={alt}
        width={largura}
        height={altura}
        loading={prioridade ? "eager" : "lazy"}
        fetchPriority={prioridade ? "high" : "auto"}
        className="forma-portal relative aspect-[4/5] w-full border-2 border-tinta bg-ilustracao object-cover"
      />
    </div>
  );
}
