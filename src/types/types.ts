export interface NavigationMenuProps {
  name: string;
  href: string;
  subTitles?: string[];
}
export interface PropertyTypesType {
  label: string;
  value: string;
}
export interface PriceRangeType {
  label: string;
  value: string;
}

export interface PropertyProps {
  id: number;
  title: string;
  location: string;
  province: string;
  district: string;
  ward: number;
  latitude: number;
  longitude: number;
  roadName: string;
  imageSource: string[];
  description: string;
  price: number;
  negotiable: boolean;
  priceUnit: string;
  area: string;
  propertyType: string;
  category: string;
  listingType: string;
  ownerType: string;
  ownershipType: string;
  landOwnershipCertificate: boolean; // has lalpurja
  furnishedStatus: string;
  facingDirection: string;
  facilities: string[];
  nearbyLandmarks: string[];
  contactNumber: string;
  status: string;
  verified: boolean;
  views: number;
  createdAt: string;
  updatedAt: string;
  roadAccessWidth: string; // “road ko chaudaai”
  roadType: string; // paved, gravel, mud
  buildingAge: string; // for houses
  floors: number; // number of floors
  bedrooms: number;
  bathrooms: number;
  kitchens: number;
  parkingSpaces: number;
  paymentMode: string[];
  monthlyRent: number; // if listingType = "rent"
  depositAmount: number; // for rental properties
  videoTour: string; // video link if they have
  floorPlanImages: string[]; // image for floor plan if they have
  ownerImage?: string;
  ownerName?: string;
  widthOfLand?: string;
  lengthOfLand?: string;
}
