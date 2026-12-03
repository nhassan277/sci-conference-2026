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

  it("renders an independent text-only section after existing members with responsive student cards", () => {
    expect(page).toContain('id="media-marketing-committee"');
    expect(page).toContain('aria-labelledby="media-marketing-committee-title"');
    expect(page).toContain('id="media-marketing-committee-title"');
    for (const field of ["title", "staff.name", "staff.department", "assistantsTitle", "assistants.map"]) {
      expect(page).toContain(`conferenceOrganizationUnit.mediaMarketingCommittee.${field}`);
    }
    expect(page).toContain("{assistant.name}");
    expect(page).toContain("{assistant.qualification}");
    const start = page.indexOf('<section id="media-marketing-committee"');
    expect(start).toBeGreaterThan(page.indexOf("conferenceOrganizationUnit.leaders.map"));
    expect(start).toBeLessThan(page.indexOf("</main>"));
    const section = page.slice(start, page.indexOf("</main>"));
    expect(section).toContain("sm:grid-cols-2");
    expect(section).not.toContain("<img");
    expect(section).not.toContain("Photo to be announced");
    expect(section).not.toMatch(/[\u0600-\u06FF]/u);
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
