import type { Metadata } from "next";
import { Column, Line, Text } from "@once-ui-system/core";
import { HeroBento, HeroShowcase, HeroSplit } from "@/components/home/Hero";

// Internal page to compare hero mockups: not indexed, not in the sitemap.
export const metadata: Metadata = {
  title: "Maquettes de la hero",
  robots: { index: false, follow: false },
};

const mockups = [
  {
    id: "a",
    label: "A · Split",
    note: "Texte à gauche, Rzner dans une fenêtre inclinée avec une carte « Projet phare ».",
    Hero: HeroSplit,
  },
  {
    id: "b",
    label: "B · Vitrine",
    note: "Titre centré, grande scène Rzner pleine largeur avec ses chiffres clés.",
    Hero: HeroShowcase,
  },
  {
    id: "c",
    label: "C · Bento",
    note: "Titre à gauche, grille de tuiles autour de Rzner (Claude MCP, stack, chiffres).",
    Hero: HeroBento,
  },
];

export default function HeroMockups() {
  return (
    <Column maxWidth="m" gap="80" paddingY="24" horizontal="center">
      {mockups.map(({ id, label, note, Hero }, index) => (
        <Column key={id} id={`maquette-${id}`} fillWidth gap="16">
          <Column gap="4" paddingX="l">
            <Text variant="label-strong-m" onBackground="brand-medium">
              Maquette {label}
            </Text>
            <Text variant="body-default-s" onBackground="neutral-weak">
              {note}
            </Text>
          </Column>
          <Line />
          <Hero priority={index === 0} />
        </Column>
      ))}
    </Column>
  );
}
