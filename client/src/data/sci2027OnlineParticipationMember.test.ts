import { existsSync, readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";
import { sci2027Content } from "./sci2027Content";

type OnlineParticipationMember = {
  name: string;
  role: string;
  department: string;
  photo: string;
  photoWidth: number;
  photoHeight: number;
};
const unit = sci2027Content.conferenceOrganizationUnit as typeof sci2027Content.conferenceOrganizationUnit & {
  onlineParticipationMember?: OnlineParticipationMember;
};
const page = readFileSync(resolve(process.cwd(), "client/src/pages/Sci2027OrganizationUnit.tsx"), "utf8");

describe("approved online participation member", () => {
  it("uses the exact approved shortened name, role and department independently of existing members", () => {
    expect(unit.onlineParticipationMember).toEqual({
      name: "Prof. Dr. Soliman Mehawed",
      role: "Online Participation & Technical Setup Lead",
      department: "Chemistry",
      photo: expect.stringMatching(/^\/sci-2027\/portraits\/soliman-mehawed\.[a-f0-9]{8}\.webp$/u),
      photoWidth: 1254,
      photoHeight: 848,
    });
    expect(unit.members).toHaveLength(8);
    expect(unit.leaders).toHaveLength(8);
    expect(unit.printingLogisticsMember.name).toBe("Dr. Mahmoud Negm Eldin");
    expect(unit.members.find(member => member.name === "Dr. Dina Amr")?.role).toBe("Logistics & Workshops Lead");
    expect(unit.leaders.find(leader => leader.name === "Assoc. Prof. Rania Ali")?.role).toBe("Media & Marketing Lead");
    expect(unit.mediaMarketingCommittee.staff.name).toBe("Dr. Abdelrahman Sherif");
    expect(unit.mediaMarketingCommittee.assistants).toHaveLength(4);
  });

  it("renders one matching accessible portrait card immediately between Mahmoud and Abdelrahman", () => {
    const card = page.match(/<article id="online-participation-member"[\s\S]*?<\/article>/u)?.[0] ?? "";
    expect(card).toContain('aria-labelledby="online-participation-member-name"');
    expect(card).toContain('id="online-participation-member-name"');
    for (const field of ["name", "role", "department", "photo", "photoWidth", "photoHeight"]) {
      expect(card).toContain(`conferenceOrganizationUnit.onlineParticipationMember.${field}`);
    }
    expect(card).toContain('alt={`Portrait of ${conferenceOrganizationUnit.onlineParticipationMember.name}`}');
    expect(card).toContain('loading="lazy"');
    expect(card).toContain("aspect-[4/5]");
    expect(card).toContain("object-cover object-top");
    expect(card).toContain("bg-white shadow-sm");
    expect(card).toContain('className="border-t-4 border-[#d3a725] p-5"');
    const start = page.indexOf('<article id="online-participation-member"');
    const printing = page.match(/<article id="printing-logistics-member"[\s\S]*?<\/article>/u)?.[0] ?? "";
    const printingStart = page.indexOf('<article id="printing-logistics-member"');
    expect(start).toBeGreaterThan(printingStart);
    expect(page.slice(printingStart + printing.length, start).trim()).toBe("");
    expect(page.slice(start + card.length).trimStart().startsWith('<article id="online-lectures-posters-member"')).toBe(true);
    expect(page.match(/<article id="online-participation-member"/gu)).toHaveLength(1);
    expect(card).not.toMatch(/Photo to be announced|[\u0600-\u06FF]/u);
    expect(card).not.toMatch(/<a(?:\s|>)/u);
  });

  it("ships the original landscape portrait as a versioned local WebP", () => {
    const photo = unit.onlineParticipationMember?.photo ?? "";
    expect(photo).toMatch(/^\/sci-2027\/portraits\/soliman-mehawed\.[a-f0-9]{8}\.webp$/u);
    const asset = resolve(process.cwd(), "client/public", photo.replace(/^\//u, ""));
    expect(existsSync(asset)).toBe(true);
    const bytes = readFileSync(asset);
    expect(bytes.subarray(0, 4).toString()).toBe("RIFF");
    expect(bytes.subarray(8, 12).toString()).toBe("WEBP");
  });
});
