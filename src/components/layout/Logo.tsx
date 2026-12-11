import Image from "next/image";

import { blurFor } from "@/lib/blur";
import { cn } from "@/lib/utils";
import { siteConfig } from "@/lib/site";

/**
 * Logo do Laticínio Vovozinha.
 *
 * Arquivo em `public/logo-vovozinha.png` (512x341, PNG com fundo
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
  /** Altura exibida em pixels. A largura segue a proporção 3:2 do arquivo. */
  height?: number;
}) {
  return (
    <Image
      src="/logo-vovozinha.png"
      alt={`${siteConfig.name} — Laticínio`}
      width={512}
      height={341}
      sizes={`${Math.round(height * 1.5)}px`}
      quality={75}
      loading="lazy"
      decoding="async"
      placeholder="blur"
      blurDataURL={blurFor("/logo-vovozinha.png")}
      style={{ height: `${height}px`, width: "auto" }}
      className={cn("object-contain", className)}
    />
  );
}
