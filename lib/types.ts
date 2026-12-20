export const SITE_URL = "https://www.apexsolutionhub.com";
export const CONTACT_URL = "https://www.apexsolutionhub.com/Contact";

export const PRODUCT_CATEGORIES = [
  "Healthcare",
  "Education",
  "Retail and POS",
  "Hospitality",
  "Manufacturing",
  "Logistics",
  "Finance and Accounting",
  "Human Resources",
  "Real Estate",
  "Agriculture",
  "Pharmacy",
  "Construction",
  "Government",
  "IT Infrastructure",
  "Security and Surveillance",
  "Wholesale and Distribution",
  "Banking and Microfinance",
  "Nonprofit and NGO",
  "Transport and Fleet",
  "Insurance",
  "Automotive",
  "Travel and Tourism",
  "Energy and Utilities",
  "Legal",
  "E-commerce",
  "Food and Beverage",
  "Fitness and Wellness",
  "General Business",
] as const;

export type ProductCategory = (typeof PRODUCT_CATEGORIES)[number] | string;

export type Product = {
  id: number;
  name: string;
  slug: string;
  description: string;
  category: string;
  image_url: string;
  is_admin_only: boolean;
  is_link_accessible: boolean;
  project_link: string;
  portfolio_slug: string | null;
  created_at: string;
  updated_at: string;
};

export type PortfolioFeature = {
  title: string;
  description: string;
};

export type Portfolio = {
  id: number;
  product: Product;
  headline: string;
  tagline: string;
  overview: string;
  features: PortfolioFeature[];
  gallery: string[];
  cta_label: string;
  updated_at: string;
};

export type ProductPayload = {
  name: string;
  description: string;
  category: string;
  image_url: string;
  is_admin_only: boolean;
  is_link_accessible: boolean;
  project_link: string;
};

export type PortfolioPayload = {
  headline: string;
  tagline: string;
  overview: string;
  features: PortfolioFeature[];
  gallery: string[];
  cta_label: string;
};

export function getProductActionUrl(product: Product) {
  if (product.is_link_accessible && product.project_link) {
    return product.project_link;
  }
  return CONTACT_URL;
}

export function getProductActionLabel(product: Product) {
  return product.is_link_accessible && product.project_link
    ? "Open product"
    : "Contact Apex";
}
