export type JobDepartment =
  | "engineering"
  | "architecture"
  | "sales-marketing"
  | "operations";

export type ApplicationStatus =
  | "submitted"
  | "shortlisted"
  | "interviewed"
  | "rejected"
  | "hired";

export interface IJobOpening {
  id: string;
  slug: string;
  department: JobDepartment;
  departmentLabelEn: string;
  departmentLabelBn: string;
  titleEn: string;
  titleBn: string;
  employmentTypeEn: string;
  employmentTypeBn: string;
  locationEn: string;
  locationBn: string;
  experienceEn: string;
  experienceBn: string;
  summaryEn: string;
  summaryBn: string;
  responsibilitiesEn: string[];
  responsibilitiesBn: string[];
  requirementsEn: string[];
  requirementsBn: string[];
  isActive: boolean;
  createdAt?: string;
  updatedAt?: string;
}

export interface IUpsertJobOpeningPayload {
  slug: string;
  department: JobDepartment;
  departmentLabelEn: string;
  departmentLabelBn: string;
  titleEn: string;
  titleBn: string;
  employmentTypeEn: string;
  employmentTypeBn: string;
  locationEn: string;
  locationBn: string;
  experienceEn: string;
  experienceBn: string;
  summaryEn: string;
  summaryBn: string;
  responsibilitiesEn: string[];
  responsibilitiesBn: string[];
  requirementsEn: string[];
  requirementsBn: string[];
  isActive?: boolean;
}

export interface IJobApplication {
  id: string;
  jobOpeningId?: string | null;
  fullName: string;
  phone: string;
  email: string;
  position: string;
  experienceYears: string;
  portfolioUrl?: string | null;
  coverNote?: string | null;
  cvUrl: string;
  cvOriginalName: string;
  status: ApplicationStatus;
  createdAt: string;
  updatedAt?: string;
}

export interface IGetJobsParams {
  department?: JobDepartment | "";
  isActive?: boolean | "";
}

export interface IGetApplicationsParams {
  page?: number;
  limit?: number;
  status?: ApplicationStatus | "";
  position?: string;
  searchTerm?: string;
}
