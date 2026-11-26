import { contactLinks, siteConfig } from "@/config/site";
import {
  BigName,
  Footer,
  Identity,
  NavLink,
  NavList,
  Row,
  SocialList,
} from "./site-footer.styles";

const nav = [
  { label: "Sobre", href: "/#sobre" },
  { label: "Projetos", href: "/#projetos" },
  { label: "Contato", href: "/#contato" },
];

/** Rodapé do site: links em cima e o nome ao centro. Só HTML e CSS. */
export function SiteFooter() {
  const { name } = siteConfig.author;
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
              <a
                href={link.url || undefined}
                target={link.url ? "_blank" : undefined}
                rel={link.url ? "noopener noreferrer" : undefined}
              >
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

      <BigName>{name}</BigName>
    </Footer>
  );
}
