import { describe, it, expect } from "vitest";
import {
  summitCountdown,
  COUNTDOWN_VISIBLE_AT,
  SUMMIT_START_AT,
  SUMMIT_TITLE,
} from "./summit2027";
import { getFullTitle, getPageDescription, injectSeoIntoIndexHtml } from "./seo";
import { publicContent, publicContact } from "./publicContent";
describe("2027 launch", () => {
  it("activates at midnight Türkiye time on March 8, counts days/hours/minutes and stops April 8", () => {
    expect(summitCountdown(COUNTDOWN_VISIBLE_AT - 1)).toBeNull();
    expect(summitCountdown(COUNTDOWN_VISIBLE_AT - 1, true)?.days).toBe(31);
    expect(summitCountdown(COUNTDOWN_VISIBLE_AT)).toEqual({
      days: 31,
      hours: 0,
      minutes: 0,
    });
    expect(summitCountdown(SUMMIT_START_AT - 3660000)).toEqual({
      days: 0,
      hours: 1,
      minutes: 1,
    });
    expect(summitCountdown(SUMMIT_START_AT)).toBeNull();
  });
  it("removes a withdrawn speaker and sponsor while preserving other session participants", () => {
    const original = {
      title: "AÇILIŞ KONUŞMALARI",
      speakerIds: [1076, 42],
      speakers: [
        { id: 1076, name: "Emir Münir Sarpyener", company: "Tera Yatırım" },
        { id: 42, name: "Başka Konuşmacı" },
      ],
      speakerNames: ["Emir Münir Sarpyener", "Başka Konuşmacı"],
      sponsors: [{ name: "Tera Finans" }, { name: "Diğer sponsor" }],
    };
    const result = publicContent(original);
    expect(result.speakerIds).toEqual([42]);
    expect(result.speakers.map((x) => x.name)).toEqual(["Başka Konuşmacı"]);
    expect(result.speakerNames).toEqual(["Başka Konuşmacı"]);
    expect(result.sponsors).toEqual([{ name: "Diğer sponsor" }]);
    expect(result.title).toBe(original.title);
    expect(original.speakers).toHaveLength(2);
  });
  it("removes the empty withdrawn opening slot while keeping other sessions", () => {
    const rows = [
      { time: "09:15", speakerIds: [1076], moderators: [] },
      { time: "09:20", speakerIds: [42], moderators: [] },
    ];
    expect(publicContent(rows)).toEqual([rows[1]]);
  });
  it("removes legacy mail and hotel map and withdrawn press details", () => {
    const result = publicContact({
      contactCards: [
        {
          icon: "email",
          title: "UEZ Kayıt ve İletişim",
          lines: ["uez2026@epsevent.com"],
        },
        { icon: "location", title: "Konum", lines: ["NG Sapanca Wellness"] },
        { icon: "press", title: "Basın", lines: ["basin@example.com"] },
      ],
      mapSection: { venueName: "NG Enjoy Otel" },
    });
    expect(result.contactCards).toHaveLength(1);
    expect(result.contactCards[0].lines).toEqual(["Sapanca"]);
    expect(result.mapSection).toBeNull();
    expect(publicContent("NG Enjoy Otel, Sapanca")).toBe("Sapanca");
  });
  it("serves the requested per-page descriptions", () => {
    expect(getPageDescription("/paketler/")).toBe("UEZ 2027 katılım paketleri ve kayıt bilgileri çok yakında bu sayfada.");
    expect(getPageDescription("/arsiv/2015/")).toBe("Uluslararası Ekonomi Zirvesi 2015 arşivi: konuşmacılar, program ve sponsorlar.");
    expect(getPageDescription("/uez-2026/")).toContain("Sapanca'da");
  });
  it("uses 2027 metadata and preserves archive year labels", () => {
    expect(getFullTitle("/")).toBe(SUMMIT_TITLE);
    expect(getFullTitle("/arsiv/2026/zirve/")).toBe(
      "2026 Zirve Arşivi | UEZ 2027",
    );
    const html = injectSeoIntoIndexHtml(
      '<title>Old</title><meta name="description" content="old"/><!--json-ld-event-->',
      "/",
      "https://uluslararasiekonomizirvesi.org",
    );
    expect(html).toContain("2027-04-08");
    expect(html).toContain("Sapanca");
    expect(html).not.toContain("görüşmek");
    expect(html).not.toContain("InStock");
  });
});
