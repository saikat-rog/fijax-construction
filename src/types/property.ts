export interface PropertyPrice {
  amount: number;
  unit: string;
  currency: string;
}

export interface PropertyRera {
  number: string;
  website: string;
}

export interface PropertyLocation {
  area: string;
  city: string;
}

export interface PropertyImages {
  image_1: string;
  image_2: string;
  image_3: string;
  image_4: string;
  image_5: string;
  image_6: string;
  image_7: string;
}

export interface PropertyOverview {
  landArea: string;
  yearOfPossession: number;
  propertyType: string;
}

export interface PropertyHighlights {
  totalSaleableArea: string;
  configuration: string;
  noOfTowers: number;
  powerBackup: string;
  operationalHours: string;
  sustainability: string;
  ecoSystem: string;
  connectivity: string;
  landmark: string;
}

export interface PropertyDocument {
  name: string;
  downloadLink: string;
}

export interface PropertyDetails {
  description: string;
  why: string;
  documents: PropertyDocument[];
}

export interface VideoGallery {
  videoLink: string;
}

export interface PhotoGalleryImage {
  title: string;
  imageLink: string;
  category: string;
}

export interface PhotoGallery {
  categories: string[];
  images: PhotoGalleryImage[];
}

export interface Property {
  id: string;
  name: string;
  status: string;
  startingPrice: PropertyPrice;
  rera: PropertyRera;
  tags: string[];
  location: PropertyLocation;
  images: PropertyImages;
  overview: PropertyOverview;
  propertyHighlights: PropertyHighlights;
  propertyDetails: PropertyDetails;
  videoGallery: VideoGallery;
  photoGallery: PhotoGallery;
}