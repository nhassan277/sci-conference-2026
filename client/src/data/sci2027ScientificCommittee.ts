export type ScientificCommitteeMember = {
  id: string;
  track: number;
  name: string;
  department: string;
  expertise?: string;
  additionalRole?: string;
  portrait?: { url: string; width: number; height: number; alt: string };
};

export type ScientificCommittee = {
  title: string;
  chairRole: string;
  chairMemberId: string;
  members: ScientificCommitteeMember[];
};

export const sci2027ScientificCommittee: ScientificCommittee = {
  title: "Scientific Committee",
  chairRole: "Scientific Committee Chair",
  chairMemberId: "gamal-abdel-nasser-madbouly",
  members: [
    {
      id: "salwa-farouk-thabet",
      track: 1,
      name: "Prof. Salwa Farouk Thabet",
      department: "Zoology",
      expertise: "Professor of Molecular Biology",
      portrait: { url: "/sci-2027/portraits/scientific-salwa-farouk-thabet.945d1a92.webp", width: 430, height: 430, alt: "Portrait of Prof. Salwa Farouk Thabet" },
    },
    {
      id: "maymouna-abdel-aziz-mohamed-kurd",
      track: 1,
      name: "Prof. Maymouna Abdel Aziz Mohamed Kurd",
      department: "Botany",
      expertise: "Professor of Plant Physiology",
      portrait: { url: "/sci-2027/portraits/scientific-maymouna-abdel-aziz-mohamed-kurd.e3d4805f.webp", width: 430, height: 430, alt: "Portrait of Prof. Maymouna Abdel Aziz Mohamed Kurd" },
    },
    {
      id: "abdelhamid-wagdy-el-manawy",
      track: 2,
      name: "Prof. Abdelhamid Wagdy El-Manawy",
      department: "Geology",
      expertise: "Professor of Economic Geology and Mineralogy",
      portrait: { url: "/sci-2027/portraits/scientific-abdelhamid-wagdy-el-manawy.51c2a1f3.webp", width: 430, height: 430, alt: "Portrait of Prof. Abdelhamid Wagdy El-Manawy" },
    },
    {
      id: "wafaa-amer",
      track: 2,
      name: "Prof. Wafaa Amer",
      department: "Botany",
      expertise: "Professor of Flora and Taxonomy",
      portrait: { url: "/sci-2027/portraits/scientific-wafaa-amer.059b2364.webp", width: 447, height: 447, alt: "Portrait of Prof. Wafaa Amer" },
    },
    {
      id: "ahmed-galal-helmy",
      track: 3,
      name: "Prof. Ahmed Galal Helmy",
      department: "Chemistry",
      expertise: "Professor of Electrochemistry",
      portrait: { url: "/sci-2027/portraits/scientific-ahmed-galal-helmy.ecc44128.webp", width: 227, height: 227, alt: "Portrait of Prof. Ahmed Galal Helmy" },
    },
    {
      id: "sayed-riyad",
      track: 3,
      name: "Prof. Sayed Riyad",
      department: "Chemistry",
      expertise: "Professor of Organic Chemistry",
      portrait: { url: "/sci-2027/portraits/scientific-sayed-riyad.8b521ad5.webp", width: 447, height: 447, alt: "Portrait of Prof. Sayed Riyad" },
    },
    {
      id: "azza-shoukry",
      track: 3,
      name: "Prof. Azza Shoukry",
      department: "Chemistry",
      expertise: "Professor of Inorganic Chemistry",
      portrait: { url: "https://files.manuscdn.com/user_upload_by_module/session_file/118031311/IsOEBmatIRWgXvnu.png", width: 600, height: 800, alt: "Portrait of Prof. Azza Shoukry" },
    },
    {
      id: "gamal-abdel-nasser-madbouly",
      track: 4,
      name: "Prof. Gamal Abdel Nasser Madbouly",
      department: "Physics",
      expertise: "Professor of Solid-State Physics",
      portrait: { url: "/sci-2027/portraits/scientific-gamal-abdel-nasser-madbouly.996be1e4.webp", width: 420, height: 420, alt: "Portrait of Prof. Gamal Abdel Nasser Madbouly" },
    },
    {
      id: "mohamed-abdel-hady-saleh",
      track: 4,
      name: "Prof. Mohamed Abdel Hady Saleh",
      department: "Physics",
      expertise: "Professor of Theoretical Nuclear Physics",
      portrait: { url: "/sci-2027/portraits/scientific-mohamed-abdel-hady-saleh.cc998176.webp", width: 430, height: 430, alt: "Portrait of Prof. Mohamed Abdel Hady Saleh" },
    },
    {
      id: "fawzy-ahmed-abdel-salam",
      track: 4,
      name: "Prof. Fawzy Ahmed Abdel Salam",
      department: "Astronomy, Space Science and Meteorology",
      expertise: "Professor of Space Dynamics",
      portrait: { url: "/sci-2027/portraits/scientific-fawzy-ahmed-abdel-salam.9d425ff6.webp", width: 479, height: 479, alt: "Portrait of Prof. Fawzy Ahmed Abdel Salam" },
    },
    {
      id: "osama-shalabia",
      track: 4,
      name: "Prof. Osama Shalabiea",
      department: "Astronomy, Space Science and Meteorology",
      expertise: "Professor of Astrophysics and Space Science",
      portrait: { url: "/sci-2027/portraits/scientific-osama-shalabia.da857ffb.webp", width: 200, height: 200, alt: "Portrait of Prof. Osama Shalabiea" },
    },
    {
      id: "areeg-saeed-mohamed-abdallah",
      track: 5,
      name: "Prof. Areeg Saeed Mohamed Abdallah",
      department: "Mathematics",
      expertise: "Professor of Artificial Intelligence",
      portrait: { url: "/sci-2027/portraits/scientific-areeg-saeed-mohamed-abdallah.3336acb2.webp", width: 430, height: 430, alt: "Portrait of Prof. Areeg Saeed Mohamed Abdallah" },
    },
    {
      id: "abdo-elfiky",
      track: 5,
      name: "Prof. Abdo Elfiky",
      department: "Biophysics",
      expertise: "Professor of Molecular Biophysics and Structural Bioinformatics",
      portrait: { url: "/sci-2027/portraits/scientific-abdo-elfiky.d79e8005.webp", width: 240, height: 240, alt: "Portrait of Prof. Abdo Elfiky" },
    },
    {
      id: "sahar-ahmed-ali-fadl-allah",
      track: 6,
      name: "Prof. Sahar Ahmed Ali Fadl Allah",
      department: "Chemistry",
      expertise: "Professor of Physical Chemistry",
      additionalRole: "Intellectual Property Office Member",
      portrait: { url: "/sci-2027/portraits/scientific-sahar-ahmed-ali-fadl-allah.6a12610f.webp", width: 200, height: 200, alt: "Portrait of Prof. Sahar Ahmed Ali Fadl Allah" },
    },
  ],
};
