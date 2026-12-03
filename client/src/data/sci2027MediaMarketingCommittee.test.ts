import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";
import { sci2027Content } from "./sci2027Content";

type MediaMarketingCommittee = {
  title: string;
  staff: { name: string; department: string };
  assistantsTitle: string;
  assistants: ReadonlyArray<{ name: string; qualification: string }>;
};

const unit = sci2027Content.conferenceOrganizationUnit as typeof sci2027Content.conferenceOrganizationUnit & {
  mediaMarketingCommittee?: MediaMarketingCommittee;
};
const page = readFileSync(resolve(process.cwd(), "client/src/pages/Sci2027OrganizationUnit.tsx"), "utf8");

describe("approved Media & Marketing Committee", () => {
  it("uses the approved staff name and corrected full department without assigning a Lead role", () => {
    expect(unit.mediaMarketingCommittee?.title).toBe("Media & Marketing Committee");
    expect(unit.mediaMarketingCommittee?.staff).toEqual({
      name: "Dr. Abdelrahman Sherif",
      department: "Department of Astronomy, Space Science and Meteorology",
    });
    expect(unit.mediaMarketingCommittee?.assistantsTitle).toBe("Student Media & Marketing Assistants");
  });

  it("lists the four students in order with exact qualifications and Yasmin's ongoing master's studies", () => {
    expect(unit.mediaMarketingCommittee?.assistants).toEqual([
      { name: "Malak Khaled", qualification: "BSc in Petroleum Geology; Pre-Master’s studies in Geophysics" },
      { name: "Ramez Hany", qualification: "BSc in Physics (Single Major); Pre-Master’s studies in Physics" },
      { name: "Shahd Mohamed", qualification: "BSc in Physics and Astronomy; Pre-Master’s studies in Physics" },
      { name: "Yasmin Mohamed", qualification: "BSc in Physics and Astronomy; MSc studies in Astronomy" },
    ]);
  });

  it("nests all assistants in one photo-free white card after existing members in the same grid", () => {
    expect(page).not.toContain('<section id="media-marketing-committee"');
    const card = page.match(/<article id="media-marketing-committee"[\s\S]*?<\/article>/)?.[0] ?? "";
    expect(card).toContain('aria-labelledby="media-marketing-committee-name"');
    expect(card).toContain('<h3 id="media-marketing-committee-name"');
    for (const field of ["title", "staff.name", "staff.department", "assistantsTitle", "assistants.map"]) {
      expect(card).toContain(`conferenceOrganizationUnit.mediaMarketingCommittee.${field}`);
    }
    expect(card).toContain("{assistant.name}");
    expect(card).toContain("{assistant.qualification}");
    const start = page.indexOf('<article id="media-marketing-committee"');
    const memberMapEnd = page.indexOf("              })}", page.indexOf("conferenceOrganizationUnit.leaders.map"));
    expect(start).toBeGreaterThan(memberMapEnd);
    const precedingCard = page.slice(memberMapEnd, start);
    expect(precedingCard).toContain('<article id="printing-logistics-member"');
    expect(precedingCard.trimEnd().endsWith("</article>")).toBe(true);
    expect(page.slice(start + card.length).trimStart().startsWith("</div>")).toBe(true);
    expect(page).toContain('className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4"');
    expect(card).toContain("bg-white shadow-sm");
    expect(card).toContain('className="border-t-4 border-[#d3a725] p-5"');
    expect(card).toContain('className="mt-4 border-t border-[#063760]/10 pt-3"');
    expect(card).toContain("<ul");
    expect(card).not.toContain("<img");
    expect(card).not.toContain("Photo to be announced");
    expect(card).not.toContain("aspect-");
    expect(card).not.toMatch(/min-h-|role="img"|<section|sm:grid-cols-2|[\u0600-\u06FF]/u);
  });

  it("preserves all eight existing members, Rania's lead role and the sponsorship assistants", () => {
    const names = ["Prof. Walid Rahouma", "Prof. Mohamed Qarny", "Mrs. Manar Mohamed", "Dr. Nahla Osama", "Assoc. Prof. Rania Ali", "Dr. Nourhan Hassan", "Prof. Azza Shoukry", "Dr. Dina Amr"];
    expect(unit.members.map(member => member.name)).toEqual(names);
    expect(unit.leaders.map(leader => leader.name)).toEqual(names);
    expect(unit.members.find(member => member.name === "Assoc. Prof. Rania Ali")?.role).toBe("Media & Marketing Lead");
    expect(unit.leaders.find(leader => leader.name === "Assoc. Prof. Rania Ali")?.role).toBe("Media & Marketing Lead");
    expect(unit.leaders.find(leader => leader.name === "Dr. Nourhan Hassan")?.assistants).toEqual([
      "Youssef Saher Sayed (4th year student)", "Ziad Ahmed (4th year student)",
    ]);
  });
});
