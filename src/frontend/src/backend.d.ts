import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface Testimonial {
    id: bigint;
    name: string;
    comment: string;
    rating: bigint;
    location: string;
    project: string;
}
export interface Project {
    id: bigint;
    status: string;
    areaRangeSqft: string;
    featured: boolean;
    possessionDate: string;
    propertyType: string;
    city: string;
    name: string;
    description: string;
    amenities: Array<string>;
    totalUnits: bigint;
    availableUnits: bigint;
    priceRangeMax: bigint;
    priceRangeMin: bigint;
    location: string;
    reraNumber: string;
    images: Array<string>;
}
export interface CompanyStats {
    citiesPresent: bigint;
    happyFamilies: bigint;
    yearsInBusiness: bigint;
    projectsCompleted: bigint;
}
export interface backendInterface {
    getCompanyStats(): Promise<CompanyStats>;
    getFeaturedProjects(): Promise<Array<Project>>;
    getProjectById(id: bigint): Promise<Project | null>;
    getProjects(): Promise<Array<Project>>;
    getTestimonials(): Promise<Array<Testimonial>>;
}
