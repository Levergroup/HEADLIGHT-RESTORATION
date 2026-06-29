"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Loader2, CheckCircle2 } from "lucide-react";

const bookingSchema = z.object({
  name: z.string().min(2, "Please enter your full name"),
  phone: z.string().min(10, "Please enter a valid phone number"),
  email: z.string().email("Please enter a valid email"),
  vehicle: z.string().min(2, "Please enter your vehicle year/make/model"),
  cityOrZip: z.string().min(2, "Please enter your city or ZIP code"),
  preferredDate: z.string().min(1, "Please select a preferred date"),
  message: z.string().optional(),
});

type BookingFormValues = z.infer<typeof bookingSchema>;

export function BookingForm() {
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">(
    "idle"
  );

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<BookingFormValues>({
    resolver: zodResolver(bookingSchema),
  });

  const onSubmit = async (data: BookingFormValues) => {
    setStatus("submitting");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, source: "booking-form" }),
      });
      if (!res.ok) throw new Error("Request failed");
      setStatus("success");
      reset();
    } catch {
      setStatus("error");
    }
  };

  if (status === "success") {
    return (
      <div className="flex flex-col items-center gap-3 rounded-2xl border border-accent/20 bg-accent/5 p-8 text-center">
        <CheckCircle2 className="h-10 w-10 text-accent" />
        <h3 className="font-heading text-lg font-bold text-navy">
          Request received!
        </h3>
        <p className="text-sm text-ink/70">
          We&apos;ll text or call you shortly to confirm your appointment time.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" noValidate>
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="mb-1 block text-sm font-medium text-navy">
            Full Name
          </label>
          <input
            id="name"
            type="text"
            {...register("name")}
            className="min-h-[44px] w-full rounded-lg border border-navy/15 px-4 py-2 text-sm focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/30"
          />
          {errors.name && (
            <p className="mt-1 text-xs text-red-600">{errors.name.message}</p>
          )}
        </div>
        <div>
          <label htmlFor="phone" className="mb-1 block text-sm font-medium text-navy">
            Phone Number
          </label>
          <input
            id="phone"
            type="tel"
            {...register("phone")}
            className="min-h-[44px] w-full rounded-lg border border-navy/15 px-4 py-2 text-sm focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/30"
          />
          {errors.phone && (
            <p className="mt-1 text-xs text-red-600">{errors.phone.message}</p>
          )}
        </div>
      </div>

      <div>
        <label htmlFor="email" className="mb-1 block text-sm font-medium text-navy">
          Email
        </label>
        <input
          id="email"
          type="email"
          {...register("email")}
          className="min-h-[44px] w-full rounded-lg border border-navy/15 px-4 py-2 text-sm focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/30"
        />
        {errors.email && (
          <p className="mt-1 text-xs text-red-600">{errors.email.message}</p>
        )}
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="vehicle" className="mb-1 block text-sm font-medium text-navy">
            Vehicle Year / Make / Model
          </label>
          <input
            id="vehicle"
            type="text"
            placeholder="2018 Honda Accord"
            {...register("vehicle")}
            className="min-h-[44px] w-full rounded-lg border border-navy/15 px-4 py-2 text-sm focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/30"
          />
          {errors.vehicle && (
            <p className="mt-1 text-xs text-red-600">{errors.vehicle.message}</p>
          )}
        </div>
        <div>
          <label htmlFor="cityOrZip" className="mb-1 block text-sm font-medium text-navy">
            City or ZIP Code
          </label>
          <input
            id="cityOrZip"
            type="text"
            {...register("cityOrZip")}
            className="min-h-[44px] w-full rounded-lg border border-navy/15 px-4 py-2 text-sm focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/30"
          />
          {errors.cityOrZip && (
            <p className="mt-1 text-xs text-red-600">{errors.cityOrZip.message}</p>
          )}
        </div>
      </div>

      <div>
        <label htmlFor="preferredDate" className="mb-1 block text-sm font-medium text-navy">
          Preferred Date
        </label>
        <input
          id="preferredDate"
          type="date"
          {...register("preferredDate")}
          className="min-h-[44px] w-full rounded-lg border border-navy/15 px-4 py-2 text-sm focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/30"
        />
        {errors.preferredDate && (
          <p className="mt-1 text-xs text-red-600">{errors.preferredDate.message}</p>
        )}
      </div>

      <div>
        <label htmlFor="message" className="mb-1 block text-sm font-medium text-navy">
          Message <span className="text-ink/40">(optional)</span>
        </label>
        <textarea
          id="message"
          rows={3}
          {...register("message")}
          className="w-full rounded-lg border border-navy/15 px-4 py-2 text-sm focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/30"
        />
      </div>

      {status === "error" && (
        <p className="text-sm text-red-600">
          Something went wrong submitting your request. Please call or text us instead.
        </p>
      )}

      <button
        type="submit"
        disabled={status === "submitting"}
        className="flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg bg-gold px-6 py-3 text-sm font-bold text-navy shadow-card transition-transform hover:scale-[1.01] disabled:opacity-60"
      >
        {status === "submitting" && <Loader2 className="h-4 w-4 animate-spin" />}
        {status === "submitting" ? "Submitting..." : "Request My Appointment"}
      </button>
    </form>
  );
}
