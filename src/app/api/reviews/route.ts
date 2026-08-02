import { NextResponse } from "next/server";
import { z } from "zod";
import { EmailConfigError, EmailSendError, sendReviewEmail } from "@/lib/email";

export const runtime = "nodejs";

const reviewSchema = z.object({
  name: z.string().min(2).max(100),
  email: z.string().email().max(255),
  company: z.string().max(200).optional(),
  role: z.string().max(100).optional(),
  rating: z.coerce.number().int().min(1).max(5),
  message: z.string().min(10).max(2000),
  consent: z
    .union([z.boolean(), z.literal("on")])
    .refine((value) => value === true || value === "on", {
      message: "Consent is required",
    })
    .transform(() => true as const),
});

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const data = reviewSchema.parse(body);

    await sendReviewEmail(data);

    return NextResponse.json({ success: true }, { status: 200 });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { error: "Invalid form data", details: error.errors },
        { status: 400 }
      );
    }

    if (error instanceof EmailConfigError) {
      console.error("Review email config error:", error.message);
      return NextResponse.json({ error: error.message }, { status: 500 });
    }

    if (error instanceof EmailSendError) {
      console.error("Review email send error:", error.message);
      return NextResponse.json({ error: error.message }, { status: 500 });
    }

    console.error("Review submission error:", error);
    return NextResponse.json({ error: "Failed to submit review" }, { status: 500 });
  }
}
