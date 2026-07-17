import {
  FaStar,
  FaUsers,
  FaRegClock,
  FaBroom,
  FaWarehouse,
  FaTruckMoving,
  FaPeopleCarry,
  FaClipboardCheck,
  FaPhoneAlt,
  FaUserCheck,
  FaTools,
  FaHandshake,
  FaClock,
  FaShieldAlt,
  FaRupeeSign,
  FaMapMarkerAlt,
} from "react-icons/fa";
import { HiBadgeCheck } from "react-icons/hi";
import { MdWorkHistory } from "react-icons/md";
import { BsChatQuoteFill } from "react-icons/bs";

export const socials = {
  instagram_url: "https://www.instagram.com/educated_labour_amravati/",
  instagram_handle: "@educated_labour_amravati",
  whatsapp: "8446496766",
};

export const data = {
  header: {
    title: "Educated Labour",
    address: "Amravati, Maharashtra",
    instagram_url: socials.instagram_url,
  },

  hero: {
    badge: {
      primary: "Available for Genuine Daily Work",
      secondary: "Solo Freelancer",
    },
    heading: {
      first: "Your Trusted ",
      firstGreen: "Freelance ",
      second: "Helping Hand in ",
      secondGreen: "Amravati ",
    },
    description:
      "I am a sincere and reliable solo freelancer based in Amravati. Need help with household work, office assistance, events, technical tasks, loading, cleaning, or any general labour? I'm available and ready to help you personally.",
    buttons: {
      primary: {
        href: "#contact",
        text: "Hire Me",
      },
      secondary: {
        href: "#services",
        text: "See What I Do",
      },
    },
  },

  services: {
    badge: "My Services",
    heading: "Reliable Hands for Every Kind of Work",
    description:
      "As a solo freelancer, I personally handle various labour and support work with honesty and dedication.",
  },

  process: {
    badge: "How It Works",
    heading: "Hiring Me Is Simple & Transparent",
    description:
      "From your first message to completion of work, everything is direct, clear and fast.",
  },

  whyChoose: {
    badge: "Why Hire Me",
    heading: "Why People Trust Me in Amravati",
    description:
      "I focus on sincerity, hard work, and completing the job properly so you don't have to worry.",
  },

  cta: {
    badge: "Ready to Get Help?",
    heading: "Need a Reliable Helping Hand?",
    description:
      "I'm available for household help, cleaning, loading, events, warehouse work, shifting, and more. Contact me directly.",
    buttons: {
      primary: {
        href: "https://wa.link/ezd3wr",
        text: "Whatsapp Me",
      },
      secondary: {
        href: socials.instagram_url,
        text: "Instagram",
      },
    },
  },

  faq: {
    badge: "Frequently Asked Questions",
    heading: "Got Questions? I'm Here to Answer",
    description: "Common questions people ask before hiring me for work.",
  },

  footer: {
    title: "Educated Labour",
    address: "Amravati, Maharashtra",
    description:
      "Solo freelancer providing reliable personal labour services — cleaning, loading, shifting, events, household help, warehouse work and more across Amravati and nearby areas.",
  },
};

export const navLinks = [
  {
    id: 1,
    title: "Home",
    href: "#",
  },
  {
    id: 2,
    title: "Services",
    href: "#services",
  },
  {
    id: 3,
    title: "About",
    href: "#about",
  },
  {
    id: 4,
    title: "FAQ",
    href: "#faq",
  },
  {
    id: 5,
    title: "Contact",
    href: "#contact",
  },
];

export const stats = [
  {
    value: "100%",
    label: "Personal Service",
  },
  {
    value: "Fast",
    label: "Quick Response",
  },
  {
    value: "Reliable",
    label: "Dedicated Worker",
  },
];

export const heroImageCards = [
  {
    key: 1,
    position: "-top-32 lg:-top-20 left-6",
    h3: "4.9 Rating",
    p: "Trusted by Clients",
    icon: FaStar,
    iconBg: "bg-yellow-400/15",
    iconColor: "text-yellow-400",
  },

  {
    key: 2,
    position: "-top-24 lg:-top-20 -right-6 lg:-right-1",
    h3: "Solo",
    p: "One Dedicated Person",
    icon: FaUsers,
    iconBg: "bg-primary/15",
    iconColor: "text-primary",
  },

  {
    key: 3,
    position: "top-0 lg:top-16 -right-6 lg:-right-8",
    h3: "15 Min",
    p: "Average Response",
    icon: FaRegClock,
    iconBg: "bg-primary/15",
    iconColor: "text-primary",
  },

  {
    key: 4,
    position: "bottom-40 -left-6",
    h3: "Verified",
    p: "Background Checked",
    icon: HiBadgeCheck,
    iconBg: "bg-primary/15",
    iconColor: "text-primary",
  },

  {
    key: 5,
    position: "-bottom-24 lg:-bottom-5 -right-6 lg:right-0",
    h3: "New & Ready",
    p: "Fresh & Motivated",
    icon: MdWorkHistory,
    iconBg: "bg-primary/15",
    iconColor: "text-primary",
  },

  {
    key: 6,
    position: "-bottom-16 left-0",
    h3: "100%",
    p: "Personal Service",
    icon: BsChatQuoteFill,
    iconBg: "bg-primary/15",
    iconColor: "text-primary",
  },
];

export const services = [
  {
    id: 1,
    icon: FaTools,
    title: "Computer & Digital Work",
    description:
      "Website development, landing pages, React.js, HTML/CSS/JS, data entry, MS Excel, PowerPoint, PDF editing, email management, internet research, and AI tools assistance.",
  },

  {
    id: 2,
    icon: FaClipboardCheck,
    title: "Shop & Office Assistance",
    description:
      "Shop helper, office assistant, billing, cash counter, stock management, file organization, customer support, and general administrative help.",
  },

  {
    id: 3,
    icon: FaBroom,
    title: "Household Help",
    description:
      "House cleaning, kitchen cleaning, washing utensils & clothes, home organization, grocery shopping, and general household support.",
  },

  {
    id: 4,
    icon: FaTruckMoving,
    title: "Loading, Shifting & Labour",
    description:
      "Loading & unloading, house shifting, furniture moving, packing/unpacking, warehouse support, and heavy lifting work.",
  },

  {
    id: 5,
    icon: FaPeopleCarry,
    title: "Event & Promotion Support",
    description:
      "Event setup, exhibition help, stall management, promotional activities, guest management, photography/vlog assistance, and outdoor events.",
  },

  {
    id: 6,
    icon: FaWarehouse,
    title: "Agriculture & Delivery Work",
    description:
      "Farm labour, crop monitoring, garden maintenance (using my B.Sc. Agriculture background), parcel delivery, local errands, and general helper work.",
  },
];

export const processSteps = [
  {
    id: 1,
    icon: FaPhoneAlt,
    title: "Message Me",
    description:
      "Send me a message on WhatsApp or Instagram at least one day before. Tell me the work details, budget, date, and time.",
  },

  {
    id: 2,
    icon: FaUserCheck,
    title: "Discuss Details",
    description:
      "We will quickly discuss the exact work, location, and expectations so everything is clear.",
  },

  {
    id: 3,
    icon: FaHandshake,
    title: "I Reach On Time",
    description:
      "I will arrive at your location on the agreed date and time, ready to work.",
  },

  {
    id: 4,
    icon: FaClipboardCheck,
    title: "Work Completed",
    description:
      "I complete the work sincerely and professionally. You pay only after satisfaction.",
  },
];

export const whyChooseData = [
  {
    id: 1,
    icon: FaUserCheck,
    title: "One Dedicated Person",
    description: "You deal directly with me — no middlemen or agency.",
  },

  {
    id: 2,
    icon: FaClock,
    title: "Quick Response",
    description: "I usually reply fast and try to reach as soon as possible.",
  },

  {
    id: 3,
    icon: FaHandshake,
    title: "Sincere & Hardworking",
    description:
      "I take full responsibility and work with honesty and dedication.",
  },

  {
    id: 4,
    icon: FaShieldAlt,
    title: "Reliable & Safe",
    description: "Local person with good conduct and trusted by clients.",
  },

  {
    id: 5,
    icon: FaRupeeSign,
    title: "Fair & Transparent Pricing",
    description:
      "Clear rates with no hidden charges. Pay only after work is done.",
  },

  {
    id: 6,
    icon: FaTools,
    title: "Multi-Skilled",
    description: "I can handle digital work, labour, household help, and more.",
  },

  {
    id: 7,
    icon: FaPhoneAlt,
    title: "Easy to Book",
    description:
      "Just message me on WhatsApp or Instagram with your requirement.",
  },

  {
    id: 8,
    icon: FaMapMarkerAlt,
    title: "Local in Amravati",
    description: "Quick availability in Amravati and nearby areas.",
  },
];

export const faqData = [
  {
    id: 1,
    question: "What kind of work can I hire you for?",
    answer:
      "You can hire me for a wide variety of genuine work including household help, shop assistance, office support, computer work, website development, data entry, camera handling, event assistance, loading & unloading, farm work and many other practical tasks.",
  },

  {
    id: 2,
    question: "Do you work alone or do you have a team?",
    answer:
      "I work personally on every assignment. This is not a labour agency or manpower service. When you hire me, you are hiring me directly.",
  },

  {
    id: 3,
    question: "Can I hire you for just a few hours or one day?",
    answer:
      "Yes. Depending on my availability, you can hire me for a few hours, a single day, weekends or short-term work.",
  },

  {
    id: 4,
    question: "Which areas do you work in?",
    answer:
      "I am based in Amravati and generally work across Amravati city and nearby areas. If you're outside the city, feel free to contact me to check my availability.",
  },

  {
    id: 5,
    question: "Do you only do physical labour?",
    answer:
      "No. Along with physical work, I also help with computer work, website development, MS Office, data entry, online tasks, photography assistance and camera handling.",
  },

  {
    id: 6,
    question: "How do I book your service?",
    answer:
      "Simply call me, send a WhatsApp message or contact me on Instagram. Tell me what work you need, where it's located and when you need the help.",
  },

  {
    id: 7,
    question: "How much do you charge?",
    answer:
      "Charges depend on the type of work, duration, difficulty and location. Contact me with your requirements and I'll provide a fair price before starting the work.",
  },

  {
    id: 8,
    question: "What if my work is not listed on your website?",
    answer:
      "That's completely fine. If it's genuine work and I have the required skills, I'll honestly let you know and do my best to help.",
  },

  {
    id: 9,
    question: "Can businesses, shops and offices hire you?",
    answer:
      "Yes. I regularly help shop owners, offices, event organizers, startups, small businesses and individuals who need a reliable extra helping hand.",
  },

  {
    id: 10,
    question: "Why should I hire you instead of an agency?",
    answer:
      "When you hire me, you deal directly with the person doing the work. There are no middlemen, no confusion and no last-minute worker changes. I personally take responsibility for completing the work honestly, carefully and on time.",
  },
];
