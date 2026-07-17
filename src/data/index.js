import {
  FaStar,
  FaUsers,
  FaRegClock,
  FaBroom,
  FaWarehouse,
  FaTruckMoving,
  FaPeopleCarry,
  FaBullhorn,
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

export const data = {
  header: {
    title: "Educated Labour",
    address: "Amravati, Maharashtra",
    instagram_url: "https://www.instagram.com/educated_labour_amravati/",
  },
  hero: {
    badge: {
      primary: "Available for Daily Work",
      secondary: "Trustworthy & Sincere",
    },
    heading: {
      first: "Your Trusted ",
      firstGreen: "Freelance ",
      second: "Helping Hand in ",
      secondGreen: "Amravati ",
    },
    description:
      "Need someone reliable for household help, office work, events, technical assistance or labour? I am here to help.",
    buttons: {
      primary: {
        href: "#contact",
        text: "Hire Me",
      },
      secondary: {
        href: "#services",
        text: "Explore Services",
      },
    },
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
    value: "500+",
    label: "Happy Clients",
  },
  {
    value: "24/7",
    label: "Quick Support",
  },
  {
    value: "100%",
    label: "Verified Labour",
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
    h3: "150+ Workers",
    p: "Ready Every Day",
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
    h3: "8+ Years",
    p: "Industry Experience",
    icon: MdWorkHistory,
    iconBg: "bg-primary/15",
    iconColor: "text-primary",
  },

  {
    key: 6,
    position: "-bottom-16 left-0",
    h3: "500+ Reviews",
    p: "Satisfied Customers",
    icon: BsChatQuoteFill,
    iconBg: "bg-primary/15",
    iconColor: "text-primary",
  },
];

export const services = [
  {
    id: 1,
    icon: FaBroom,
    title: "Cleaning Services",
    description:
      "Professional cleaning staff for homes, offices, commercial spaces and events.",
  },

  {
    id: 2,
    icon: FaWarehouse,
    title: "Warehouse Labour",
    description:
      "Reliable manpower for loading, unloading, packaging and warehouse operations.",
  },

  {
    id: 3,
    icon: FaTruckMoving,
    title: "Loading & Shifting",
    description:
      "Safe and efficient labour for relocation, transportation and heavy lifting.",
  },

  {
    id: 4,
    icon: FaPeopleCarry,
    title: "Exhibition Staff",
    description:
      "Skilled workers for exhibitions, trade shows, stalls and promotional events.",
  },

  {
    id: 5,
    icon: FaBullhorn,
    title: "Marketing Team",
    description:
      "Experienced promoters and marketing staff to help grow your business.",
  },

  {
    id: 6,
    icon: FaClipboardCheck,
    title: "Event Support",
    description:
      "Complete workforce for corporate events, functions and public gatherings.",
  },
];

export const processSteps = [
  {
    id: 1,
    icon: FaPhoneAlt,
    title: "Contact Us",
    description:
      "Call, WhatsApp or Instagram us with your manpower requirement.",
  },

  {
    id: 2,
    icon: FaUserCheck,
    title: "Requirement Discussion",
    description: "We understand your work, location, workforce and schedule.",
  },

  {
    id: 3,
    icon: FaTools,
    title: "Labour Assignment",
    description: "Verified workers are assigned according to your requirement.",
  },

  {
    id: 4,
    icon: FaHandshake,
    title: "Work Completed",
    description: "Our team completes the work professionally and on time.",
  },
];

export const whyChooseData = [
  {
    id: 1,
    icon: FaUserCheck,
    title: "Verified Workforce",
    description: "Background checked and reliable labour.",
  },

  {
    id: 2,
    icon: FaClock,
    title: "Quick Response",
    description: "Fast confirmation and workforce deployment.",
  },

  {
    id: 3,
    icon: FaHandshake,
    title: "Professional Service",
    description: "Disciplined workers for every assignment.",
  },

  {
    id: 4,
    icon: FaShieldAlt,
    title: "Trusted & Safe",
    description: "Dependable manpower for every project.",
  },

  {
    id: 5,
    icon: FaRupeeSign,
    title: "Affordable Pricing",
    description: "Transparent pricing with no hidden charges.",
  },

  {
    id: 6,
    icon: FaUsers,
    title: "Skilled Team",
    description: "Experienced workforce for multiple industries.",
  },

  {
    id: 7,
    icon: FaPhoneAlt,
    title: "Easy Booking",
    description: "Book through call, WhatsApp or Instagram.",
  },

  {
    id: 8,
    icon: FaMapMarkerAlt,
    title: "Local Availability",
    description: "Serving Amravati and nearby locations.",
  },
];

export const faqData = [
  {
    id: 1,
    question: "What types of labour services do you provide?",
    answer:
      "We provide manpower for cleaning, warehouse work, exhibitions, events, loading & unloading, shifting and general labour requirements.",
  },

  {
    id: 2,
    question: "Which locations do you serve?",
    answer:
      "We primarily serve Amravati and nearby areas. Contact us for availability in your location.",
  },

  {
    id: 3,
    question: "Can I hire workers for a single day?",
    answer:
      "Yes. You can hire labour for a few hours, a single day or long-term projects depending on your requirement.",
  },

  {
    id: 4,
    question: "How quickly can workers reach my location?",
    answer:
      "Depending on availability and location, we try to arrange workers as quickly as possible, often on the same day.",
  },

  {
    id: 5,
    question: "How can I book your service?",
    answer:
      "Simply call us, send a WhatsApp message or contact us through Instagram with your requirements.",
  },

  {
    id: 6,
    question: "What are your charges?",
    answer:
      "Pricing depends on the type of work, number of workers and duration. Contact us for a customized quote.",
  },
];
