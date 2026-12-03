export type CustomerRole = "farmer" | "business" | "health" | "other";

export interface EnquiryFormData {
  role: CustomerRole;
  // Farmer
  farmName: string;
  crops: string[];
  // Business
  businessName: string;
  businessType: string;
  // Health
  organisationName: string;
  healthType: string;
  healthGoods: string[];
  // Shared details
  goodsDescription: string;
  temperatureRange: string;
  quantityAndFrequency: string;
  location: string;
  needs: string[];
  // Contact
  fullName: string;
  phone: string;
  email: string;
  message: string;
  // Honeypot
  companyWebsite: string;
}

export const INITIAL_ENQUIRY: EnquiryFormData = {
  role: "farmer",
  farmName: "",
  crops: [],
  businessName: "",
  businessType: "",
  organisationName: "",
  healthType: "",
  healthGoods: [],
  goodsDescription: "",
  temperatureRange: "",
  quantityAndFrequency: "",
  location: "",
  needs: [],
  fullName: "",
  phone: "",
  email: "",
  message: "",
  companyWebsite: "",
};

export type EnquiryErrors = Partial<Record<keyof EnquiryFormData, string>>;

export function validateEnquiry(data: EnquiryFormData): EnquiryErrors {
  const errors: EnquiryErrors = {};

  if (!data.fullName.trim()) {
    errors.fullName = "Please enter your name.";
  }

  const digits = data.phone.replace(/\D/g, "");
  if (!data.phone.trim()) {
    errors.phone = "Please enter your phone or WhatsApp number.";
  } else if (digits.length < 10 || digits.length > 14) {
    errors.phone = "Enter a valid phone number (10 to 14 digits).";
  }

  if (!data.location.trim()) {
    errors.location = "Please enter your location or state.";
  }

  if (data.role === "business" && !data.businessName.trim()) {
    errors.businessName = "Please enter your business name.";
  }

  if (data.role === "health" && !data.organisationName.trim()) {
    errors.organisationName = "Please enter your organisation name.";
  }

  return errors;
}

export function formatEnquiryWhatsAppText(
  data: EnquiryFormData,
  refId: string
): string {
  const roleLabels: Record<CustomerRole, string> = {
    farmer: "Farmer",
    business: "Business owner",
    health: "Health & Pharma",
    other: "Other",
  };

  const lines = [
    `Hello Adeomotayo Limited, I sent a quote enquiry (${refId}).`,
    `Category: ${roleLabels[data.role]}`,
    `Name: ${data.fullName}`,
    `Phone: ${data.phone}`,
    `Location: ${data.location}`,
  ];

  if (data.role === "farmer") {
    if (data.farmName) lines.push(`Farm: ${data.farmName}`);
    if (data.crops.length > 0) lines.push(`Crops/Products: ${data.crops.join(", ")}`);
  } else if (data.role === "business") {
    if (data.businessName) lines.push(`Business: ${data.businessName}`);
    if (data.businessType) lines.push(`Type: ${data.businessType}`);
    if (data.goodsDescription) lines.push(`Goods: ${data.goodsDescription}`);
  } else if (data.role === "health") {
    if (data.organisationName) lines.push(`Organisation: ${data.organisationName}`);
    if (data.healthType) lines.push(`Type: ${data.healthType}`);
    if (data.healthGoods.length > 0) lines.push(`Goods: ${data.healthGoods.join(", ")}`);
    if (data.temperatureRange) lines.push(`Temperature: ${data.temperatureRange}`);
  } else {
    if (data.businessName) lines.push(`Business: ${data.businessName}`);
    if (data.goodsDescription) lines.push(`Goods: ${data.goodsDescription}`);
    if (data.temperatureRange) lines.push(`Temperature: ${data.temperatureRange}`);
  }

  if (data.quantityAndFrequency) {
    lines.push(`Quantity / frequency: ${data.quantityAndFrequency}`);
  }
  if (data.needs.length > 0) {
    lines.push(`Needs: ${data.needs.join(", ")}`);
  }
  if (data.message.trim()) {
    lines.push(`Notes: ${data.message.trim()}`);
  }

  return lines.join("\n");
}
