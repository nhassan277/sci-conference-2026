import { existsSync, readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";
import { sci2027Content } from "./sci2027Content";

type OnlineLecturesPostersMember = {
  name: string;
  academicTitle: string;
  role: string;
  department: string;
  collaboration: string;
  photo: string;
  photoWidth: number;
  photoHeight: number;
};
const unit = sci2027Content.conferenceOrganizationUnit as typeof sci2027Content.conferenceOrganizationUnit & {
  onlineLecturesPostersMember?: OnlineLecturesPostersMember;
};
const page = readFileSync(resolve(process.cwd(), "client/src/pages/Sci2027OrganizationUnit.tsx"), "utf8");

describe("approved online lectures and e-posters member", () => {
  it("uses Haitham's approved name, academic title, committee and collaboration without assigning a doctorate or lead role", () => {
    expect(unit.onlineLecturesPostersMember).toEqual({
      name: "Haitham Nasr",
      academicTitle: "Assistant Lecturer",
      role: "Online Lectures & E-Posters Committee",
      department: "Geology",
      collaboration: "Working with Prof. Dr. Soliman Mehawed",
      photo: expect.stringMatching(/^\/sci-2027\/portraits\/haitham-nasr\.[a-f0-9]{8}\.webp$/u),
      photoWidth: 1177,
      photoHeight: 1337,
    });
    expect(unit.members).toHaveLength(8);
    expect(unit.leaders).toHaveLength(8);
    expect(unit.onlineParticipationMember.name).toBe("Prof. Dr. Soliman Mehawed");
    expect(unit.onlineParticipationMember.role).toBe("Online Participation & Technical Setup Lead");
    expect(unit.members.find(member => member.name === "Dr. Dina Amr")?.role).toBe("Logistics & Workshops Lead");
    expect(unit.mediaMarketingCommittee.staff.name).toBe("Dr. Abdelrahman Sherif");
    expect(unit.mediaMarketingCommittee.assistants).toHaveLength(4);
  });

  it("renders one matching accessible portrait card immediately after Soliman and before the photo-free media card", () => {
    const card = page.match(/<article id="online-lectures-posters-member"[\s\S]*?<\/article>/u)?.[0] ?? "";
    expect(card).toContain('aria-labelledby="online-lectures-posters-member-name"');
    expect(card).toContain('id="online-lectures-posters-member-name"');
    for (const field of ["name", "academicTitle", "role", "department", "collaboration", "photo", "photoWidth", "photoHeight"]) {
      expect(card).toContain(`conferenceOrganizationUnit.onlineLecturesPostersMember.${field}`);
    }
    expect(card).toContain('alt={`Portrait of ${conferenceOrganizationUnit.onlineLecturesPostersMember.name}`}');
    expect(card).toContain('loading="lazy"');
    expect(card).toContain("aspect-[4/5]");
    expect(card).toContain("object-cover object-top");
    expect(card).toContain("bg-white shadow-sm");
    expect(card).toContain('className="border-t-4 border-[#d3a725] p-5"');
    const start = page.indexOf('<article id="online-lectures-posters-member"');
    const soliman = page.match(/<article id="online-participation-member"[\s\S]*?<\/article>/u)?.[0] ?? "";
    const solimanStart = page.indexOf('<article id="online-participation-member"');
    expect(start).toBeGreaterThan(solimanStart);
    expect(page.slice(solimanStart + soliman.length, start).trim()).toBe("");
    expect(page.slice(start + card.length).trimStart().startsWith('<article id="media-marketing-committee"')).toBe(true);
    expect(page.match(/<article id="online-lectures-posters-member"/gu)).toHaveLength(1);
    expect(card).not.toMatch(/Photo to be announced|[\u0600-\u06FF]|<a(?:\s|>)/u);
  });

  it("ships the complete portrait as a versioned local WebP", () => {
    const photo = unit.onlineLecturesPostersMember?.photo ?? "";
    expect(photo).toMatch(/^\/sci-2027\/portraits\/haitham-nasr\.[a-f0-9]{8}\.webp$/u);
    const asset = resolve(process.cwd(), "client/public", photo.replace(/^\//u, ""));
    expect(existsSync(asset)).toBe(true);
    const bytes = readFileSync(asset);
    expect(bytes.subarray(0, 4).toString()).toBe("RIFF");
    expect(bytes.subarray(8, 12).toString()).toBe("WEBP");
  });
});
