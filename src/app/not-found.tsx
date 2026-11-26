import { ArrowLeftIcon } from "@phosphor-icons/react/ssr";
import type { Metadata } from "next";
import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { Stack } from "@/components/layout/stack";
import { Text } from "@/components/ui/text";
import { TextLink } from "@/components/ui/text-link";

export const metadata: Metadata = {
  title: "Página não encontrada",
};

export default function NotFound() {
  return (
    <Section>
      <Container>
        <Stack gap={6} align="flex-start">
          <Text variant="subheadline" tone="secondary">
            Erro 404
          </Text>
          <Text as="h1" variant="displayMedium">
            Página não encontrada.
          </Text>
          <TextLink href="/">
            <ArrowLeftIcon size={16} weight="bold" aria-hidden />
            Voltar para o início
          </TextLink>
        </Stack>
      </Container>
    </Section>
  );
}
