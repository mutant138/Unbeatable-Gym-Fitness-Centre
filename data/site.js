const U = (id, w = 1400) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=75`;

export const site = {
  name: "Atlas Premium Gym & Fitness",
  short: "Atlas Premium",
  phone: "+919500567924",
  phoneLabel: "+91 95005 67924",
  hours: "5:00 AM – 11:30 PM",
  address: "47-C, Chairman Muthuramaiyer Rd, near Kamarajar Salai, near Nadananatiya Theater Signal, Balarengapuram, Madurai, Tamil Nadu 625009",
  website: "http://atlasorg.in/",
};

export const images = {
  hero: "/hero.jpg",
  medical: U("photo-1576091160399-112ba8d25d1d", 1000),
  strength: U("photo-1581009146145-b5ef050c2e1e"),
  cardio: U("photo-1576678927484-cc907957088c"),
  crossfit: U("photo-1534258936925-c58bed479fcb"),
  healthbar: U("photo-1490645935967-10de6ba17061", 1000),
  gallery: [
    U("photo-1517836357463-d25dfeac3438", 900),
    U("photo-1571902943202-507ec2618e8f", 900),
    U("photo-1540497077202-7c8a3999166f", 900),
    U("photo-1593079831268-3381b0db4a77", 900),
  ],
};

export const nav = [
  ["Medical check", "#medical"],
  ["Floors", "#floors"],
  ["Health Bar", "#healthbar"],
  ["Memberships", "#plans"],
  ["Visit", "#visit"],
];

export const steps = [
  ["Meet a doctor", "A registered medical practitioner reviews your health history, body composition and any injuries."],
  ["Get a plan that fits", "Your trainer builds training around that review, so every session matches what your body can safely do."],
  ["Train and re-check", "Progress is tracked against your starting point, and the plan changes as you do."],
];

export const floors = [
  { title: "Strength floor", text: "Advanced machines and free weights with room to move between sets.", img: "strength" },
  { title: "Cardio floor", text: "Air-conditioned, with a full line of cardio machines for steady work or intervals.", img: "cardio" },
  { title: "CrossFit floor", text: "A dedicated space for functional, high-intensity group training.", img: "crossfit" },
];

export const amenities = ["Air-conditioned floors", "Steam showers", "Changing rooms", "Personal training", "Therapy sessions", "Supplement catalog"];

export const plans = [
  { name: "Monthly", note: "Try the gym with the least commitment." },
  { name: "Quarterly", note: "Long enough to see a real change." },
  { name: "Half-yearly", note: "A steady routine for six months." },
  { name: "Annual", note: "Best value for committed members.", featured: true },
];
