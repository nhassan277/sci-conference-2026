export type ScientificCommitteeMember = {
  id: string;
  track: number;
  name: string;
  department: string;
  expertise: string;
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
      id: "mohamed-magdy-abdel-wahab",
      track: 2,
      name: "Prof. Mohamed Magdy Abdel Wahab",
      department: "Astronomy, Space Science and Meteorology",
      expertise: "Professor of Numerical Weather Prediction and Climate Change",
      portrait: { url: "/sci-2027/portraits/scientific-mohamed-magdy-abdel-wahab.b33b38fc.webp", width: 768, height: 768, alt: "Portrait of Prof. Mohamed Magdy Abdel Wahab" },
    },
    {
      id: "ahmed-helmy-mahmoud-el-wahi",
      track: 3,
      name: "Prof. Ahmed Helmy Mahmoud El Wahi",
      department: "Chemistry",
      expertise: "Professor of Organic Chemistry",
      portrait: { url: "/sci-2027/portraits/scientific-ahmed-helmy-mahmoud-el-wahi.bc2a386f.webp", width: 227, height: 227, alt: "Portrait of Prof. Ahmed Helmy Mahmoud El Wahi" },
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
