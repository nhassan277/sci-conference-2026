export type ScientificCommitteeMember = {
  id: string;
  track: number;
  name: string;
  department: string;
  expertise: string;
  additionalRole?: string;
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
    },
    {
      id: "maymouna-abdel-aziz-mohamed-kurd",
      track: 1,
      name: "Prof. Maymouna Abdel Aziz Mohamed Kurd",
      department: "Botany",
      expertise: "Professor of Plant Physiology",
    },
    {
      id: "abdelhamid-wagdy-el-manawy",
      track: 2,
      name: "Prof. Abdelhamid Wagdy El-Manawy",
      department: "Geology",
      expertise: "Professor of Economic Geology and Mineralogy",
    },
    {
      id: "mohamed-magdy-abdel-wahab",
      track: 2,
      name: "Prof. Mohamed Magdy Abdel Wahab",
      department: "Astronomy, Space Science and Meteorology",
      expertise: "Professor of Numerical Weather Prediction and Climate Change",
    },
    {
      id: "ahmed-helmy-mahmoud-el-wahi",
      track: 3,
      name: "Prof. Ahmed Helmy Mahmoud El Wahi",
      department: "Chemistry",
      expertise: "Professor of Organic Chemistry",
    },
    {
      id: "ahmed-galal-helmy",
      track: 3,
      name: "Prof. Ahmed Galal Helmy",
      department: "Chemistry",
      expertise: "Professor of Electrochemistry",
    },
    {
      id: "gamal-abdel-nasser-madbouly",
      track: 4,
      name: "Prof. Gamal Abdel Nasser Madbouly",
      department: "Physics",
      expertise: "Professor of Solid-State Physics",
    },
    {
      id: "mohamed-abdel-hady-saleh",
      track: 4,
      name: "Prof. Mohamed Abdel Hady Saleh",
      department: "Physics",
      expertise: "Professor of Theoretical Nuclear Physics",
    },
    {
      id: "fawzy-ahmed-abdel-salam",
      track: 4,
      name: "Prof. Fawzy Ahmed Abdel Salam",
      department: "Astronomy, Space Science and Meteorology",
      expertise: "Professor of Space Dynamics",
    },
    {
      id: "areeg-saeed-mohamed-abdallah",
      track: 5,
      name: "Prof. Areeg Saeed Mohamed Abdallah",
      department: "Mathematics",
      expertise: "Professor of Artificial Intelligence",
    },
    {
      id: "abdo-elfiky",
      track: 5,
      name: "Prof. Abdo Elfiky",
      department: "Biophysics",
      expertise: "Professor of Molecular Biophysics and Structural Bioinformatics",
    },
    {
      id: "sahar-ahmed-ali-fadl-allah",
      track: 6,
      name: "Prof. Sahar Ahmed Ali Fadl Allah",
      department: "Chemistry",
      expertise: "Professor of Physical Chemistry",
      additionalRole: "Intellectual Property Office Member",
    },
  ],
};
