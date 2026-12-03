import { NextRequest, NextResponse } from "next/server";
import { buildWhatsAppUrl } from "@/lib/config";
import {
  EnquiryFormData,
  formatEnquiryWhatsAppText,
  validateEnquiry,
} from "@/lib/enquiry";

export async function POST(request: NextRequest) {
  let data: EnquiryFormData;
  try {
    data = (await request.json()) as EnquiryFormData;
  } catch {
    return NextResponse.json(
      { ok: false, message: "Invalid enquiry payload." },
      { status: 400 }
    );
  }

  // Honeypot check
  if (data.companyWebsite && data.companyWebsite.trim().length > 0) {
    return NextResponse.json({
      ok: true,
      referenceId: `AD-${Date.now().toString().slice(-6)}`,
      message: "Thank you. Our team will reach out shortly.",
    });
  }

  const errors = validateEnquiry(data);
  if (Object.keys(errors).length > 0) {
    return NextResponse.json(
      {
        ok: false,
        message: "Please check the highlighted fields and try again.",
        errors,
      },
      { status: 400 }
    );
  }

  const referenceId = `AD-${Date.now().toString(36).toUpperCase()}`;
  const whatsappUrl = buildWhatsAppUrl(
    formatEnquiryWhatsAppText(data, referenceId)
  );

  // For production: save to Supabase Postgres and send staff alert via Resend here.
  console.info(`[Enquiry ${referenceId}]`, {
    role: data.role,
    fullName: data.fullName,
    phone: data.phone,
    location: data.location,
    needs: data.needs,
  });

  return NextResponse.json({
    ok: true,
    referenceId,
    message: `Thank you, ${data.fullName.trim()}. Our team will contact you shortly with a clear quote.`,
    whatsappUrl,
  });
}
