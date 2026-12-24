import { existsSync, readFileSync } from "node:fs";
import { resolve } from "node:path";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { Router } from "wouter";
import { describe, expect, it } from "vitest";

const path = (file: string) => resolve(process.cwd(), file);
const source = (file: string) => existsSync(path(file)) ? readFileSync(path(file), "utf8") : "";
const rosterPath = "client/src/data/sci2027ScientificCommittee.ts";
const pagePath = "client/src/pages/Sci2027ScientificCommittee.tsx";
const getCommittee = async () => existsSync(path(rosterPath))
  ? (await import("./sci2027ScientificCommittee")).sci2027ScientificCommittee
  : undefined;

const approved = [
  [1, "Prof. Salwa Farouk Thabet", "Zoology", "Professor of Molecular Biology"],
  [1, "Prof. Maymouna Abdel Aziz Mohamed Kurd", "Botany", "Professor of Plant Physiology"],
  [2, "Prof. Abdelhamid Wagdy El-Manawy", "Geology", "Professor of Economic Geology and Mineralogy"],
  [2, "Prof. Wafaa Amer", "Botany", "Professor of Flora and Taxonomy"],
  [3, "Prof. Ahmed Galal Helmy", "Chemistry", "Professor of Electrochemistry"],
  [3, "Prof. Sayed Riyad", "Chemistry", "Professor of Organic Chemistry"],
  [3, "Prof. Azza Shoukry", "Chemistry", "Professor of Inorganic Chemistry"],
  [4, "Prof. Gamal Abdel Nasser Madbouly", "Physics", "Professor of Solid-State Physics"],
  [4, "Prof. Mohamed Abdel Hady Saleh", "Physics", "Professor of Theoretical Nuclear Physics"],
  [4, "Prof. Fawzy Ahmed Abdel Salam", "Astronomy, Space Science and Meteorology", "Professor of Space Dynamics"],
  [4, "Prof. Osama Shalabiea", "Astronomy, Space Science and Meteorology", "Professor of Astrophysics and Space Science"],
  [5, "Prof. Areeg Saeed Mohamed Abdallah", "Mathematics", "Professor of Artificial Intelligence"],
  [5, "Prof. Abdo Elfiky", "Biophysics", "Professor of Molecular Biophysics and Structural Bioinformatics"],
  [6, "Prof. Sahar Ahmed Ali Fadl Allah", "Chemistry", "Professor of Physical Chemistry"],
];

async function renderPage() {
  expect(existsSync(path(pagePath)), "approved Scientific Committee page exists").toBe(true);
  const Page = (await import("../pages/Sci2027ScientificCommittee")).default;
  return renderToStaticMarkup(createElement(Router, { ssrPath: "/scientific-committee", children: createElement(Page) }));
}

describe("SCI 2027 approved Scientific Committee", () => {
  it("announces the exact fourteen-member roster with confirmed departments and source-order track groups", async () => {
    const committee = await getCommittee();
    expect(committee).toBeDefined();
    expect(committee?.title).toBe("Scientific Committee");
    expect(committee?.members.map(member => [member.track, member.name, member.department, member.expertise])).toEqual(approved);
    expect([1, 2, 3, 4, 5, 6].map(track => committee?.members.filter(member => member.track === track).length)).toEqual([2, 2, 3, 4, 2, 1]);
    expect(new Set(committee?.members.map(member => member.id)).size).toBe(14);
    expect(committee?.members.at(-1)?.additionalRole).toBe("Intellectual Property Office Member");
    expect(JSON.stringify(committee)).not.toMatch(/[\u0600-\u06FF]|To be announced|Keynote|Invited Speaker/u);
  });

  it("appoints Gamal as the single chair without removing or duplicating his Track 4 membership", async () => {
    const committee = await getCommittee();
    expect(committee?.chairRole).toBe("Scientific Committee Chair");
    const chairs = committee?.members.filter(member => member.id === committee.chairMemberId);
    expect(chairs).toHaveLength(1);
    expect(chairs?.[0]).toMatchObject({ name: "Prof. Gamal Abdel Nasser Madbouly", track: 4, department: "Physics", expertise: "Professor of Solid-State Physics" });
  });

  it("renders fourteen accessible member articles with unchanged track headings and only supplied portraits", async () => {
    const html = await renderPage();
    expect(html.match(/<article\b[^>]*id="scientific-member-/gu)).toHaveLength(14);
    expect(html.match(/<section\b[^>]*id="scientific-track-/gu)).toHaveLength(6);
    const h3Names = [...html.matchAll(/<h3\b[^>]*>(.*?)<\/h3>/gu)].map(match => match[1]);
    expect(h3Names).toEqual(approved.map(row => row[1]));
    for (const [_, name, department, expertise] of approved) {
      expect(html).toContain(name);
      expect(html).toContain(department);
      if (expertise) expect(html).toContain(expertise);
    }
    expect(html).toContain("Life Sciences and Biodiversity");
    expect(html).toContain("Innovation, Entrepreneurship and Science for Society");
    const main = html.match(/<main\b[^>]*>[\s\S]*?<\/main>/u)?.[0] ?? "";
    expect(main.match(/<img\b/gu)).toHaveLength(15);
    expect(main).not.toMatch(/Photo to be announced|[\u0600-\u06FF]/u);
    expect(main).toContain("Intellectual Property Office Member");
  });

  it("features the chair and links directly to his marked Track 4 card", async () => {
    const committee = await getCommittee();
    const html = await renderPage();
    expect(html).toContain(`href="#scientific-member-${committee?.chairMemberId}"`);
    const card = html.match(new RegExp(`<article\\b[^>]*id="scientific-member-${committee?.chairMemberId}"[\\s\\S]*?<\\/article>`))?.[0] ?? "";
    expect(card).toContain("Scientific Committee Chair");
    expect(card).toContain("Professor of Solid-State Physics");
    expect(html.match(/Scientific Committee Chair/gu)).toHaveLength(2);
  });

  it("restores the public route and shared navigation while preserving the organizing route", async () => {
    const app = source("client/src/App.tsx");
    expect(app).toContain('import Sci2027ScientificCommittee from "./pages/Sci2027ScientificCommittee"');
    expect(app).toContain('path={"/scientific-committee"} component={Sci2027ScientificCommittee}');
    expect(app).toContain('path={"/conference-organization-unit"} component={Sci2027OrganizationUnit}');
    expect(app).toContain('<Route component={NotFound} />');
    const Header = (await import("../components/Sci2027Header")).default;
    const header = renderToStaticMarkup(createElement(Router, { ssrPath: "/", children: createElement(Header) }));
    expect(header).toContain('href="/scientific-committee"');
    expect(header).toContain("Scientific Committee");
    expect(header).toContain('href="/conference-organization-unit"');
    expect(header).toContain('href="/programme"');
    expect(header.indexOf('href="/conference-organization-unit"')).toBeLessThan(header.indexOf('href="/programme"'));
    const manifest = JSON.parse(source("client/public/manus-routes.json") || '{"routes":[]}');
    expect(manifest.routes).toContainEqual({ path: "/scientific-committee", title: "Scientific Committee" });
    expect(manifest.routes).toContainEqual({ path: "/conference-organization-unit" });
    expect(existsSync(path(pagePath))).toBe(true);
    expect(existsSync(path(rosterPath))).toBe(true);
  });

  it("restores the scientific homepage card and link without altering the organizing committee card", async () => {
    const Home = (await import("../pages/Sci2027Home")).default;
    const home = renderToStaticMarkup(createElement(Router, { ssrPath: "/", children: createElement(Home) }));
    const committeeSection = home.match(/<section\b[^>]*id="conference-committees"[\s\S]*?<\/section>/u)?.[0] ?? "";
    expect(committeeSection).toContain("Scientific Committee");
    expect(committeeSection).toContain('href="/scientific-committee"');
    expect(committeeSection).toContain("Meet the Scientific Committee");
    expect(committeeSection.match(/<article\b/gu)).toHaveLength(2);
    expect(committeeSection).not.toContain("To be announced.");
    expect(committeeSection).toContain('href="/conference-organization-unit"');
    expect(committeeSection).toContain("Meet the leaders and members");
  });

  it("removes both retired members and renders the four organizer-confirmed academic specialties", async () => {
    const committee = await getCommittee();
    const html = await renderPage();
    expect(JSON.stringify(committee)).not.toMatch(/mohamed-magdy-abdel-wahab|ahmed-helmy-mahmoud-el-wahi|Prof\. Mohamed Magdy Abdel Wahab|Prof\. Ahmed Helmy Mahmoud El Wahi/u);
    expect(html).not.toMatch(/mohamed-magdy-abdel-wahab|ahmed-helmy-mahmoud-el-wahi|Professor of Numerical Weather Prediction and Climate Change|Prof\. Osama Shalabia\b/u);
    for (const id of ["wafaa-amer", "sayed-riyad", "azza-shoukry", "osama-shalabia"]) {
      const member = committee?.members.find(member => member.id === id);
      expect(member, id).toBeDefined();
      expect(member?.expertise).toBe(approved.find(row => row[1] === member?.name)?.[3]);
      expect(member?.portrait).toBeDefined();
      const card = html.match(new RegExp(`<article\\b[^>]*id="scientific-member-${id}"[\\s\\S]*?<\\/article>`))?.[0] ?? "";
      expect(card.match(/<p\b[^>]*>Professor of [^<]*<\/p>/gu)).toHaveLength(1);
      expect(card).toContain(member?.expertise);
      expect(card).not.toMatch(/<p[^>]*><\/p>|Photo to be announced|aspect-\[4\/5\]/u);
    }
  });
});
