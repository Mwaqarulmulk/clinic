export interface Review {
  name: string;
  initials: string;
  rating: number;
  date: string;
  treatment: string;
  text: string;
  accent: string;
}

/** Representative Google reviews (the clinic is rated 5.0 across 300+ reviews). */
export const reviews: Review[] = [
  {
    name: "Hira Saleem",
    initials: "HS",
    rating: 5,
    date: "2 weeks ago",
    treatment: "Veneers",
    accent: "bg-clinic-500",
    text: "Absolutely the best dental experience I've had. Dr. Ayesha designed my smile digitally first so I could preview it. The result is so natural that nobody knows I have veneers — they just think my teeth look great. Worth every rupee.",
  },
  {
    name: "Ahmed Raza",
    initials: "AR",
    rating: 5,
    date: "1 month ago",
    treatment: "Root Canal",
    accent: "bg-gold-500",
    text: "I was terrified of a root canal but Dr. Omar made it completely painless in a single sitting. Honestly felt like a routine checkup. The clinic is spotless and modern. Highly recommend.",
  },
  {
    name: "Fatima Khan",
    initials: "FK",
    rating: 5,
    date: "1 month ago",
    treatment: "HydraFacial",
    accent: "bg-blush-500",
    text: "My skin has never looked better. The HydraFacial gave me an instant glow before a wedding. Dr. Sana is so knowledgeable and never pushes unnecessary treatments. I've become a regular.",
  },
  {
    name: "Bilal Hussain",
    initials: "BH",
    rating: 5,
    date: "2 months ago",
    treatment: "Dental Implant",
    accent: "bg-clinic-600",
    text: "Lost a front tooth in an accident and was devastated. Dr. Bilal placed an implant and you genuinely cannot tell which one it is. The whole team was supportive through every stage.",
  },
  {
    name: "Mariam Ali",
    initials: "MA",
    rating: 5,
    date: "2 months ago",
    treatment: "Teeth Whitening",
    accent: "bg-gold-600",
    text: "Went 6 shades brighter in one session! The clinic feels premium but the team is warm and friendly. Booking via WhatsApp was effortless. Will bring my whole family here.",
  },
  {
    name: "Usman Tariq",
    initials: "UT",
    rating: 5,
    date: "3 months ago",
    treatment: "Kids' Dentistry",
    accent: "bg-clinic-500",
    text: "My 5-year-old actually asks to go to the dentist now. They made her feel so comfortable and brave. As a parent, that peace of mind is priceless. Cleanest clinic I've seen in Lahore.",
  },
  {
    name: "Zainab Iqbal",
    initials: "ZI",
    rating: 5,
    date: "3 months ago",
    treatment: "Botox",
    accent: "bg-blush-400",
    text: "I was nervous about looking 'done' but Dr. Sana's approach is so natural. My friends keep saying I look rested without knowing why. Professional, hygienic and trustworthy.",
  },
  {
    name: "Hamza Sheikh",
    initials: "HS",
    rating: 5,
    date: "4 months ago",
    treatment: "Invisalign",
    accent: "bg-clinic-700",
    text: "Straightened my teeth invisibly over 10 months. The progress tracking and regular check-ins kept me motivated. The 5-star rating is genuinely earned — exceptional clinic.",
  },
];
