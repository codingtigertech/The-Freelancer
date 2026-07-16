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
} from "react-icons/fa";
import { HiBadgeCheck } from "react-icons/hi";
import { MdWorkHistory } from "react-icons/md";
import { BsChatQuoteFill } from "react-icons/bs";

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
    position: "-top-6 left-6",
    h3: "4.9 Rating",
    p: "Trusted by Clients",
    icon: FaStar,
    iconBg: "bg-yellow-400/15",
    iconColor: "text-yellow-400",
  },

  {
    key: 2,
    position: "top-0 -right-10",
    h3: "150+ Workers",
    p: "Ready Every Day",
    icon: FaUsers,
    iconBg: "bg-primary/15",
    iconColor: "text-primary",
  },

  {
    key: 3,
    position: "top-[48%] -right-8",
    h3: "15 Min",
    p: "Average Response",
    icon: FaRegClock,
    iconBg: "bg-primary/15",
    iconColor: "text-primary",
  },

  {
    key: 4,
    position: "bottom-10 -left-8",
    h3: "Verified",
    p: "Background Checked",
    icon: HiBadgeCheck,
    iconBg: "bg-primary/15",
    iconColor: "text-primary",
  },

  {
    key: 5,
    position: "-bottom-5 right-0",
    h3: "8+ Years",
    p: "Industry Experience",
    icon: MdWorkHistory,
    iconBg: "bg-primary/15",
    iconColor: "text-primary",
  },

  {
    key: 6,
    position: "left-1/2 -translate-x-1/2 -bottom-28",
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