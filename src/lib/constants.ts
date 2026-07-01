export const CLINIC_INFO = {
  name: "Esthetik Care",
  doctor: "Dr. Shaista",
  tagline: "Where Science Meets Skincare",
  phone: "+919906650747",
  whatsapp: "919906650747", // without + for wa.me links
  email: "info@esthetikcare.in",
  address: {
    street: "Kanitar Chowk, Omer Colony B, Lal Bazar",
    area: "Sarde Bal",
    city: "Srinagar",
    state: "Jammu and Kashmir",
    pincode: "190001",
    full: "Kanitar Chowk, Omer Colony B, Lal Bazar, Sarde Bal, Srinagar, Jammu and Kashmir 190001",
  },
  geo: {
    lat: 34.0828,
    lng: 74.7963,
  },
  social: {
    instagram: "https://instagram.com/esthetikcare",
    facebook: "https://facebook.com/esthetikcare",
  },
} as const;

export const SOCIAL_LINKS = [
  {
    label: "Instagram",
    href: CLINIC_INFO.social.instagram,
    icon: "instagram",
  },
  {
    label: "Facebook",
    href: CLINIC_INFO.social.facebook,
    icon: "facebook",
  },
] as const;

export interface NavLink {
  label: string;
  href: string;
  highlight?: boolean;
}

export const NAV_LINKS: NavLink[] = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Gallery", href: "/gallery" },
  { label: "Contact", href: "/contact" },
];

export const BOOKING_LINK: NavLink = {
  label: "Book Appointment",
  href: "/book",
  highlight: true,
};

// Main links for desktop nav (without booking)
export const DESKTOP_NAV_LINKS = [...NAV_LINKS, BOOKING_LINK];

// Mobile nav links (all)
export const MOBILE_NAV_LINKS = [...NAV_LINKS, BOOKING_LINK];

export const SERVICE_CATEGORIES = [
  { label: "All", value: "all" },
  { label: "Skin", value: "skin" },
  { label: "Hair", value: "hair" },
  { label: "Anti-Aging", value: "anti-aging" },
  { label: "Body", value: "body" },
] as const;

export type ServiceCategory = (typeof SERVICE_CATEGORIES)[number]["value"];

export interface FAQ {
  question: string;
  answer: string;
}

export interface Service {
  slug: string;
  title: string;
  subtitle: string;
  description: string;
  icon: string;
  category: ServiceCategory;
  image: string;
  benefits: string[];
  whatToExpect: string;
  recoveryTime: string;
  faqs: FAQ[];
}

export const SERVICES: Service[] = [
  {
    slug: "hydrafacial",
    title: "HydraFacial",
    subtitle: "Instant glow, zero downtime",
    description:
      "HydraFacial is a multi-step facial treatment that cleanses, exfoliates, extracts, and hydrates the skin using patented Vortex-Fusion technology. It delivers immediate, visible results with no discomfort or downtime — making it the perfect lunchtime treatment for glowing skin.",
    icon: "Droplets",
    category: "skin",
    image:
      "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?w=800&q=85",
    benefits: [
      "Deeply cleanses and exfoliates dead skin cells",
      "Extracts impurities from pores without irritation",
      "Infuses skin with hydrating serums and antioxidants",
      "Improves fine lines, wrinkles, and uneven texture",
      "Suitable for all skin types, including sensitive skin",
    ],
    whatToExpect:
      "Your HydraFacial begins with a gentle cleansing and exfoliation to remove dead skin cells. A mild acid peel loosens deep impurities, followed by Vortex Extraction to clear pores. Finally, antioxidant and hyaluronic acid serums are infused into the skin. The entire process takes about 30-45 minutes and feels like a relaxing facial massage.",
    recoveryTime: "None — you can apply makeup and return to normal activities immediately. Some patients experience mild redness that fades within an hour.",
    faqs: [
      {
        question: "How often should I get a HydraFacial?",
        answer: "For optimal results, we recommend a HydraFacial every 4 weeks — aligning with your skin's natural renewal cycle. Many patients schedule monthly treatments as part of their ongoing skincare maintenance.",
      },
      {
        question: "Can HydraFacial help with acne?",
        answer: "Yes. HydraFacial is highly effective for acne-prone skin. The extraction step clears clogged pores, while antibacterial and soothing serums reduce inflammation and prevent future breakouts.",
      },
      {
        question: "Is HydraFacial painful?",
        answer: "Not at all. Patients describe the sensation as a gentle suction and cool water spray. There is no discomfort, redness, or peeling — just immediately refreshed, glowing skin.",
      },
      {
        question: "Can I wear makeup after a HydraFacial?",
        answer: "Yes, you can apply makeup immediately after your treatment. In fact, makeup applies more smoothly on the freshly hydrated skin.",
      },
    ],
  },
  {
    slug: "laser-hair-removal",
    title: "Laser Hair Removal",
    subtitle: "Silky smooth, permanently",
    description:
      "State-of-the-art laser hair removal using advanced diode and Nd:YAG lasers. Safe, effective, and long-lasting reduction of unwanted hair on all skin types. Our precise technology targets hair follicles without damaging surrounding skin.",
    icon: "Zap",
    category: "hair",
    image:
      "https://images.unsplash.com/photo-1579154204601-01588f351e67?w=800&q=85",
    benefits: [
      "Permanent hair reduction after recommended sessions",
      "Safe for all skin types, including tanned and darker skin",
      "Quick sessions — small areas take just minutes",
      "No more ingrown hairs, razor bumps, or irritation",
      "Smooth, flawless skin without daily shaving or waxing",
    ],
    whatToExpect:
      "During your session, the laser handpiece is pressed against your skin and delivers pulses of light energy. You'll feel a mild snapping sensation, similar to a rubber band. Cooling technology keeps your skin comfortable throughout. Session times range from 5 minutes (upper lip) to 45 minutes (full legs).",
    recoveryTime:
      "Minimal redness and warmth for 1-2 hours post-treatment. Avoid sun exposure and hot showers for 24 hours. Shave between sessions but avoid waxing or plucking.",
    faqs: [
      {
        question: "How many sessions do I need?",
        answer: "Most patients require 6-8 sessions spaced 4-6 weeks apart for optimal results. Hair grows in cycles, and laser targets actively growing follicles each session.",
      },
      {
        question: "Is laser hair removal permanent?",
        answer: "Laser hair removal provides long-lasting reduction. Most patients achieve 80-90% reduction after a full course. Occasional maintenance sessions may be needed.",
      },
      {
        question: "Does it work on all skin types?",
        answer: "Yes, our advanced lasers are safe and effective for all skin types, from fair to dark. We adjust settings based on your skin tone and hair color for optimal results.",
      },
      {
        question: "Is the treatment painful?",
        answer: "Most patients describe the sensation as mild discomfort. Our devices feature integrated cooling technology to minimize any discomfort during treatment.",
      },
    ],
  },
  {
    slug: "acne-treatment",
    title: "Acne Treatment",
    subtitle: "Clear skin, renewed confidence",
    description:
      "Personalized acne management programs combining clinical treatments, prescriptions, and customized skincare regimens. We address the root causes of acne — excess oil, clogged pores, bacteria, and inflammation — for lasting clear skin.",
    icon: "Shield",
    category: "skin",
    image:
      "https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?w=800&q=85",
    benefits: [
      "Reduces active breakouts and prevents new ones",
      "Minimizes acne scars and hyperpigmentation",
      "Balances oil production without overdrying",
      "Customized plans for mild, moderate, and severe acne",
      "Combines in-clinic treatments with home care protocols",
    ],
    whatToExpect:
      "Your journey begins with a comprehensive skin assessment. Based on your acne type and severity, we create a personalized plan that may include medical-grade facials, chemical peels, laser therapy, prescription topicals, or oral medications. Follow-up sessions track progress and adjust protocols.",
    recoveryTime:
      "Depends on treatment. Light therapies have no downtime. Peels may cause 1-3 days of peeling. Most patients see improvement within 4-6 weeks of starting their program.",
    faqs: [
      {
        question: "How long until I see results?",
        answer: "Most patients notice improvement within 4-6 weeks. Significant clearing typically occurs after 2-3 months of consistent treatment. Patience and adherence to your plan are key.",
      },
      {
        question: "Will acne treatments dry out my skin?",
        answer: "Our approach balances efficacy with skin health. We use hydrating ingredients alongside active treatments to maintain your skin barrier and prevent excessive dryness or irritation.",
      },
      {
        question: "Can you treat acne scars?",
        answer: "Yes. We offer several treatments for acne scars including microneedling, chemical peels, laser resurfacing, and PRP therapy. A customized plan will be created based on your scar type.",
      },
    ],
  },
  {
    slug: "prp-therapy",
    title: "PRP Therapy",
    subtitle: "Harness your body's healing power",
    description:
      "Platelet-Rich Plasma (PRP) therapy uses your own blood's growth factors to stimulate collagen production, accelerate healing, and rejuvenate skin and hair. A natural, safe, and highly effective treatment for facial rejuvenation and hair restoration.",
    icon: "Heart",
    category: "anti-aging",
    image:
      "https://images.unsplash.com/photo-1551190822-a9333d879b1f?w=800&q=85",
    benefits: [
      "Stimulates natural collagen and elastin production",
      "Improves skin texture, tone, and firmness",
      "Reduces fine lines, wrinkles, and acne scars",
      "Promotes hair growth in thinning areas",
      "100% natural — uses your own blood, no chemicals",
    ],
    whatToExpect:
      "A small amount of blood is drawn from your arm, similar to a routine blood test. The blood is processed in a centrifuge to concentrate the platelets and growth factors. The PRP is then injected or microneedled into the target area. The entire procedure takes about 45-60 minutes.",
    recoveryTime:
      "Minimal downtime. Some swelling, redness, and tenderness at injection sites for 24-48 hours. Results become visible gradually over 2-6 weeks as collagen rebuilds.",
    faqs: [
      {
        question: "How many PRP sessions are recommended?",
        answer: "For facial rejuvenation, we recommend 3 sessions spaced 4-6 weeks apart. For hair restoration, 3-4 sessions are typically needed, followed by maintenance every 6-12 months.",
      },
      {
        question: "Is PRP safe?",
        answer: "Yes. Since PRP uses your own blood, there's zero risk of allergic reaction or disease transmission. It's one of the safest rejuvenation treatments available.",
      },
      {
        question: "Does PRP hurt?",
        answer: "Most patients tolerate PRP well. A topical numbing cream is applied before treatment to minimize discomfort. The platelet-rich plasma injection feels like mild pinpricks.",
      },
      {
        question: "When will I see results from PRP?",
        answer: "Results appear gradually as collagen rebuilds. Most patients see initial improvement at 4-6 weeks, with full results visible after 3-6 months.",
      },
    ],
  },
  {
    slug: "chemical-peels",
    title: "Chemical Peels",
    subtitle: "Reveal fresher, younger skin",
    description:
      "Medical-grade chemical peels that exfoliate and rejuvenate the skin, reducing fine lines, hyperpigmentation, acne scarring, and uneven texture. We offer a range of peels from gentle lactic acid to deeper TCA peels, customized to your skin type and concerns.",
    icon: "Sparkles",
    category: "skin",
    image:
      "https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?w=800&q=85",
    benefits: [
      "Reduces fine lines, wrinkles, and sun damage",
      "Fades hyperpigmentation, melasma, and dark spots",
      "Improves acne and reduces acne scarring",
      "Enhances skin radiance and evenness",
      "Stimulates collagen production for firmer skin",
    ],
    whatToExpect:
      "Your skin is thoroughly cleansed, and the chemical solution is applied evenly. You may feel a warm, tingling, or mild stinging sensation. The solution is neutralized after a specific time depending on the peel strength. A soothing mask and sunscreen are applied afterward.",
    recoveryTime:
      "Light peels: 1-3 days of mild flaking. Medium peels: 5-7 days of peeling and redness. Deep peels: 7-14 days of recovery. Sun protection is critical during healing.",
    faqs: [
      {
        question: "Which peel is right for me?",
        answer: "We offer a range from gentle superficial peels to deeper medical-grade peels. During your consultation, we'll assess your skin concerns, tolerance, and goals to recommend the ideal peel.",
      },
      {
        question: "How often can I get a chemical peel?",
        answer: "Light peels can be done every 2-4 weeks. Medium peels are recommended every 3-6 months. We'll create a schedule based on your skin type and goals.",
      },
      {
        question: "Can chemical peels treat melasma?",
        answer: "Yes, chemical peels are very effective for melasma and hyperpigmentation. A series of peels combined with proper sun protection and skincare yields the best results.",
      },
    ],
  },
  {
    slug: "anti-aging-treatments",
    title: "Anti-Aging Treatments",
    subtitle: "Age gracefully, beautifully",
    description:
      "Comprehensive anti-aging solutions including advanced dermal fillers, wrinkle-relaxing injections, thread lifts, and collagen induction therapy. Our holistic approach combines multiple modalities for natural, rejuvenated results that turn back the clock.",
    icon: "Clock",
    category: "anti-aging",
    image:
      "https://images.unsplash.com/photo-1551601651-2a8555f1a136?w=800&q=85",
    benefits: [
      "Reduces wrinkles and fine lines significantly",
      "Restores lost facial volume and contours",
      "Lifts and tightens sagging skin without surgery",
      "Stimulates long-term collagen production",
      "Natural-looking results that enhance your features",
    ],
    whatToExpect:
      "Your treatment begins with a detailed facial assessment and discussion of your aesthetic goals. Depending on your plan, we may combine injectables (dermal fillers, neuromodulators), thread lifts, or collagen induction therapy. Most treatments take 30-60 minutes with immediate visible improvement.",
    recoveryTime:
      "Minimal downtime. Some swelling, bruising, or redness for 2-5 days. Results from fillers are immediate; neuromodulators take 3-7 days for full effect. Thread lifts may have 1-2 weeks of mild soreness.",
    faqs: [
      {
        question: "How long do anti-aging treatments last?",
        answer: "Results vary by treatment. Dermal fillers last 9-18 months. Neuromodulators last 3-4 months. Thread lifts last 12-18 months. We'll recommend a maintenance schedule during your consultation.",
      },
      {
        question: "Are anti-aging injections safe?",
        answer: "Yes, when performed by a qualified medical professional. Dr. Shaista uses only FDA-approved products and follows strict safety protocols. We discuss all risks and benefits during your consultation.",
      },
      {
        question: "Will I look 'overdone' or unnatural?",
        answer: "Our philosophy is enhancement, not alteration. We aim for refreshed, natural results that preserve your unique features. Subtle improvements that make you look like the best version of yourself.",
      },
      {
        question: "What's the best age to start anti-aging treatments?",
        answer: "There's no single right age. Many patients start preventative treatments in their late 20s or early 30s, while others begin corrective treatments later. We tailor recommendations to your individual needs.",
      },
    ],
  },
  {
    slug: "hair-treatments",
    title: "Hair Treatments",
    subtitle: "Restore your hair's natural vitality",
    description:
      "Advanced hair restoration treatments including PRP therapy, mesotherapy, and low-level laser therapy for hair thinning and hair loss. Our comprehensive approach addresses the underlying causes of hair loss to promote healthy, natural regrowth.",
    icon: "Sparkles",
    category: "hair",
    image:
      "https://images.unsplash.com/photo-1560869713-7d0a29430803?w=800&q=85",
    benefits: [
      "Stimulates hair follicle activity and promotes regrowth",
      "Thickens existing hair and reduces shedding",
      "Non-surgical with no downtime",
      "Effective for male and female pattern baldness",
      "Improves scalp health and hair quality",
    ],
    whatToExpect:
      "Your treatment plan begins with a thorough scalp and hair analysis. PRP therapy involves drawing your blood, concentrating the platelets, and injecting them into the scalp. Mesotherapy delivers vitamins and minerals directly to hair follicles. Sessions are quick — typically 30-45 minutes.",
    recoveryTime:
      "No downtime. Some mild scalp tenderness for 24 hours post-injection. You can resume normal activities immediately. Results become visible after 3-6 months of regular sessions.",
    faqs: [
      {
        question: "How many hair treatment sessions are needed?",
        answer: "For optimal results, we recommend 3-6 sessions spaced 4-6 weeks apart. Maintenance sessions are recommended every 6-12 months after the initial course.",
      },
      {
        question: "Is hair restoration treatment painful?",
        answer: "Most patients experience minimal discomfort. A topical numbing cream is applied before PRP injections. The treatment is well-tolerated with most patients returning to work immediately.",
      },
      {
        question: "When will I see results?",
        answer: "Hair growth is gradual. Patients typically notice reduced shedding after 2-3 sessions, with visible thickening and regrowth appearing after 3-6 months.",
      },
      {
        question: "Can women with hair loss benefit from these treatments?",
        answer: "Absolutely. Our hair restoration treatments are highly effective for female pattern hair loss, postpartum hair thinning, and age-related volume loss.",
      },
    ],
  },
];

export function getServiceBySlug(slug: string): Service | undefined {
  return SERVICES.find((s) => s.slug === slug);
}

export function getServicesByCategory(category: ServiceCategory | "all"): Service[] {
  if (category === "all") return SERVICES;
  return SERVICES.filter((s) => s.category === category);
}

export const GALLERY_CATEGORIES = [
  { label: "All", value: "all" },
  { label: "Clinic", value: "clinic" },
  { label: "Doctor", value: "doctor" },
  { label: "Treatment Rooms", value: "treatment-rooms" },
  { label: "Before & After", value: "before-after" },
  { label: "Events", value: "events" },
] as const;

export type GalleryCategory = (typeof GALLERY_CATEGORIES)[number]["value"];

export interface GalleryImage {
  src: string;
  alt: string;
  category: GalleryCategory;
  width: number;
  height: number;
  title?: string;
}

export const GALLERY_IMAGES: GalleryImage[] = [
  {
    src: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=800&q=85",
    alt: "Dr. Shaista in the consultation room",
    category: "doctor",
    width: 600,
    height: 800,
    title: "Dr. Shaista — Consultant Dermatologist",
  },
  {
    src: "https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?w=800&q=85",
    alt: "Modern treatment room at Esthetik Care",
    category: "treatment-rooms",
    width: 800,
    height: 600,
    title: "State-of-the-Art Treatment Suite",
  },
  {
    src: "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?w=800&q=85",
    alt: "HydraFacial treatment in progress",
    category: "treatment-rooms",
    width: 800,
    height: 600,
    title: "HydraFacial Treatment Session",
  },
  {
    src: "https://images.unsplash.com/photo-1551601651-2a8555f1a136?w=800&q=85",
    alt: "Relaxing clinic ambiance",
    category: "clinic",
    width: 800,
    height: 600,
    title: "Luxury Clinic Ambiance",
  },
  {
    src: "https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?w=800&q=85",
    alt: "Before and after acne treatment results",
    category: "before-after",
    width: 800,
    height: 800,
    title: "Acne Treatment — Before & After",
  },
  {
    src: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=800&q=85",
    alt: "Dr. Shaista consultation",
    category: "doctor",
    width: 600,
    height: 750,
    title: "Personalized Consultation",
  },
  {
    src: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=800&q=85",
    alt: "Clinic reception area",
    category: "clinic",
    width: 800,
    height: 600,
    title: "Warm & Inviting Reception",
  },
  {
    src: "https://images.unsplash.com/photo-1579154204601-01588f351e67?w=800&q=85",
    alt: "Laser treatment in progress",
    category: "treatment-rooms",
    width: 800,
    height: 600,
    title: "Laser Hair Removal Session",
  },
  {
    src: "https://images.unsplash.com/photo-1551190822-a9333d879b1f?w=800&q=85",
    alt: "PRP treatment preparation",
    category: "treatment-rooms",
    width: 800,
    height: 600,
    title: "PRP Therapy Preparation",
  },
  {
    src: "https://images.unsplash.com/photo-1560869713-7d0a29430803?w=800&q=85",
    alt: "Hair consultation session",
    category: "doctor",
    width: 800,
    height: 600,
    title: "Hair Restoration Consultation",
  },
  {
    src: "https://images.unsplash.com/photo-1615460549969-36fa19521c4f?w=800&q=85",
    alt: "Chemical peel procedure",
    category: "treatment-rooms",
    width: 600,
    height: 800,
    title: "Chemical Peel Treatment",
  },
  {
    src: "https://images.unsplash.com/photo-1540555700478-4be289fbec6d?w=800&q=85",
    alt: "Clinic event and workshop",
    category: "events",
    width: 800,
    height: 600,
    title: "Skincare Awareness Workshop",
  },
  {
    src: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=800&q=85",
    alt: "Before and after skin rejuvenation",
    category: "before-after",
    width: 800,
    height: 800,
    title: "Skin Rejuvenation — Before & After",
  },
  {
    src: "https://images.unsplash.com/photo-1598256989800-fe5f95da9787?w=800&q=85",
    alt: "Clinic exterior facade",
    category: "clinic",
    width: 800,
    height: 600,
    title: "Esthetik Care — Clinic Entrance",
  },
];

export function getGalleryByCategory(category: GalleryCategory | "all"): GalleryImage[] {
  if (category === "all") return GALLERY_IMAGES;
  return GALLERY_IMAGES.filter((img) => img.category === category);
}

export const BUSINESS_HOURS = [
  { day: "Monday - Saturday", hours: "10:00 AM – 7:00 PM" },
  { day: "Sunday", hours: "Closed" },
] as const;

export const FAQ_DATA: { question: string; answer: string }[] = [
  {
    question: "How do I book an appointment at Esthetik Care?",
    answer:
      "Booking is easy. You can call us directly at +919906650747, send a message on WhatsApp, or use our online booking form on the website. We recommend booking at least 2-3 days in advance, especially for popular slots on weekends.",
  },
  {
    question: "What is the price range for treatments?",
    answer:
      "Treatment costs vary depending on the procedure, area size, and number of sessions required. Consultation fees start at ₹500, which is adjustable against your first treatment. We provide a detailed, transparent quote during your initial consultation with no hidden charges. Payment plans are available for multi-session packages.",
  },
  {
    question: "How long does recovery take after a treatment?",
    answer:
      "Recovery times vary by treatment. Non-invasive procedures like HydraFacial have zero downtime. Chemical peels may involve 1-7 days of peeling depending on depth. Laser treatments have minimal redness for a few hours. Dr. Shaista will discuss expected recovery and aftercare during your consultation, tailored to your specific treatment plan.",
  },
  {
    question: "Can I walk in without an appointment?",
    answer:
      "While we welcome walk-ins for basic consultations, we strongly recommend scheduling an appointment to ensure Dr. Shaista can dedicate sufficient time to your concerns. Walk-in availability depends on the day's schedule. For any clinical treatment beyond a consultation, an appointment is required.",
  },
  {
    question: "What payment methods do you accept?",
    answer:
      "We accept cash, all major credit and debit cards, UPI (Google Pay, PhonePe, Paytm), and net banking. For multi-session treatment packages, we offer convenient installment plans to make your care more affordable.",
  },
  {
    question: "What aftercare is required post-treatment?",
    answer:
      "Aftercare depends on your specific treatment. Common recommendations include avoiding direct sun exposure, using a broad-spectrum sunscreen (SPF 50+), gentle cleansing, and avoiding harsh skincare products for a few days. Dr. Shaista provides a personalized aftercare sheet after every treatment. We also follow up to ensure your recovery is on track.",
  },
  {
    question: "Are consultations free?",
    answer:
      "Initial consultations at Esthetik Care are charged at ₹500, which is fully adjustable against your first treatment. This allows us to invest adequate time in understanding your concerns, assessing your skin, and creating a personalized treatment plan. Follow-up consultations within 30 days of a treatment are complimentary.",
  },
  {
    question: "How many sessions will I need?",
    answer:
      "The number of sessions depends on the treatment and your individual goals. For example, laser hair removal typically requires 6-8 sessions, while HydraFacial shows immediate results with monthly maintenance recommended. During your consultation, Dr. Shaista will provide a clear estimate of the number of sessions needed and the expected timeline.",
  },
  {
    question: "Is there any age restriction for treatments?",
    answer:
      "Most treatments are suitable for adults aged 18 and above. Some skincare treatments may be appropriate for younger patients with specific concerns like acne, always with parental consent for minors under 18. Dr. Shaista assesses each patient individually to determine the most suitable and safe treatment options.",
  },
  {
    question: "Do you treat male patients?",
    answer:
      "Absolutely. Esthetik Care welcomes both male and female patients. We offer a range of treatments specifically tailored to men's skincare needs, including acne treatment, laser hair removal, anti-aging treatments, and hair restoration. Your comfort and privacy are our priority.",
  },
];

export interface Testimonial {
  name: string;
  rating: number;
  quote: string;
  photo?: string;
  location?: string;
  treatment?: string;
}

export const TESTIMONIALS: Testimonial[] = [
  {
    name: "Fatima Khan",
    rating: 5,
    quote:
      "I had been struggling with acne for years until I visited Esthetik Care. Dr. Shaista's personalized treatment plan transformed my skin in just three months. I've never felt more confident without makeup.",
    location: "Srinagar",
    treatment: "Acne Treatment",
  },
  {
    name: "Aisha Mir",
    rating: 5,
    quote:
      "The HydraFacial experience at Esthetik Care is absolutely divine. My skin glowed for weeks after just one session. The clinic is immaculate and the staff makes you feel truly pampered.",
    location: "Lal Bazar",
    treatment: "HydraFacial",
  },
  {
    name: "Zara Hussain",
    rating: 5,
    quote:
      "After my laser hair removal sessions, I no longer dread summers. The results are incredible — smooth, hair-free skin with no irritation. Dr. Shaista makes you feel completely at ease.",
    location: "Rajbagh",
    treatment: "Laser Hair Removal",
  },
  {
    name: "Meera Sharma",
    rating: 5,
    quote:
      "I was nervous about getting anti-aging injections, but Dr. Shaista explained everything thoroughly and the results look so natural. Friends keep asking what my skincare secret is!",
    location: "Jammu",
    treatment: "Anti-Aging",
  },
  {
    name: "Priya Wani",
    rating: 5,
    quote:
      "PRP therapy at Esthetik Care has been life-changing for my hair. After months of worrying about thinning hair, I can finally see real regrowth. The care and attention here is unmatched.",
    location: "Soura",
    treatment: "PRP Therapy",
  },
  {
    name: "Neha Bhat",
    rating: 5,
    quote:
      "The chemical peel transformed my skin texture and faded dark spots I'd had for years. Dr. Shaista recommended the perfect peel strength for my skin type, and the recovery was smoother than expected.",
    location: "Bemina",
    treatment: "Chemical Peel",
  },
  {
    name: "Sana Lone",
    rating: 5,
    quote:
      "From the moment I walked in, I knew I was in good hands. The consultation was thorough, the treatment was painless, and the results speak for themselves. Esthetik Care is truly world-class.",
    location: "Barzulla",
    treatment: "Skin Rejuvenation",
  },
  {
    name: "Rukhsar Ahmad",
    rating: 5,
    quote:
      "My hair was falling excessively after postpartum. Dr. Shaista's hair treatment program stopped the shedding and new growth is visible. I'm so grateful to have found this place in Srinagar.",
    location: "Nowshera",
    treatment: "Hair Treatment",
  },
];

export const CLINIC_RATING = {
  average: 4.9,
  total: 500,
  label: "Google Reviews",
} as const;

export const DOCTOR_INFO = {
  name: "Dr. Shaista",
  credentials: "MBBS, MD (Dermatology)",
  fullCredentials: "MBBS, MD (Dermatology, Venerology & Leprosy)",
  role: "Consultant Dermatologist & Aesthetic Physician",
  shortBio:
    "With over a decade of experience, Dr. Shaista is a board-certified dermatologist passionate about combining medical science with aesthetic artistry. She believes every patient deserves personalised, evidence-based skincare that enhances natural beauty without compromising skin health.",
  fullBio:
    "Dr. Shaista is a highly skilled dermatologist and aesthetic physician practicing in Srinagar, Jammu and Kashmir. With an MD in Dermatology, Venerology & Leprosy, she brings extensive clinical expertise and a deep understanding of skin biology to every consultation. Her journey in medicine began with a passion for healing, which evolved into a specialised pursuit of aesthetic dermatology — where science meets artistry. Dr. Shaista has trained at leading institutions and stays current with global advances in dermatological care. She founded Esthetik Care with a singular vision: to offer world-class aesthetic treatments in a warm, compassionate, and luxury setting. Her approach combines rigorous medical training with an artistic eye, ensuring results that are both natural and transformative. She specialises in medical and cosmetic dermatology, laser therapy, anti-aging treatments, and advanced facial rejuvenation.",
  stats: [
    { label: "Years Experience", value: 12, suffix: "+" },
    { label: "Patients Treated", value: 8500, suffix: "+" },
    { label: "Treatments Offered", value: 50, suffix: "+" },
    { label: "Patient Rating", value: 4.9, suffix: "/5" },
  ] as const,
  qualifications: [
    {
      title: "MD in Dermatology",
      institution: "Government Medical College, Srinagar",
      year: "2014",
    },
    {
      title: "MBBS",
      institution: "Sher-i-Kashmir Institute of Medical Sciences",
      year: "2010",
    },
    {
      title: "Fellowship in Aesthetic Medicine",
      institution: "American Academy of Aesthetic Medicine",
      year: "2016",
    },
    {
      title: "Advanced Laser Training",
      institution: "International Society of Dermatology",
      year: "2018",
    },
  ] as const,
  certifications: [
    "Board Certified — Indian Association of Dermatologists",
    "Certified Aesthetic Medicine Practitioner — AAAM",
    "Advanced Cardiac Life Support (ACLS)",
    "Member — International Society of Dermatology",
  ] as const,
  philosophy: {
    mission:
      "To provide gold-standard aesthetic care that empowers individuals to look and feel their best, using the latest medical advancements in a compassionate, patient-first environment.",
    vision:
      "To be Kashmir's most trusted destination for advanced dermatological and aesthetic care, setting benchmarks for quality, safety, and patient satisfaction.",
    values: [
      {
        title: "Excellence",
        description:
          "We pursue the highest standards in every treatment, continuously upgrading our skills and technology.",
      },
      {
        title: "Compassion",
        description:
          "Every patient is treated with empathy, respect, and individualized attention.",
      },
      {
        title: "Integrity",
        description:
          "We recommend only what's truly needed, with full transparency on outcomes, risks, and costs.",
      },
      {
        title: "Innovation",
        description:
          "We embrace cutting-edge techniques and evidence-based protocols for superior results.",
      },
    ] as const,
  },
  journey: [
    {
      year: "2010",
      title: "MBBS Graduation",
      description:
        "Graduated from SKIMS, Srinagar, laying the foundation for a career in medicine.",
    },
    {
      year: "2014",
      title: "MD in Dermatology",
      description:
        "Completed post-graduate specialization in Dermatology at GMC Srinagar.",
    },
    {
      year: "2016",
      title: "Aesthetic Medicine Fellowship",
      description:
        "Earned fellowship from the American Academy of Aesthetic Medicine, mastering advanced aesthetic techniques.",
    },
    {
      year: "2018",
      title: "Advanced Laser Certification",
      description:
        "Trained in cutting-edge laser technologies for skin rejuvenation, hair removal, and pigmentation.",
    },
    {
      year: "2020",
      title: "Founded Esthetik Care",
      description:
        "Opened Esthetik Care in Srinagar to bring world-class aesthetic dermatology to Kashmir.",
    },
    {
      year: "2024",
      title: "5000+ Patients Served",
      description:
        "Continuing to expand services and help patients achieve radiant, healthy skin.",
    },
  ] as const,
} as const;
