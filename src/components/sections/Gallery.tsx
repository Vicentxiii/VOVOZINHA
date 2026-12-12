import { Container } from "@/components/layout/Container";
import { Section, SectionHeader } from "@/components/layout/Section";
import { AccordionGallery } from "@/components/ui/AccordionGallery";
import { gallery } from "@/content/home";

export function Gallery() {
  return (
    <Section id="galeria" tone="soft" withDivider>
      <Container size="wide">
        <SectionHeader
          eyebrow={gallery.eyebrow}
          title={gallery.title}
          description={gallery.description}
        />

        <div className="reveal mt-16 sm:mt-20">
          <AccordionGallery
            items={gallery.items.map((item) => ({
              image: item.src,
              label: item.label,
              alt: item.alt,
            }))}
            defaultIndex={0}
            accentColor="#e3b04a"
            overlayColor="#17233f"
            textColor="#f4f0e6"
            trigger="hover"
            height={460}
            gap={10}
            radius={16}
            expandRatio={0.52}
            grayscale
          />
        </div>
      </Container>
    </Section>
  );
}
