import fs from "node:fs";

// enfants de chaque clé de navigation, calculés une seule fois par collection
const enfantsCache = new WeakMap();

function normaliseUrl(url) {
  return url.split("#")[0].replace(/\/(index\.html)?$/, "");
}

// ordre d'apparition des liens dans le source de la page parente : url → rang.
// Seuls comptent les liens des blocs {% aller %} ; s'il n'y en a pas, tous les liens.
function ordreDesLiens(page) {
  const rangs = new Map();
  if (!page) return rangs;
  let source;
  try {
    source = fs.readFileSync(page.inputPath, "utf-8");
  } catch (err) {
    return rangs;
  }
  const blocs = Array.from(
    source.matchAll(/\{%-?\s*aller\b[^%]*-?%\}([\s\S]*?)\{%-?\s*endaller\s*-?%\}/g),
    (m) => m[1]
  );
  if (blocs.length > 0) source = blocs.join("\n");
  const base = new URL(page.url, "http://localhost/");
  const liens = source.matchAll(/\]\(\s*<?([^)\s>]+)|href\s*=\s*["']([^"']+)["']/g);
  for (const m of liens) {
    const href = m[1] || m[2];
    if (/^[a-z]+:/i.test(href) || href.startsWith("#")) continue;
    let url;
    try {
      url = normaliseUrl(decodeURI(new URL(href, base).pathname));
    } catch (err) {
      continue;
    }
    if (!rangs.has(url)) rangs.set(url, rangs.size);
  }
  return rangs;
}

function enfantsParClé(pages) {
  if (enfantsCache.has(pages)) return enfantsCache.get(pages);
  const enfants = new Map();
  const parUrl = new Map(pages.map((page) => [page.url, page]));
  for (const page of pages) {
    const nav = page.data && page.data.eleventyNavigation;
    if (!nav || !nav.key || !nav.parent || nav.parent === nav.key) continue;
    if (!enfants.has(nav.parent)) enfants.set(nav.parent, []);
    enfants.get(nav.parent).push({
      key: nav.key,
      title: nav.title || nav.key,
      url: nav.url || page.data.page.url,
      partie: nav.partie,
      order: nav.order,
    });
  }
  // tri : ordre d'apparition des liens dans la page parente,
  // puis (pages non citées, mises à la fin) order, partie et titre
  for (const [parent, liste] of enfants) {
    const rangs = ordreDesLiens(parUrl.get(parent));
    const rang = (e) => rangs.get(normaliseUrl(e.url)) ?? Infinity;
    liste.sort((a, b) =>
      (rang(a) - rang(b) || 0)
      || (a.order || 0) - (b.order || 0)
      || String(a.partie ?? "\uffff").localeCompare(String(b.partie ?? "\uffff"), "fr", { numeric: true })
      || String(a.title).localeCompare(String(b.title), "fr")
    );
  }
  enfantsCache.set(pages, enfants);
  return enfants;
}

export default function (eleventyConfig) {

  // pages filles (dans la navigation) de la clé donnée
  eleventyConfig.addFilter("navEnfants", function (pages, key) {
    if (!key) return [];
    return enfantsParClé(pages).get(key) || [];
  });

  eleventyConfig.addFilter("siteUrl", function (url, base="/") {
    try {
      if (Array.isArray(url)) {
          r = []
          for (x of url) {
              r.push(decodeURI(new URL(x, new URL(base, "http://localhost/").href).toString()).substring(16));
          }
          
          return r
      } else {
        return decodeURI(new URL(url, new URL(base, "http://localhost/").href).toString()).substring(16);
      }      
    } catch (err) {
      console.error(err);
      return url;
    }
  });

};

