export interface TeamMember {
  name: string;
  role: string;
  qualifications: string;
  specialty: string;
  bio: string;
  initials: string;
  /** Tailwind gradient pair for the avatar. */
  accent: [string, string];
  highlights: string[];
}

export const team: TeamMember[] = [
  {
    name: "Dr. Ayesha Khan",
    role: "Founder & Lead Dentist",
    qualifications: "BDS, MFD RCSI (Ireland)",
    specialty: "Cosmetic & Restorative Dentistry",
    bio: "Dr. Ayesha founded Smile District with a vision to bring world-class, anxiety-free dentistry to Bahria Town. With 12+ years across Pakistan and the UK, she blends clinical precision with an artist's eye for smile design.",
    initials: "AK",
    accent: ["from-clinic-500", "to-clinic-700"],
    highlights: [
      "12+ years clinical experience",
      "Trained in digital smile design",
      "Member, Pakistan Dental Association",
    ],
  },
  {
    name: "Dr. Omar Raza",
    role: "Consultant Endodontist",
    qualifications: "BDS, FCPS (Endodontics)",
    specialty: "Root Canals & Restorations",
    bio: "Dr. Omar specialises in pain-free, single-sitting root canals using rotary endodontics. Patients consistently describe his care as calm, thorough and surprisingly comfortable.",
    initials: "OR",
    accent: ["from-gold-400", "to-gold-600"],
    highlights: [
      "Single-sitting RCT specialist",
      "Microscope-assisted precision",
      "1000+ successful root canals",
    ],
  },
  {
    name: "Dr. Sana Malik",
    role: "Aesthetic Physician",
    qualifications: "MBBS, Diploma in Aesthetic Medicine",
    specialty: "Botox, Fillers & Skin",
    bio: "Dr. Sana leads our aesthetic division with a natural-results philosophy. She takes time to understand each patient's goals and designs subtle, harmonious enhancements.",
    initials: "SM",
    accent: ["from-blush-400", "to-blush-600"],
    highlights: [
      "Natural-results specialist",
      "Premium filler & toxin protocols",
      "Skin-revitalisation expert",
    ],
  },
  {
    name: "Dr. Bilal Ahmed",
    role: "Dental Surgeon",
    qualifications: "BDS, FCPS (Oral Surgery)",
    specialty: "Implants & Extractions",
    bio: "Dr. Bilal performs implants and surgical extractions with 3D-guided precision. His gentle technique and clear aftercare make even complex procedures reassuring.",
    initials: "BA",
    accent: ["from-clinic-600", "to-clinic-800"],
    highlights: [
      "3D-guided implant placement",
      "Complex extractions & wisdom teeth",
      "Patient-comfort first approach",
    ],
  },
];
