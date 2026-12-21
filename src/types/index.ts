export type DesignType = "our-design" | "customised";

export type ServiceCategorySlug =
  | "3d-printing"
  | "cup-bottle-printing"
  | "photo-frames"
  | "wooden-products";

export interface Product {
  id: string;
  slug: string;
  name: string;
  shortDescription: string;
  description: string;
  designType: DesignType;
  serviceCategory: ServiceCategorySlug;
  subCategory: string;
  startingPrice: string;
  image: string;
  gallery?: string[];
  tags: string[];
  dimensions?: string;
  material?: string;
  leadTime?: string;
  featured?: boolean;
  popular?: boolean;
}

export interface ServiceSubItem {
  id: string;
  title: string;
  description: string;
  image: string;
  designType: DesignType | "both";
  startingPrice: string;
  highlights: string[];
}

export interface ServiceCategory {
  slug: ServiceCategorySlug;
  index: string;
  title: string;
  shortTitle: string;
  tagline: string;
  description: string;
  heroImage: string;
  accentLabel: string;
  hasDesignSplit?: boolean;
  items: ServiceSubItem[];
  craftSpecs: { label: string; value: string }[];
}

export interface EquipmentItem {
  id: string;
  brand: "CREALITY" | "ELEGOO";
  model: string;
  category: string;
  role: string;
  description: string;
  image: string;
  featuredSpec: string;
  specs: {
    label: string;
    value: string;
  }[];
  applications: string[];
  status: string;
}

export interface BrandProfile {
  name: "CREALITY" | "ELEGOO";
  origin: string;
  specialty: string;
  description: string;
  highlightStat: string;
  highlightLabel: string;
}

export interface OrderFormState {
  customerName: string;
  contactInfo: string;
  serviceCategory: ServiceCategorySlug | "";
  productName: string;
  designType: DesignType;
  description: string;
  quantity: number;
  referenceImageName: string | null;
  referenceImagePreview: string | null;
}
