/** Public publication policy. Original CMS records are retained for administrators. */
const withdrawn = /\btera\b|sarpyener/i;
const oldRegistration = /uez2026@epsevent\.com|\/kayit-ol\b/i;
const hotel =
  /\bNG\s+(?:Sapanca(?:\s+Wellness(?:\s*&\s*Convention)?)?|Enjoy|Hotels?)\b(?:\s+(?:Otel(?:i)?|Hotel))?/gi;
export function isWithdrawn(value: unknown): boolean {
  return typeof value === "string" && withdrawn.test(value);
}
function cleanText(value: string): string {
  return value
    .split(/(<br\s*\/?>(?:\s*)|<\/p>|<\/li>|\n)/i)
    .filter((line) => !withdrawn.test(line) && !oldRegistration.test(line))
    .join("")
    .replace(hotel, "Sapanca")
    .replace(/Sapanca\s*[,/]\s*Sapanca/gi, "Sapanca");
}
/** Handles both the nested program speaker objects and free-text legacy notes. */
export function publicContent<T>(value: T): T {
  function visit(input: unknown): unknown {
    if (typeof input === "string") return cleanText(input);
    if (Array.isArray(input))
      return input
        .filter((item) => {
          if (typeof item === "string")
            return !withdrawn.test(item) && !oldRegistration.test(item);
          if (!item || typeof item !== "object") return true;
          const row = item as Record<string, unknown>;
          // Do not leave an empty opening slot after its sole speaker is withdrawn.
          if (
            row.time &&
            Array.isArray(row.speakerIds) &&
            (row.speakerIds.length > 0 || row.id === 406) &&
            row.speakerIds.every((id) => id === 1076) &&
            (!Array.isArray(row.moderators) || row.moderators.length === 0)
          )
            return false;
          // Match identities, never whole biographies: other speakers remain intact.
          return (
            ![row.name, row.name_en, row.slug, row.company, row.companyEn].some(
              isWithdrawn,
            ) &&
            !(
              typeof row.name === "string" &&
              /\bNG\s+(?:Hotels?|Sapanca|Enjoy)\b/i.test(row.name)
            )
          );
        })
        .map(visit);
    if (input && typeof input === "object") {
      const record = input as Record<string, unknown>;
      const result = Object.fromEntries(
        Object.entries(record).map(([key, val]) => [
          key,
          key === "location" && typeof val === "string" && val.trim()
            ? "Sapanca"
            : visit(val),
        ]),
      );
      // Remove references too, including legacy program records with IDs only.
      for (const key of ["speakerIds", "moderatorIds"]) {
        if (Array.isArray(result[key]))
          result[key] = result[key].filter((id) => id !== 1076);
      }
      if (result.speakerId === 1076) delete result.speakerId;
      return result;
    }
    return input;
  }
  return visit(value) as T;
}
export function publicContact<T>(value: T): T {
  const result = publicContent(value) as T & {
    contactCards?: Array<{
      icon: string;
      title: string;
      lines: string[];
      [key: string]: unknown;
    }>;
    mapSection?: unknown;
  };
  if (result.contactCards)
    result.contactCards = result.contactCards
      .filter(
        (card) =>
          !/kayıt|kayit|registration|basın|basin|press/i.test(card.title) &&
          card.icon !== "press" &&
          card.lines.some((line) => line.trim()),
      )
      .map((card) =>
        card.icon === "location"
          ? { ...card, lines: ["Sapanca"], lines_en: ["Sapanca"] }
          : card,
      );
  // No hotel coordinates, images or names while the 2027 venue is unconfirmed.
  result.mapSection = null;
  const info = (result as Record<string, any>).infoSection;
  if (info?.description)
    info.description = info.description.replace(/UEZ 2026/g, "UEZ 2027");
  const form = (result as Record<string, any>).formSection;
  if (form?.subjects)
    form.subjects = form.subjects.filter(
      (subject: { value: string }) => subject.value !== "kayit",
    );
  return result;
}
