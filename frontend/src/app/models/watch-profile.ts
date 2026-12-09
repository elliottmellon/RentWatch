// The user the app acts as. RentWatch has no login, so we use Maja Holm (id 1) from the test data.
export const CURRENT_USER_ID = 1;

// A watch profile as the backend sends it.
export interface WatchProfile {
  id: number;
  userId: number;
  providerId: number;
  providerName: string;
  area: string;
  maxRent: number;
  minRooms: number;
}

// What we send to the backend when creating or editing a profile.
export interface SaveWatchProfile {
  id?: number;
  userId: number;
  providerId: number;
  area: string;
  maxRent: number;
  minRooms: number;
}

// The areas the backend accepts (same list as in WatchProfileController).
export const AREAS = [
  'Frederiksberg', 'Nørrebro', 'Østerbro', 'Vesterbro',
  'Amager', 'Indre By', 'Valby', 'Hellerup',
];