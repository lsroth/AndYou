import { createReader } from "@keystatic/core/reader";
import Markdoc, { type Node } from "@markdoc/markdoc";
import keystaticConfig from "../../keystatic.config";

// Liest die von Redakteuren gepflegten Inhalte (content/) beim Build.
// process.cwd() ist der Seitenordner (sites/immo-and-you), npm-Skripte laufen dort.
export const reader = createReader(process.cwd(), keystaticConfig);

export async function getSettings() {
  const settings = await reader.singletons.einstellungen.readOrThrow();
  return { ...settings, emergencyTel: `tel:${settings.emergencyPhone.replace(/[^\d+]/g, "")}` };
}

export async function getServices() {
  const entries = await reader.collections.leistungen.all();
  return entries
    .map(({ slug, entry }) => ({ slug, ...entry }))
    .sort((a, b) => (a.order ?? 0) - (b.order ?? 0));
}

/** Rich-Text aus Keystatic (Markdoc) in HTML umwandeln. */
export function renderMarkdoc(node: Node): string {
  return Markdoc.renderers.html(Markdoc.transform(node));
}
