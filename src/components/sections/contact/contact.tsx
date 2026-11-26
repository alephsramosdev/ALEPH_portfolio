import { FigmaButton } from "@/components/ui/figma/button";
import { contactLinks, siteConfig } from "@/config/site";
import { SplitLetters, SplitWords } from "@/components/ui/split-letters";
import { ContactScene } from "./contact-scene";
import {
  Bottom,
  ButtonSpot,
  Card,
  CardSurface,
  Email,
  Intro,
  Offer,
  Reach,
  SocialLink,
  Socials,
  Statement,
  Status,
  Title,
  Top,
} from "./contact.styles";

/** Mostrado enquanto o e-mail não for configurado em `siteConfig.email`. */
const EMAIL_PLACEHOLDER = "seuemail@dominio.com";

export function Contact() {
  const { email } = siteConfig;
  const mailto = email ? `mailto:${email}` : undefined;

  return (
    <ContactScene>
      <Card data-card="">
        <CardSurface data-surface="" aria-hidden />
        <Top>
          <Title id="contato-titulo" aria-label="Contato" data-anim="title">
            <SplitLetters copy={false}>Contato</SplitLetters>
          </Title>
          <Intro data-anim="words">
            <SplitWords>
              Me conte o que você está construindo e para onde quer levar. Se
              fizer sentido, respondo em um ou dois dias.
            </SplitWords>
          </Intro>
        </Top>

        <Bottom>
          <Reach>
            <Socials>
              {contactLinks.map((link) => (
                <li key={link.label} data-anim="link">
                  <SocialLink
                    href={link.url || undefined}
                    target={link.url ? "_blank" : undefined}
                    rel={link.url ? "noopener noreferrer" : undefined}
                  >
                    {link.label}
                  </SocialLink>
                </li>
              ))}
            </Socials>
            <Email href={mailto} data-anim="email">{email || EMAIL_PLACEHOLDER}</Email>
          </Reach>

          <Offer>
            <Statement data-anim="words">
              <SplitWords>
                Estou aberto a trabalhos freelance no mundo todo, em{" "}
                <em>projetos ambiciosos</em> e na ideia diferente de vez em
                quando.
              </SplitWords>
            </Statement>
            <Status data-anim="status">Agenda aberta para 2027</Status>
            <ButtonSpot data-anim="cta">
              <FigmaButton href={mailto ?? "#contato"}>
                Enviar mensagem
              </FigmaButton>
            </ButtonSpot>
          </Offer>
        </Bottom>
      </Card>
    </ContactScene>
  );
}
