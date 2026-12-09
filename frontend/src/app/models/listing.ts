export interface Listing {
  id: number;
  providerId: number;
  providerName: string;
  address: string;
  area: string;
  rent: number;
  rooms: number;
  sizeM2: number | null;
  status: string;
  externalId: string;
  url: string | null;
  postedAt: string;
}