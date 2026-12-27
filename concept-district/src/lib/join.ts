import { districtOptions } from "./content";

const DISTRICT_IDS = new Set(districtOptions.map((option) => option.id));
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export type JoinInput = {
  name: string;
  email: string;
  district: string;
  topic: string;
  website?: string;
};

export type JoinErrors = Partial<Record<"name" | "email" | "district" | "topic" | "form", string>>;

export function normalizeJoinInput(raw: unknown): JoinInput {
  const body = raw && typeof raw === "object" ? (raw as Record<string, unknown>) : {};
  return {
    name: typeof body.name === "string" ? body.name.trim() : "",
    email: typeof body.email === "string" ? body.email.trim().toLowerCase() : "",
    district: typeof body.district === "string" ? body.district.trim() : "",
    topic: typeof body.topic === "string" ? body.topic.trim() : "",
    website: typeof body.website === "string" ? body.website.trim() : "",
  };
}

export function validateJoinInput(input: JoinInput): JoinErrors {
  const errors: JoinErrors = {};

  if (input.name.length < 2) {
    errors.name = "Please enter your name.";
  } else if (input.name.length > 80) {
    errors.name = "Name must be 80 characters or fewer.";
  }

  if (!input.email) {
    errors.email = "Please enter an email address.";
  } else if (input.email.length > 120 || !EMAIL_PATTERN.test(input.email)) {
    errors.email = "Please enter a valid email address.";
  }

  if (!DISTRICT_IDS.has(input.district as (typeof districtOptions)[number]["id"])) {
    errors.district = "Please choose a District.";
  }

  if (input.topic.length > 1000) {
    errors.topic = "Topic suggestions must be 1,000 characters or fewer.";
  }

  return errors;
}
