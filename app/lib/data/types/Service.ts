export type ServiceCategory =
  | "Breakdown"
  | "Accident"
  | "Transport"
  | "Commercial";

export type VehicleType =
  | "Car"
  | "Van"
  | "Motorcycle";

export interface Service {
  slug: string;
  name: string;
  category: ServiceCategory;
  vehicles: VehicleType[];
  availability: string;
  priceFromGbp: number;
  summary: string;
  includes: string[];
}