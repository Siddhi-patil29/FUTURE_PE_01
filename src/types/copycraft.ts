export type BusinessCategory =
  | 'Salon'
  | 'Cafe'
  | 'Restaurant'
  | 'Healthcare Clinic'
  | 'Digital Marketing Agency'
  | 'Fitness Centre'
  | 'Automobile Service Centre'
  | 'Retail Store'
  | 'Educational Institute'
  | 'Other';

export type WritingTone =
  | 'Friendly'
  | 'Professional'
  | 'Confident'
  | 'Elegant'
  | 'Conversational'
  | 'Persuasive';

export type ContentSectionKey =
  | 'homepage'
  | 'about'
  | 'services'
  | 'whyChooseUs'
  | 'cta';

export type ContentSelectionOption =
  | 'Homepage'
  | 'About Us'
  | 'Services'
  | 'Why Choose Us'
  | 'Trust-building content'
  | 'CTA sections'
  | 'Complete Website Copy';

export interface BusinessInput {
  businessName: string;
  category: BusinessCategory;
  location: string;
  description: string;
  services: string;
  targetCustomers: string;
  usp: string;
  strengths: string;
  tone: WritingTone;
  contentSelection: ContentSelectionOption[];
}

export interface GeneratedCopy {
  homepage: string;
  about: string;
  services: string;
  whyChooseUs: string;
  cta: string;
}

export interface GenerationHistoryItem {
  id: string;
  timestamp: number;
  businessName: string;
  category: BusinessCategory;
  tone: WritingTone;
  copy: GeneratedCopy;
}
