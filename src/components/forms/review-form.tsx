"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useState } from "react";
import { Send, CheckCircle2, AlertCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { siteConfig } from "@/lib/site-config";

const reviewSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Please enter a valid email address"),
  company: z.string().optional(),
  role: z.string().optional(),
  rating: z.coerce.number().int().min(1, "Please select a rating").max(5),
  message: z.string().min(10, "Review must be at least 10 characters").max(2000),
  consent: z
    .union([z.boolean(), z.literal("on")])
    .refine((value) => value === true || value === "on", {
      message: "You must agree before submitting",
    })
    .transform(() => true as const),
});

type ReviewFormData = z.infer<typeof reviewSchema>;

export function ReviewForm() {
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ReviewFormData>({
    resolver: zodResolver(reviewSchema),
    defaultValues: {
      rating: 5,
    },
  });

  const onSubmit = async (data: ReviewFormData) => {
    setErrorMessage("");
    try {
      const response = await fetch("/api/reviews", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (!response.ok) {
        const result = await response.json().catch(() => ({}));
        throw new Error(
          typeof result.error === "string" ? result.error : "Failed to submit review"
        );
      }

      setStatus("success");
      reset({ rating: 5 });
    } catch (error) {
      setStatus("error");
      setErrorMessage(
        error instanceof Error
          ? error.message
          : `Something went wrong. Please email us directly at ${siteConfig.email}`
      );
    }
  };

  return (
    <Card className="border-border/60">
      <CardHeader>
        <CardTitle>Share your experience</CardTitle>
        <CardDescription>
          Tell us about your experience working with Acubent. We review every submission before
          publishing anything on our website.
        </CardDescription>
      </CardHeader>
      <CardContent>
        {status === "success" && (
          <div className="mb-6 flex items-center gap-3 rounded-lg bg-green-50 border border-green-200 p-4 text-green-800">
            <CheckCircle2 className="h-5 w-5 shrink-0" />
            <p className="text-sm">
              Thank you! Your review has been received. We&apos;ll review it and may feature it on
              our website.
            </p>
          </div>
        )}
        {status === "error" && (
          <div className="mb-6 flex items-center gap-3 rounded-lg bg-red-50 border border-red-200 p-4 text-red-800 dark:bg-red-950/30 dark:border-red-900 dark:text-red-200">
            <AlertCircle className="h-5 w-5 shrink-0" />
            <p className="text-sm">
              {errorMessage ||
                `Something went wrong. Please email us directly at ${siteConfig.email}`}
            </p>
          </div>
        )}

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5" noValidate>
          <div className="grid sm:grid-cols-2 gap-5">
            <div className="space-y-2">
              <Label htmlFor="review-name">Name *</Label>
              <Input
                id="review-name"
                placeholder="Your name"
                aria-invalid={!!errors.name}
                {...register("name")}
              />
              {errors.name && (
                <p className="text-xs text-destructive" role="alert">
                  {errors.name.message}
                </p>
              )}
            </div>
            <div className="space-y-2">
              <Label htmlFor="review-email">Email *</Label>
              <Input
                id="review-email"
                type="email"
                placeholder="you@company.com"
                aria-invalid={!!errors.email}
                {...register("email")}
              />
              {errors.email && (
                <p className="text-xs text-destructive" role="alert">
                  {errors.email.message}
                </p>
              )}
            </div>
          </div>

          <div className="grid sm:grid-cols-2 gap-5">
            <div className="space-y-2">
              <Label htmlFor="review-company">Company</Label>
              <Input id="review-company" placeholder="Your company" {...register("company")} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="review-role">Role / Designation</Label>
              <Input id="review-role" placeholder="CTO, Founder, etc." {...register("role")} />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="review-rating">Rating *</Label>
            <select
              id="review-rating"
              className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
              aria-invalid={!!errors.rating}
              {...register("rating")}
            >
              <option value={5}>5 — Excellent</option>
              <option value={4}>4 — Very good</option>
              <option value={3}>3 — Good</option>
              <option value={2}>2 — Fair</option>
              <option value={1}>1 — Poor</option>
            </select>
            {errors.rating && (
              <p className="text-xs text-destructive" role="alert">
                {errors.rating.message}
              </p>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="review-message">Your review *</Label>
            <Textarea
              id="review-message"
              placeholder="Share your experience working with Acubent..."
              rows={5}
              aria-invalid={!!errors.message}
              {...register("message")}
            />
            {errors.message && (
              <p className="text-xs text-destructive" role="alert">
                {errors.message.message}
              </p>
            )}
          </div>

          <div className="space-y-2">
            <label className="flex items-start gap-3 text-sm text-muted-foreground">
              <input
                type="checkbox"
                className="mt-1 h-4 w-4 rounded border-input"
                {...register("consent")}
              />
              <span>
                I agree that Acubent may publish my name, company, and review on their website.
              </span>
            </label>
            {errors.consent && (
              <p className="text-xs text-destructive" role="alert">
                {errors.consent.message}
              </p>
            )}
          </div>

          <Button type="submit" disabled={isSubmitting} className="w-full sm:w-auto">
            {isSubmitting ? "Submitting..." : "Submit Review"}
            <Send className="h-4 w-4" />
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
