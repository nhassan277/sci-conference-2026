import { existsSync, readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";
import { sci2027Content } from "./sci2027Content";

type PrintingLogisticsMember = {
  name: string;
  role: string;
  department: string;
  photo: string;
  photoWidth: number;
  photoHeight: number;
};
const unit = sci2027Content.conferenceOrganizationUnit as typeof sci2027Content.conferenceOrganizationUnit & {
  printingLogisticsMember?: PrintingLogisticsMember;
};
const page = readFileSync(resolve(process.cwd(), "client/src/pages/Sci2027OrganizationUnit.tsx"), "utf8");

describe("approved printing and logistics member", () => {
  it("uses the exact approved name, role and full department without changing existing Unit roles", () => {
    expect(unit.printingLogisticsMember).toEqual({
      name: "Dr. Mahmoud Negm Eldin",
      role: "Printing Committee Lead & Logistics Support",
      department: "Department of Astronomy, Space Science and Meteorology",
      photo: expect.stringMatching(/^\/sci-2027\/portraits\/mahmoud-negm-eldin\.[a-f0-9]{8}\.webp$/u),
      photoWidth: 1024,
      photoHeight: 1536,
    });
    expect(unit.members).toHaveLength(8);
    expect(unit.leaders).toHaveLength(8);
    expect(unit.members.find(member => member.name === "Dr. Dina Amr")?.role).toBe("Logistics Lead");
    expect(unit.leaders.find(leader => leader.name === "Assoc. Prof. Rania Ali")?.role).toBe("Media & Marketing Lead");
    expect(unit.mediaMarketingCommittee.staff.name).toBe("Dr. Abdelrahman Sherif");
    expect(unit.mediaMarketingCommittee.assistants).toHaveLength(4);
  });

  it("renders one member-style photo card after Dina and before the unchanged photo-free media card", () => {
    const card = page.match(/<article id="printing-logistics-member"[\s\S]*?<\/article>/u)?.[0] ?? "";
    expect(card).toContain('aria-labelledby="printing-logistics-member-name"');
    for (const field of ["name", "role", "department", "photo", "photoWidth", "photoHeight"]) {
      expect(card).toContain(`conferenceOrganizationUnit.printingLogisticsMember.${field}`);
    }
    expect(card).toContain('id="printing-logistics-member-name"');
    expect(card).toContain('alt={`Portrait of ${conferenceOrganizationUnit.printingLogisticsMember.name}`}');
    expect(card).toContain('loading="lazy"');
    expect(card).toContain("aspect-[4/5]");
    expect(card).toContain("object-cover object-top");
    expect(card).toContain("bg-white shadow-sm");
    expect(card).toContain('className="border-t-4 border-[#d3a725] p-5"');
    const start = page.indexOf('<article id="printing-logistics-member"');
    const mapEnd = page.indexOf("              })}", page.indexOf("conferenceOrganizationUnit.leaders.map"));
    expect(start).toBeGreaterThan(mapEnd);
    expect(page.slice(mapEnd, start).trim()).toBe("})}");
    expect(page.slice(start + card.length).trimStart().startsWith('<article id="online-participation-member"')).toBe(true);
    expect(page.match(/<article id="printing-logistics-member"/gu)).toHaveLength(1);
    expect(card).not.toMatch(/Photo to be announced|[\u0600-\u06FF]/u);
  });

  it("ships the portrait as a versioned local WebP asset", () => {
    const photo = unit.printingLogisticsMember?.photo ?? "";
    expect(photo).toMatch(/^\/sci-2027\/portraits\//u);
    const asset = resolve(process.cwd(), "client/public", photo.replace(/^\//u, ""));
    expect(existsSync(asset)).toBe(true);
    const bytes = readFileSync(asset);
    expect(bytes.subarray(0, 4).toString()).toBe("RIFF");
    expect(bytes.subarray(8, 12).toString()).toBe("WEBP");
  });
});
