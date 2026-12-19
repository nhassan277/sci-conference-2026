import { existsSync, readFileSync } from "node:fs";
import { resolve } from "node:path";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { Router } from "wouter";
import sharp from "sharp";
import { describe, expect, it } from "vitest";
import Page from "../pages/Sci2027ScientificCommittee";
import { sci2027ScientificCommittee } from "./sci2027ScientificCommittee";

type Portrait = { url: string; width: number; height: number; alt: string };
const members = sci2027ScientificCommittee.members as Array<(typeof sci2027ScientificCommittee.members)[number] & { portrait?: Portrait }>;
const portraitIds = [
  "salwa-farouk-thabet",
  "maymouna-abdel-aziz-mohamed-kurd",
  "abdelhamid-wagdy-el-manawy",
  "mohamed-magdy-abdel-wahab",
  "ahmed-helmy-mahmoud-el-wahi",
  "ahmed-galal-helmy",
  "gamal-abdel-nasser-madbouly",
  "mohamed-abdel-hady-saleh",
  "fawzy-ahmed-abdel-salam",
  "areeg-saeed-mohamed-abdallah",
  "abdo-elfiky",
  "sahar-ahmed-ali-fadl-allah",
];
const html = () => renderToStaticMarkup(createElement(Router, { ssrPath: "/scientific-committee", children: createElement(Page) }));
const card = (markup: string, id: string) => markup.match(new RegExp(`<article\\b[^>]*id="scientific-member-${id}"[\\s\\S]*?<\\/article>`))?.[0] ?? "";

describe("approved Scientific Committee portraits", () => {
  it("provides portraits for all twelve approved members in existing order", () => {
    expect(members.filter(member => member.portrait).map(member => member.id)).toEqual(portraitIds);
    expect(members.filter(member => !member.portrait).map(member => member.id)).toEqual([]);
    expect(members).toHaveLength(12);
  });

  it("ships separate content-hashed lossless WebP portraits with exact dimensions and member-specific alternative text", async () => {
    for (const id of portraitIds) {
      const member = members.find(member => member.id === id)!;
      expect(member.portrait, id).toBeDefined();
      const portrait = member.portrait!;
      expect(portrait.url).toMatch(new RegExp(`^/sci-2027/portraits/scientific-${id}\\.[a-f0-9]{8}\\.webp$`));
      expect(portrait.alt).toBe(`Portrait of ${member.name}`);
      expect(portrait.width).toBe(portrait.height);
      expect(portrait.width).toBeGreaterThanOrEqual(180);
      expect(portrait.width).toBeLessThanOrEqual(768);
      const asset = resolve(process.cwd(), "client/public", portrait.url.slice(1));
      expect(existsSync(asset), id).toBe(true);
      const bytes = readFileSync(asset);
      expect(bytes.subarray(0, 4).toString()).toBe("RIFF");
      expect(bytes.subarray(8, 12).toString()).toBe("WEBP");
      const metadata = await sharp(bytes).metadata();
      expect([metadata.width, metadata.height]).toEqual([portrait.width, portrait.height]);
      expect(bytes.toString("latin1")).toContain("VP8L");
    }
    expect(members.find(member => member.id === "sahar-ahmed-ali-fadl-allah")?.portrait?.width).toBe(200);
    expect(members.find(member => member.id === "fawzy-ahmed-abdel-salam")?.portrait).toMatchObject({ width: 479, height: 479, alt: "Portrait of Prof. Fawzy Ahmed Abdel Salam" });
    expect(members.find(member => member.id === "mohamed-magdy-abdel-wahab")?.portrait).toMatchObject({ width: 768, height: 768, alt: "Portrait of Prof. Mohamed Magdy Abdel Wahab" });
    expect(new Set(members.filter(member => member.portrait).map(member => member.portrait?.url)).size).toBe(12);
  });

  it("renders only the supplied card photos with small contain-fitted viewports, dimensions, alt text and lazy loading", () => {
    const markup = html();
    for (const member of members) {
      const article = card(markup, member.id);
      expect(article).toContain(member.name);
      if (portraitIds.includes(member.id)) {
        const image = article.match(/<img\b[^>]*>/u)?.[0] ?? "";
        expect(image).toContain(`alt="Portrait of ${member.name}"`);
        expect(image).toContain(`src="${member.portrait?.url}"`);
        expect(image).toContain(`width="${member.portrait?.width}"`);
        expect(image).toContain(`height="${member.portrait?.height}"`);
        expect(image).toContain('loading="lazy"');
        expect(image).toContain("object-contain");
        expect(image).toContain("rounded-full");
        expect(image).not.toContain("object-cover");
        expect(article.match(/<img\b/gu)).toHaveLength(1);
      } else {
        expect(article).not.toMatch(/<img|portrait|Photo to be announced|aspect-\[4\/5\]/u);
      }
    }
  });

  it("uses the same chair portrait once in the featured callout and once in his Track 4 card", () => {
    const member = members.find(member => member.id === sci2027ScientificCommittee.chairMemberId)!;
    const markup = html();
    const main = markup.match(/<main\b[^>]*>[\s\S]*?<\/main>/u)?.[0] ?? "";
    expect(main.match(/<img\b/gu)).toHaveLength(13);
    const aside = main.match(/<aside\b[^>]*>[\s\S]*?<\/aside>/u)?.[0] ?? "";
    expect(aside).toContain(`src="${member.portrait?.url}"`);
    expect(aside).toContain('loading="eager"');
    expect(aside).toContain("object-contain");
    expect(aside.match(/<img\b[^>]*>/u)?.[0]).toContain("rounded-full");
    expect(aside).toContain("Scientific Committee Chair");
    expect(card(markup, member.id)).toContain(`src="${member.portrait?.url}"`);
  });
});
