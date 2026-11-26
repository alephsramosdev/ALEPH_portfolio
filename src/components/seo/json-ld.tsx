type JsonLdProps = {
  data: Record<string, unknown>;
};

/**
 * Renderiza JSON-LD. O `<` é escapado para impedir que um valor feche a tag
 * <script> e injete HTML (recomendação da documentação do Next).
 */
export function JsonLd({ data }: JsonLdProps) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, "\\u003c"),
      }}
    />
  );
}
