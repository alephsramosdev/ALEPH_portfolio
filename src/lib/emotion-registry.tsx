"use client";

import createCache from "@emotion/cache";
import { CacheProvider } from "@emotion/react";
import {
  ServerInsertedHTMLContext,
  useServerInsertedHTML,
} from "next/navigation";
import { Fragment, useContext, useState, type ReactNode } from "react";

type InsertedStyle = { name: string; isGlobal: boolean };

// Com `cacheComponents`, o prerender do Next renderiza a árvore mais de uma vez
// no mesmo request e acumula os callbacks de todos os passes, o que duplicava
// os <style>. A função do contexto é única por request, então serve de chave
// para lembrar o que já foi emitido (WeakMap: liberada junto com o request).
const emittedByRequest = new WeakMap<object, Set<string>>();

/**
 * Coleta os estilos gerados pelo Emotion durante o SSR do App Router e os
 * injeta no HTML via `useServerInsertedHTML`, evitando flash de conteúdo sem
 * estilo. No cliente, o `createCache` reaproveita as tags `data-emotion`.
 */
export function EmotionRegistry({ children }: { children: ReactNode }) {
  const [registry] = useState(() => {
    const cache = createCache({ key: "css" });
    // Impede o Emotion de emitir <style> inline junto de cada componente.
    cache.compat = true;

    const originalInsert = cache.insert;
    let inserted: InsertedStyle[] = [];

    cache.insert = (...args) => {
      const [selector, serialized] = args;
      if (cache.inserted[serialized.name] === undefined) {
        // Estilos do <Global> chegam com seletor vazio.
        inserted.push({ name: serialized.name, isGlobal: !selector });
      }
      return originalInsert(...args);
    };

    const flush = () => {
      const pending = inserted;
      inserted = [];
      return pending;
    };

    return { cache, flush };
  });

  const requestKey = useContext(ServerInsertedHTMLContext);

  useServerInsertedHTML(() => {
    const pending = registry.flush();
    if (pending.length === 0) return null;

    let emitted: Set<string> | undefined;
    if (requestKey) {
      emitted = emittedByRequest.get(requestKey);
      if (!emitted) {
        emitted = new Set();
        emittedByRequest.set(requestKey, emitted);
      }
    }

    const { cache } = registry;
    const globals: { name: string; style: string }[] = [];
    let styles = "";
    let dataEmotion = cache.key;

    for (const { name, isGlobal } of pending) {
      const style = cache.inserted[name];
      if (typeof style !== "string") continue;

      const id = `${isGlobal ? "global" : "css"}:${name}`;
      if (emitted?.has(id)) continue;
      emitted?.add(id);

      if (isGlobal) {
        globals.push({ name, style });
      } else {
        styles += style;
        dataEmotion += ` ${name}`;
      }
    }

    if (globals.length === 0 && !styles) return null;

    return (
      <Fragment>
        {globals.map(({ name, style }) => (
          <style
            key={name}
            data-emotion={`${cache.key}-global ${name}`}
            dangerouslySetInnerHTML={{ __html: style }}
          />
        ))}
        {styles && (
          <style
            data-emotion={dataEmotion}
            dangerouslySetInnerHTML={{ __html: styles }}
          />
        )}
      </Fragment>
    );
  });

  return <CacheProvider value={registry.cache}>{children}</CacheProvider>;
}
