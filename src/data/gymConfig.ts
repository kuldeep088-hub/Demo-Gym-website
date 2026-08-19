export interface GymConfig {
  gymName: string;
  brandNameHighlight: string;
  tagline: string;
  location: string;
  fullAddress: string;
  googleMapsUrl: string;
  phone: string;
  whatsapp: string;
  whatsappNumber: string;
  email: string;
  logoText: string;
  openingHours: {
    weekdays: string;
    sunday: string;
  };
  socialLinks: {
    instagram: string;
    facebook: string;
    youtube: string;
  };
  whatsappMessages: {
    hero: string;
    membershipMonthly: string;
    membershipQuarterly: string;
    membershipAnnual: string;
    freeTrial: string;
    trainer: string;
    general: string;
    directions: string;
    dietConsult: string;
  };
  trustStats: Array<{
    value: string;
    label: string;
    sublabel?: string;
  }>;
  whyUs: Array<{
    number: string;
    title: string;
    description: string;
    icon: string;
  }>;
  facilities: Array<{
    title: string;
    description: string;
    image: string;
    tag: string;
  }>;
  membershipPlans: Array<{
    id: string;
    name: string;
    duration: string;
    price: string;
    billingNote: string;
    popular?: boolean;
    badge?: string;
    features: string[];
    whatsappMsg: string;
  }>;
  trainers: Array<{
    name: string;
    role: string;
    specialty: string;
    experience: string;
    certifications: string[];
    image: string;
  }>;
  testimonials: Array<{
    name: string;
    goal: string;
    duration: string;
    quote: string;
    rating: number;
    avatar: string;
  }>;
  galleryImages: Array<{
    url: string;
    title: string;
    category: string;
    spanClass?: string;
  }>;
  faqs: Array<{
    question: string;
    answer: string;
  }>;
}

export const gymConfig: GymConfig = {
  gymName: "IRONCORE FITNESS",
  brandNameHighlight: "IRONCORE",
  tagline: "Train Strong. Live Stronger.",
  location: "Jaipur, Rajasthan",
  fullAddress: "Plot 42, Kings Road, Nirman Nagar, Jaipur, Rajasthan 302019",
  googleMapsUrl: "https://maps.google.com/?q=Nirman+Nagar+Jaipur",
  phone: "+91 98765 43210",
  whatsapp: "+91 98765 43210",
  whatsappNumber: "919876543210",
  email: "hello@ironcorefitness.in",
  logoText: "IRONCORE",
  openingHours: {
    weekdays: "Mon - Sat: 5:30 AM – 10:00 PM",
    sunday: "Sunday: 7:00 AM – 1:00 PM",
  },
  socialLinks: {
    instagram: "https://instagram.com",
    facebook: "https://facebook.com",
    youtube: "https://youtube.com",
  },
  whatsappMessages: {
    hero: "Hi, I'm interested in starting my fitness journey at Ironcore Fitness. Please share more details.",
    membershipMonthly: "Hi, I'm interested in the Monthly membership plan (₹1,999) at Ironcore Fitness. Please share the details.",
    membershipQuarterly: "Hi, I'm interested in the Quarterly membership plan (₹4,999) at Ironcore Fitness. Please share the details.",
    membershipAnnual: "Hi, I'm interested in the Annual membership plan (₹14,999) at Ironcore Fitness. Please share the details.",
    freeTrial: "Hi, I'd like to book a guided facility tour and visit Ironcore Fitness.",
    trainer: "Hi, I would like to enquire about Personal Training programs at Ironcore Fitness.",
    general: "Hi, I found Ironcore Fitness online and would like to know more about your gym.",
    directions: "Hi, I'm on my way to visit Ironcore Fitness in Jaipur. Could you share the exact landmark?",
    dietConsult: "Hi, I want to book a Body Composition & Workout split assessment at Ironcore Fitness.",
  },
  trustStats: [
    {
      value: "4.9 / 5",
      label: "Google Rating",
      sublabel: "350+ Verified Reviews",
    },
    {
      value: "500+",
      label: "Active Members",
      sublabel: "Dedicated Community",
    },
    {
      value: "5+",
      label: "Expert Coaches",
      sublabel: "Certified & Experienced",
    },
    {
      value: "8+ Years",
      label: "Experience",
      sublabel: "Transformations",
    },
  ],
  whyUs: [
    {
      number: "01",
      title: "Premium Equipment",
      description: "Train with modern biomechanically engineered strength machines, Olympic barbells, and elite cardio gear.",
      icon: "dumbbell",
    },
    {
      number: "02",
      title: "Expert Trainers",
      description: "Get real guidance from experienced fitness professionals who correct your form and build your confidence.",
      icon: "award",
    },
    {
      number: "03",
      title: "Personal Training",
      description: "Personalized nutrition & progressive training programs scientifically customized around your personal goals.",
      icon: "target",
    },
    {
      number: "04",
      title: "Results-Focused Training",
      description: "Structured progressive overload systems and community accountability designed to keep you progressing every week.",
      icon: "trending-up",
    },
  ],
  facilities: [
    {
      title: "Strength & Free Weights",
      description: "Heavy-duty power racks, competition benches, calibrated plates, and dumbbells up to 50kg.",
      image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=800&q=80",
      tag: "Heavy Zone",
    },
    {
      title: "Cardio & Stamina Zone",
      description: "Curved manual treadmills, StairMasters, concept2 rowers, and air bikes with heart-rate telemetry.",
      image: "https://images.unsplash.com/photo-1576678927484-cc907957088c?auto=format&fit=crop&w=800&q=80",
      tag: "Endurance",
    },
    {
      title: "Functional & Turf Arena",
      description: "Sled push tracks, kettlebell arrays, plyo boxes, and suspension trainers for athletic conditioning.",
      image: "https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&w=800&q=80",
      tag: "Athletics",
    },
    {
      title: "1-on-1 Personal Coaching",
      description: "Dedicated private coaching bays for focused technique correction and 100% individual attention.",
      image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?auto=format&fit=crop&w=800&q=80",
      tag: "Coaching",
    },
    {
      title: "Locker & Rain Showers",
      description: "Spacious luxury lockers, steam facilities, premium bath amenities, and sanitized changing lounges.",
      image: "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=800&q=80",
      tag: "Comfort",
    },
    {
      title: "Recovery & Mobility Zone",
      description: "Percussion massage guns, foam rolling stations, assisted stretching mats, and cool-down lounge.",
      image: "https://images.unsplash.com/photo-1518611012118-696072aa579a?auto=format&fit=crop&w=800&q=80",
      tag: "Recovery",
    },
  ],
  membershipPlans: [
    {
      id: "monthly",
      name: "MONTHLY",
      duration: "1 Month Access",
      price: "₹1,999",
      billingNote: "Billed monthly. Flexible & cancel anytime.",
      features: [
        "Full gym floor & cardio access",
        "Free locker & shower facilities",
        "1 Free body composition analysis",
        "Basic training orientation",
      ],
      whatsappMsg: "Hi, I'm interested in the Monthly membership plan (₹1,999) at Ironcore Fitness. Please share the details.",
    },
    {
      id: "quarterly",
      name: "QUARTERLY",
      duration: "3 Months Access",
      price: "₹4,999",
      billingNote: "Most popular for sustainable body transformation.",
      features: [
        "Everything in Monthly plan",
        "Personalized workout split template",
        "Bi-weekly body fat progress tracking",
        "Access to functional turf arena",
        "Complimentary training guidance",
      ],
      whatsappMsg: "Hi, I'm interested in the Quarterly membership plan (₹4,999) at Ironcore Fitness. Please share the details.",
    },
    {
      id: "annual",
      name: "ANNUAL",
      duration: "12 Months Access",
      price: "₹14,999",
      billingNote: "Save over 38% • Equivalent to ₹1,249/mo",
      popular: true,
      badge: "BEST VALUE",
      features: [
        "Full unrestricted 365-day access",
        "Comprehensive custom nutrition blueprint",
        "2 Free 1-on-1 personal training sessions",
        "Steam & recovery lounge access",
        "Priority trainer support on the floor",
        "Free freeze period up to 30 days",
      ],
      whatsappMsg: "Hi, I'm interested in the Annual membership plan (₹14,999) at Ironcore Fitness. Please share the details.",
    },
  ],
  trainers: [
    {
      name: "Arjun Mehta",
      role: "Head Strength Coach",
      specialty: "Powerlifting & Hypertrophy",
      experience: "8+ Years Experience",
      certifications: ["CSCS Certified", "K11 Strength Specialist"],
      image: "https://images.unsplash.com/photo-1567013127542-490d757e51fc?auto=format&fit=crop&w=700&q=80",
    },
    {
      name: "Rahul Sharma",
      role: "Senior Fitness Coach",
      specialty: "Body Composition & Conditioning",
      experience: "6+ Years Experience",
      certifications: ["ACE Certified Trainer", "Sports Nutritionist"],
      image: "https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?auto=format&fit=crop&w=700&q=80",
    },
    {
      name: "Priya Singh",
      role: "Functional & Mobility Coach",
      specialty: "Athletic Mobility & Posture Correction",
      experience: "5+ Years Experience",
      certifications: ["CrossFit-L2", "Rehab Specialist"],
      image: "https://images.unsplash.com/photo-1594381898411-846e7d193883?auto=format&fit=crop&w=700&q=80",
    },
  ],
  testimonials: [
    {
      name: "Vikramaditya Rathore",
      goal: "Muscle Building & Strength",
      duration: "Member for 14 Months",
      quote: "Joining Ironcore completely changed how I approach fitness. The trainers actually care about your progress and correct your form every single session. The equipment is top tier.",
      rating: 5,
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80",
    },
    {
      name: "Ananya Deshmukh",
      goal: "Fat Loss & Athletic Endurance",
      duration: "Member for 8 Months",
      quote: "Excellent equipment, great clean environment and genuinely helpful trainers. I never feel intimidated here, and the community energy during peak hours is unmatched.",
      rating: 5,
      avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80",
    },
    {
      name: "Karan Johal",
      goal: "Postural Rehab & Strength",
      duration: "Member for 1.5 Years",
      quote: "I finally found a gym where I enjoy showing up consistently. The structured guidance from Coach Arjun helped me fix my lower back issues while doubling my deadlift.",
      rating: 5,
      avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80",
    },
  ],
  galleryImages: [
    {
      url: "https://images.unsplash.com/photo-1540497077202-7c8a3999166f?auto=format&fit=crop&w=900&q=80",
      title: "Main Strength Arena",
      category: "Equipment",
      spanClass: "md:col-span-2 md:row-span-2",
    },
    {
      url: "https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?auto=format&fit=crop&w=700&q=80",
      title: "Dumbbell & Free Weights Zone",
      category: "Strength",
      spanClass: "md:col-span-1",
    },
    {
      url: "https://images.unsplash.com/photo-1574680096145-d05b474e2155?auto=format&fit=crop&w=700&q=80",
      title: "1-on-1 Coaching Session",
      category: "Coaching",
      spanClass: "md:col-span-1",
    },
    {
      url: "https://images.unsplash.com/photo-1518310383802-640c2de311b2?auto=format&fit=crop&w=700&q=80",
      title: "Functional & HIIT Turf",
      category: "Cardio",
      spanClass: "md:col-span-1",
    },
    {
      url: "https://images.unsplash.com/photo-1593079831268-3381b0db4a77?auto=format&fit=crop&w=700&q=80",
      title: "Olympic Lifting Platforms",
      category: "Strength",
      spanClass: "md:col-span-1",
    },
    {
      url: "https://images.unsplash.com/photo-1571902943202-507ec2618e8f?auto=format&fit=crop&w=900&q=80",
      title: "Aesthetic Training Floor",
      category: "Atmosphere",
      spanClass: "md:col-span-2",
    },
  ],
  faqs: [
    {
      question: "Can I visit the gym before committing to a membership?",
      answer: "Yes! We offer a guided facility tour so you can experience the machines, vibe, and locker rooms firsthand before joining.",
    },
    {
      question: "Are floor trainers available to guide beginners?",
      answer: "Absolutely. We always have certified trainers on the floor to correct your exercise form, assist with spot checks, and ensure you train safely and effectively.",
    },
    {
      question: "What are your peak and non-peak timings?",
      answer: "Our peak hours are 6:00 AM – 9:00 AM and 6:30 PM – 9:00 PM. For a quieter workout, 11:00 AM – 5:00 PM offers open access with minimal crowd.",
    },
    {
      question: "Is personal training included with the membership?",
      answer: "All new members receive a complimentary body composition assessment and workout split orientation. Dedicated 1-on-1 personal training packages are available at special member rates.",
    },
    {
      question: "Is parking and locker storage available?",
      answer: "Yes, we have dedicated free parking right in front of the club, along with digital electronic keycard lockers and rain showers for all active members.",
    },
  ],
};

export function getWhatsAppUrl(customMessage?: string): string {
  const message = customMessage || gymConfig.whatsappMessages.general;
  return `https://wa.me/${gymConfig.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export function getTelUrl(phone?: string): string {
  const num = (phone || gymConfig.phone).replace(/[^+\d]/g, '');
  return `tel:${num}`;
}
