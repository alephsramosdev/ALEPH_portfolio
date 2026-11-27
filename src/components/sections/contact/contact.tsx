import { FigmaButton } from "@/components/ui/figma/button";
import { contactAction, contactLinks, siteConfig } from "@/config/site";
import { SplitLetters, SplitWords } from "@/components/ui/split-letters";
import { ContactScene } from "./contact-scene";
import {
  Bottom,
  ButtonSpot,
  Card,
  CardSurface,
  EdgeX,
  EdgeY,
  Email,
  Grip,
  Invert,
  Measure,
  RightRail,
  Selection,
  TitleWrap,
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

export function Contact() {
  const { email } = siteConfig;
  const action = contactAction();

  return (
    <ContactScene>
      <Card data-card="">
        <CardSurface data-surface="" aria-hidden />
        <Top>
          <TitleWrap data-select="">
            <Title id="contato-titulo" aria-label="Contato" data-anim="title">
              <SplitLetters copy={false}>Contato</SplitLetters>
            </Title>
            {/* Seleção do Figma arrastada pela rolagem, invertendo as cores. */}
            <Selection aria-hidden data-select-box="">
              <Invert />
              <EdgeX data-edge="top" />
              <EdgeX data-edge="bottom" />
              <EdgeY data-edge="left" />
              <Grip data-corner="tl" />
              <Grip data-corner="bl" />
              <RightRail>
                <EdgeY data-edge="right" />
                <Grip data-corner="tr" />
                <Grip data-corner="br" />
                <Measure data-select-size="" />
              </RightRail>
            </Selection>
          </TitleWrap>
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
                  <SocialLink href={link.url} target="_blank" rel="noopener noreferrer">
                    {link.label}
                  </SocialLink>
                </li>
              ))}
            </Socials>
            {email && (
              <Email href={`mailto:${email}`} data-anim="email">
                {email}
              </Email>
            )}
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
            {action && (
              <ButtonSpot data-anim="cta">
                <FigmaButton href={action.href}>{action.label}</FigmaButton>
              </ButtonSpot>
            )}
          </Offer>
        </Bottom>
      </Card>
    </ContactScene>
  );
}
