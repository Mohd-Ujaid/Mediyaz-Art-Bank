"use server";

import { connectToDatabase } from "@/lib/mongodb";
import { User, UserRole } from "@/models/User";
import { registrationSchema } from "@/features/registration/registration.schema";
import bcrypt from "bcryptjs";
import { headers } from "next/headers";
import { checkRateLimit, getClientIp } from "@/lib/rate-limiter";
import { triggerWorkflowNotifications } from "@/features/notifications/notification.service";

export async function submitRegistrationAction(formData: FormData) {
  try {
    const reqHeaders = await headers();
    const clientIp = getClientIp(reqHeaders);
    const rateCheck = await checkRateLimit(`user_register_${clientIp}`, 5, 15 * 60 * 1000);
    if (!rateCheck.success) {
      return {
        success: false,
        error: "Too many registration attempts. Please try again later.",
      };
    }

    await connectToDatabase();

    const data = Object.fromEntries(formData.entries());
    
    // 1. Validation
    const validatedData = registrationSchema.safeParse(data);

    if (!validatedData.success) {
      return { 
        success: false, 
        error: "Validation failed", 
        fieldErrors: validatedData.error.flatten().fieldErrors 
      };
    }

    const { name, email, phone, password, role } = validatedData.data;

    // 2. Duplicate Checks (generic message to prevent account enumeration)
    const existingAccount = await User.findOne({
      $or: [{ email: email.toLowerCase() }, { phone }],
    }).select("_id").lean();
    if (existingAccount) {
      return {
        success: false,
        error: "An account with these credentials already exists. Please sign in or use different details.",
      };
    }

    // 3. Password Hashing
    const saltRounds = 10;
    const hashedPassword = await bcrypt.hash(password, saltRounds);

    // 4. Register User
    const userRole = role === "DONOR" ? UserRole.DONOR : UserRole.RECIPIENT;
    const newUser = await User.create({
      name,
      email: email.toLowerCase(),
      password: hashedPassword,
      phone,
      role: userRole,
      status: "ACTIVE",
      emailVerified: false,
    });



    // 6. Trigger WhatsApp notification
    try {
      await triggerWorkflowNotifications("registration_completed", name, phone);
    } catch (notifErr) {
      console.error("Failed to send WhatsApp notification:", notifErr);
    }

    return { 
      success: true, 
      message: "Account registered successfully!"
    };

  } catch (error: any) {
    console.error("Registration error:", error);
    return { 
      success: false, 
      error: "An unexpected error occurred during registration." 
    };
  }
}
