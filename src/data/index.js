import { FaStar, FaUsers, FaRegClock } from "react-icons/fa";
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
