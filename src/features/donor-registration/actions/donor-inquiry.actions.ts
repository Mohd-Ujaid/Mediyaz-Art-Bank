"use server";

import { z } from "zod";
import { headers } from "next/headers";
import { connectToDatabase } from "@/lib/mongodb";
import { DonorInquiry } from "@/models/DonorInquiry";
import { checkRateLimit, getClientIp } from "@/lib/rate-limiter";
import { triggerWorkflowNotifications } from "@/features/notifications/services/workflow-notification.service";

const donorInquirySchema = z.object({
  fullName: z.string().trim().min(2, "Full name is required").max(120),
  mobileNumber: z
    .string()
    .trim()
    .regex(/^[+\d\s-]{10,16}$/, "Valid mobile number is required"),
  emailAddress: z.string().trim().email("Valid email address is required").max(160),
  gender: z.string().trim().min(1, "Gender is required").max(40),
  dateOfBirth: z.string().trim().min(4, "Date of birth is required").max(40),
  age: z.union([z.number(), z.string()]).optional(),
  donationInterest: z.string().trim().min(1, "Donation interest is required").max(40),
  height: z.union([z.number(), z.string()]).optional(),
  weight: z.union([z.number(), z.string()]).optional(),
  hairColor: z.string().trim().max(60).optional(),
  eyeColor: z.string().trim().max(60).optional(),
  skinTone: z.string().trim().max(60).optional(),
  city: z.string().trim().min(2, "City is required").max(80),
  state: z.string().trim().min(2, "State is required").max(80),
  country: z.string().trim().max(80).optional(),
  preferredContactTime: z.string().trim().min(1, "Preferred contact time is required").max(80),
  message: z.string().trim().max(2000).optional(),
  consent: z.literal(true, { message: "Consent is required." }),
});

export async function submitDonorInquiryAction(formData: any) {
  try {
    const reqHeaders = await headers();
    const clientIp = getClientIp(reqHeaders);
    const rateCheck = await checkRateLimit(`donor_inquiry_${clientIp}`, 5, 15 * 60 * 1000);
    if (!rateCheck.success) {
      return {
        success: false,
        error: "Too many inquiry submissions. Please wait 15 minutes before trying again.",
      };
    }

    const parsed = donorInquirySchema.safeParse(formData);
    if (!parsed.success) {
      const firstError = parsed.error.issues[0]?.message || "Please fill in all required fields and accept the consent.";
      return { success: false, error: firstError };
    }

    const {
      fullName,
      mobileNumber,
      emailAddress,
      gender,
      dateOfBirth,
      age,
      donationInterest,
      height,
      weight,
      hairColor,
      eyeColor,
      skinTone,
      city,
      state,
      country,
      preferredContactTime,
      message,
      consent,
    } = parsed.data;

    const parsedAge = age !== undefined && age !== "" ? Number(age) : undefined;
    const parsedHeight = height !== undefined && height !== "" ? Number(height) : undefined;
    const parsedWeight = weight !== undefined && weight !== "" ? Number(weight) : undefined;

    await connectToDatabase();

    const inquiry = await DonorInquiry.create({
      fullName,
      mobileNumber,
      emailAddress: emailAddress.toLowerCase(),
      gender,
      dateOfBirth,
      age: parsedAge !== undefined && !Number.isNaN(parsedAge) ? parsedAge : undefined,
      donationInterest,
      height: parsedHeight !== undefined && !Number.isNaN(parsedHeight) ? parsedHeight : undefined,
      weight: parsedWeight !== undefined && !Number.isNaN(parsedWeight) ? parsedWeight : undefined,
      hairColor,
      eyeColor,
      skinTone,
      city,
      state,
      country: country || "India",
      preferredContactTime,
      message,
      consent,
      status: "New Inquiry",
      statusHistory: [
        {
          status: "New Inquiry",
          notes: "Inquiry submitted by visitor via Server Action",
          updatedAt: new Date(),
        },
      ],
    });

    // Create Admin Notification
    try {
      const { Notification } = await import("@/models/Notification");
      const notif = await Notification.create({
        title: "New Donor Inquiry",
        message: `${fullName} submitted a new ${donationInterest} inquiry.`,
        type: "INQUIRY",
        referenceId: inquiry._id.toString()
      });
      const { pusherServer } = await import("@/lib/pusher");
      await pusherServer.trigger("notifications", "new_notification", notif);
    } catch (notifErr) {
      console.error("Failed to create in-app notification:", notifErr);
    }

    // Trigger workflow notification
    try {
      await triggerWorkflowNotifications("inquiry_submitted", fullName, mobileNumber, {
        interest: donationInterest,
        email: emailAddress.toLowerCase(),
        city: city || "N/A",
        state: state || "N/A",
        country: country || "India",
        preferredContactTime: preferredContactTime || "Anytime",
        message: message || ""
      });
    } catch (notifErr) {
      console.error("Workflow notification trigger error:", notifErr);
    }

    return { success: true, inquiryId: inquiry._id.toString() };
  } catch (error: any) {
    console.error("Donor inquiry action error:", error);
    return { success: false, error: "Failed to submit inquiry. Please try again later." };
  }
}
