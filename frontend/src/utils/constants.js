export const GYM_DETAILS = {
  name: "AK FITNESS ZONE",
  subtitle: "FULLY IMPORTED BIO MECHANICAL",
  tagline: "TURN FAT INTO FIT",
  phones: ["+91 994 4788 047", "+91 842 8863 100"],
  address: "6/585, MAIN ROAD, ILAYARASANENDAL (NEAR SBI ATM)",
  instagram: "@AK_FITNESS_ZONE_ILASAI",
  instagramUrl: "https://instagram.com/AK_FITNESS_ZONE_ILASAI",

  timings: {
    weekdays: "5:00 AM to 10:00 AM | 4:00 PM to 9:00 PM",
    sunday: "5:00 AM to 10:00 AM (Sunday Morning Only)",
  },

  fees: [
    { duration: "1 Month", price: 999, original: 1200, period: "per month", popular: false },
    { duration: "3 Months", price: 2499, original: 3000, period: "quarterly", popular: false },
    { duration: "6 Months", price: 4999, original: 6000, period: "half-yearly", popular: true, tag: "Best Value" },
    { duration: "1 Year", price: 8999, original: 12000, period: "annual", popular: false },
    { duration: "Personal Trainer", price: 2500, original: 3500, period: "per month", popular: false, isAddon: true },
    { duration: "Group Sessions", price: 2000, original: 2800, period: "per month", popular: false, isAddon: true },
  ],

  discounts: [
    { title: "School Students Offer", discount: "20% DISCOUNT", condition: "Valid Student ID required" }
  ],

  specialties: [
    "Weight Training (Imported Bio-Mechanical Machines)",
    "Weight Loss & Weight Gain Programs",
    "Personal Training (PT) Plans (Custom Diet & Exercise)",
    "Cardio & Functional Bodybuilding",
    "Body Composition Analysis & Progress Tracking"
  ]
};
