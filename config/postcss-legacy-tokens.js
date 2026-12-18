/*
 * Migração incremental do styles.css legado para os design tokens.
 * Substitui, em tempo de build, cores literais, escala tipográfica, pesos e raios
 * pelos tokens definidos em src/styles/tokens.css. Quando uma regra for migrada
 * na origem para var(--ds-*), este mapa deixa de atuar sobre ela (idempotente).
 */
const hexToToken = {
  "#090d0b": "var(--ds-bg-page)",
  "#101713": "var(--ds-surface-1)",
  "#162019": "var(--ds-surface-2)",
  "#0c140f": "var(--ds-surface-sunken)",
  "#0c120e": "var(--ds-surface-sunken)",
  "#141d17": "var(--ds-surface-3)",
  "#131c16": "var(--ds-surface-3)",
  "#111a14": "var(--ds-surface-3)",
  "#142018": "var(--ds-surface-3)",
  "#18251d": "var(--ds-surface-3)",
  "#1a261f": "var(--ds-surface-3)",
  "#153322": "var(--ds-tint-brand)",
  "#16271d": "var(--ds-tint-brand)",
  "#182b1e": "var(--ds-tint-brand)",
  "#1b3828": "var(--ds-tint-brand-strong)",
  "#1d4530": "var(--ds-tint-brand-strong)",
  "#26352c": "var(--ds-border-default)",
  "#314139": "var(--ds-border-medium)",
  "#526158": "var(--ds-border-control)",
  "#34523f": "var(--ds-border-brand)",
  "#315e43": "var(--ds-border-brand)",
  "#28553b": "var(--ds-border-brand)",
  "#3c865c": "var(--ds-border-brand-strong)",
  "#f4f7f5": "var(--ds-text)",
  "#fff": "var(--ds-text)",
  "#ffffff": "var(--ds-text)",
  "#d0dad4": "var(--ds-text-body)",
  "#d8e1db": "var(--ds-text-body)",
  "#d5ddd8": "var(--ds-text-body)",
  "#dce8e0": "var(--ds-text-body)",
  "#dff3e7": "var(--ds-text-body)",
  "#aebbb4": "var(--ds-text-muted)",
  "#b9c6bf": "var(--ds-text-muted)",
  "#68776f": "var(--ds-text-faint)",
  "#9ce8bc": "var(--ds-link)",
  "#c9f1d8": "var(--ds-link-hover)",
  "#bff4d2": "var(--ds-link-hover)",
  "#c7f5d9": "var(--ds-link-hover)",
  "#d6f7e2": "var(--ds-link-hover)",
  "#d7f6e2": "var(--ds-link-hover)",
  "#a7f3c1": "var(--ds-link-hover)",
  "#07110d": "var(--ds-on-action)",
  "#00a86b": "var(--ds-action)",
  "#39d98a": "var(--ds-accent)",
  "#73e9a9": "var(--ds-accent)",
  "#2bc779": "var(--ds-accent-2)",
  "#f6d58c": "var(--ds-warning-text)",
  "#f1d389": "var(--ds-warning-text)",
  "#ecc18e": "var(--ds-warning-text)",
  "#ddd3b7": "var(--ds-warning-text)",
  "#f5b942": "var(--ds-warning)",
  "#211e14": "var(--ds-warning-tint)",
  "#775f25": "var(--ds-warning-border)",
  "#7a6732": "var(--ds-warning-border)",
  "#66503a": "var(--ds-warning-border)",
  "#8bc6ff": "var(--ds-info)",
  "#6bb8ff": "var(--ds-info)",
  "#79aef2": "var(--ds-info)",
  "#c5dcf4": "var(--ds-info-text)",
  "#52749a": "var(--ds-info-border)",
  "#c4a0ff": "var(--ds-violet)",
};

const alphaHexToToken = {
  "#39d98a55": "color-mix(in srgb, var(--ds-accent) 33%, transparent)",
  "#39d98a33": "color-mix(in srgb, var(--ds-accent) 20%, transparent)",
  "#39d98a1a": "color-mix(in srgb, var(--ds-accent) 10%, transparent)",
  "#00a86b40": "color-mix(in srgb, var(--ds-action) 25%, transparent)",
};

const fontSizeScale = {
  "10px": "12px",
  "11px": "12px",
  "13px": "14px",
  "15px": "16px",
  "17px": "16px",
  "19px": "20px",
  "22px": "24px",
  "25px": "24px",
  "30px": "32px",
};

const radiusScale = {
  "7px": "var(--ds-radius-sm)",
  "6px": "var(--ds-radius-sm)",
  "8px": "var(--ds-radius-md)",
  "9px": "var(--ds-radius-md)",
  "10px": "var(--ds-radius-md)",
  "12px": "var(--ds-radius-lg)",
  "14px": "var(--ds-radius-lg)",
  "18px": "var(--ds-radius-lg)",
};

const heavyWeights = new Set(["700", "750", "800"]);

function mapColors(value) {
  return value
    .replace(/#[0-9a-fA-F]{3,8}\b/g, (hex) => {
      const key = hex.toLowerCase();
      return alphaHexToToken[key] ?? hexToToken[key] ?? hex;
    })
    .replace(/(?<![\w-])white(?![\w-])/g, "var(--ds-text)");
}

export default function legacyTokens() {
  return {
    postcssPlugin: "ecf-academy-legacy-tokens",
    Declaration(decl) {
      const original = decl.value;
      let next = original;
      const prop = decl.prop.toLowerCase();

      if (prop.startsWith("--ds-")) return;

      if (prop === "font-size") next = fontSizeScale[original.trim()] ?? original;
      else if (prop === "font-weight")
        next = heavyWeights.has(original.trim()) ? "600" : original;
      else if (prop === "border-radius")
        next = radiusScale[original.trim()] ?? original;
      else if (prop === "font-family" && /^Inter,/.test(original.trim()))
        next = "var(--ds-font-sans)";
      else if (prop === "font-family" && /ui-monospace, monospace/.test(original))
        next = "var(--ds-font-mono)";
      else next = mapColors(original);

      if (next !== original) decl.value = next;
    },
  };
}
legacyTokens.postcss = true;
