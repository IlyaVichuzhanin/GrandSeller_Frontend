export interface PingDto {
  service: string;
  at: string;
}

export interface ListingDto {
  externalOfferId: string;
  externalSku: string | null;
  externalProductId: number;
  isActive: boolean;
}

export interface ProductDto {
  id: string;
  sku: string;
  name: string;
  lengthMm: number;
  widthMm: number;
  heightMm: number;
  weightG: number;
  listings: ListingDto[];
}

export interface SyncResultDto {
  scanned: number;
  created: number;
  updated: number;
  pages: number;
  archivedScanned: number;
}