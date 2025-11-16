import { NavigationMenuProps } from "@/types/types";

export const brandName = "hamro property";
export const companyEmail = "support@hamroproperty.com";
export const companyMobileNumber = "+977-9818014859";
export const companyAddress = "123 jhiljhile, jhapa, nepal";
export const menus: NavigationMenuProps[] = [
  {
    name: "news feed",
    href: "/",
  },
  { name: "How it works", href: "/services" },
  { name: "Contact", href: "/contact" },
];
export const propertyTypes = [
  { label: "All", value: "all" },
  { label: "Land", value: "land" },
  { label: "Residential", value: "residential" },
  { label: "Commercial", value: "commercial" },
  { label: "Industrial", value: "industrial" },
];
export const priceRanges = [
  { label: "All", value: "all" },
  { label: "Less than 10,00,000", value: "0-10Lakh" },
  { label: "10,00,000-50,00,000", value: "10lakh-50lakh" },
  { label: "50,00,000-1,00,00,000", value: "50lakh-1cr" },
  { label: "More than 1,00,00,000", value: "1cr+" },
];
export const minPriceLimit = 0;
export const maxPriceLimit = 100000000; // 1 crore
export const steps = 10000;
export const currencySymbol = "₨";
export const bedrooms = ["All", "1", "2", "3", "4", "5+"];
export const acreages = ["All", "1-5", "5-10", "10-20", "20+"];
export const regExPatternEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
export const user = {
  name: "nishant khadka",
  emailAddress: "khadkan73@gmail.com",
};
export const bookingTimePeriod = [
  "09:00am-10:00am",
  "10:00am-11:00am",
  "11:00am-12:00am",
  "12:00am-13:00am",
  "13:00am-14:00am",
  "14:00am-15:00am",
  "15:00am-16:00am",
  "16:00am-17:00am",
  "17:00am-18:00am",
];
