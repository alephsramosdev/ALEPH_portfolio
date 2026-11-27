import Image from "next/image";
import { contactLinks, siteConfig } from "@/config/site";
import {
  Avatar,
  Footer,
  Identity,
  NavLink,
  NavList,
  Row,
  Signature,
  SocialList,
} from "./site-footer.styles";

const nav = [
  { label: "Sobre", href: "/#sobre" },
  { label: "Projetos", href: "/#projetos" },
  { label: "Contato", href: "/#contato" },
];

/** Rodapé do site: links em cima e a assinatura (foto + @) ao centro. */
export function SiteFooter() {
  const { name, avatar } = siteConfig.author;
  const { email, copyrightYear } = siteConfig;

  return (
    <Footer>
      <Row>
        <Identity>
          {email && <a href={`mailto:${email}`}>{email}</a>}
          <span>
            © {copyrightYear} {name}
          </span>
        </Identity>

        <SocialList aria-label="Redes sociais">
          {contactLinks.map((link) => (
            <li key={link.label}>
              <a href={link.url} target="_blank" rel="noopener noreferrer">
                {link.label}
              </a>
            </li>
          ))}
        </SocialList>

        <nav aria-label="Rodapé">
          <NavList>
            {nav.map((item) => (
              <li key={item.href}>
                <NavLink href={item.href}>{item.label}</NavLink>
              </li>
            ))}
          </NavList>
        </nav>
      </Row>

      <Signature href={siteConfig.social.instagram || undefined} target="_blank" rel="noopener noreferrer">
        <Avatar>{avatar && <Image src={avatar} alt={name} fill sizes="40px" />}</Avatar>
        @alephsramosdev
      </Signature>
    </Footer>
  );
}
