import { Container } from "@/components/layout/Container";
import { Section, SectionHeader } from "@/components/layout/Section";
import { PhotoSlot } from "@/components/ui/PhotoSlot";
import { gallery } from "@/content/home";
import { cn } from "@/lib/utils";

/**
 * Galeria editorial assimetrica: uma grande, uma vertical e duas menores.
 * Sem grid generico 3x3.
 */
/** Largura real de cada item: o primeiro ocupa a grade inteira, os demais metade. */
function sizesFor(layoutClass: string): string {
  if (layoutClass.includes("sm:col-span-4")) return "100vw";
  if (layoutClass.includes("sm:row-span-4")) return "(max-width: 640px) 100vw, 50vw";
  return "50vw";
}

export function Gallery() {
  const order = ["order-1", "order-2", "order-4", "order-3"];

  return (
    <Section id="galeria" tone="soft" withDivider>
      <Container size="wide">
        <SectionHeader
          eyebrow={gallery.eyebrow}
          title={gallery.title}
          description={gallery.description}
        />

        <div className="mt-16 grid grid-cols-4 gap-4 sm:mt-20 sm:auto-rows-[150px] lg:auto-rows-[180px] lg:gap-5">
          {gallery.items.map((item, index) => (
            <div
              key={item.label}
              className={cn(
                "reveal-scale overflow-hidden rounded-2xl",
                order[index],
                item.layoutClass,
              )}
            >
              <PhotoSlot
                photo={item}
                sizes={sizesFor(item.layoutClass)}
                className="size-full"
              />
            </div>
          ))}
        </div>
      </Container>
    </Section>
  );
}
