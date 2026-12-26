import Image from "next/image";

import { cn } from "@/lib/utils";
import { siteConfig } from "@/lib/site";

/**
 * Logo do Laticínio Vovozinha.
 *
 * Arquivo em `public/LOGO ORIGINAL VOVOZINHA.png` (799x376, PNG com fundo
 * transparente). Exibido inteiro e sem recorte: a cor vem da própria arte,
 * por isso o mesmo componente serve para o header e para o rodapé.
 *
 * Para trocar o logo, basta substituir esse arquivo — nenhum outro ajuste
 * é necessário, inclusive o favicon (regerado a partir daqui).
 */
export function Logo({
  className,
  height = 56,
}: {
  className?: string;
  /** Altura exibida em pixels. A largura segue a proporção do arquivo original. */
  height?: number;
}) {
  return (
    <Image
      src="/LOGO ORIGINAL VOVOZINHA.png"
      alt={`${siteConfig.name} — Laticínio`}
      width={799}
      height={376}
      sizes={`${Math.round(height * 2.125)}px`}
      quality={75}
      loading="lazy"
      decoding="async"
      style={{ height: `${height}px`, width: "auto" }}
      className={cn("object-contain", className)}
    />
  );
}
