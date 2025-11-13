"use client";

import React, { useState } from "react";
import Image from "next/image";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { useCreateContact } from "@/hooks/use-create-contact";
import toast from "react-hot-toast";

type Values = {
  name: string;
  contact: string; 
  email: string;
  message: string;
};

export default function ContactForm() {
  const [values, setValues] = useState<Values>({
    name: "",
    contact: "",
    email: "",
    message: "",
  });

  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);
  const [serverMessage, setServerMessage] = useState<string | null>(null);

  const { createContact, loading, error: submitError, success } = useCreateContact();

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/i;

  function validateField(field: keyof Values, value: string) {
    switch (field) {
      case "name":
        if (!value.trim()) return "Name is required.";
        if (value.trim().length < 2) return "Enter at least 2 characters.";
        return "";
      case "contact":
        if (!value.trim()) return "Contact (Telegram/WhatsApp) is required.";
        return "";
      case "email":
        if (!value.trim()) return "Email is required.";
        if (!emailRegex.test(value.trim())) return "Enter a valid email address.";
        return "";
      case "message":
        if (!value.trim()) return "Please tell us how we can help.";
        if (value.trim().length < 10) return "Message should be at least 10 characters.";
        return "";
      default:
        return "";
    }
  }

  function validateAll() {
    const nextErrors: Record<string, string> = {};
    (Object.keys(values) as (keyof Values)[]).forEach((k) => {
      const err = validateField(k, values[k]);
      if (err) nextErrors[k] = err;
    });
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  }

  const handleChange = (field: keyof Values) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setValues((s) => ({ ...s, [field]: e.target.value }));
    if (touched[field]) {
      setErrors((prev) => ({ ...prev, [field]: validateField(field, e.target.value) }));
    }
  };

  const handleBlur = (field: keyof Values) => () => {
    setTouched((s) => ({ ...s, [field]: true }));
    setErrors((prev) => ({ ...prev, [field]: validateField(field, values[field]) }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setTouched({ name: true, contact: true, email: true, message: true });
    setServerMessage(null);

    if (!validateAll()) return;

    const loadingToast = toast.loading("Submitting...");

    try {
      const res = await createContact({
        name: values.name,
        telegramOrWhatsapp: values.contact,
        email: values.email,
        message: values.message,
      });

      toast.dismiss(loadingToast);

      if (res?.error || (res && res.success === false)) {
        const message = res?.error || res?.message || "Failed to submit contact.";
        toast.error(message);
        setServerMessage(null);
      } else if (res?.message) {
        toast.success(res.message);
        setServerMessage(res.message);
      } else if (res?.fallback === "beacon") {
        const msg = "Submitted (sent via beacon fallback). It may appear in DB shortly.";
        toast.success(msg);
        setServerMessage(msg);
      } else {
        const msg = "Submitted successfully.";
        toast.success(msg);
        setServerMessage(msg);
      }

      setSubmitted(true);
      setValues({ name: "", contact: "", email: "", message: "" });
      setTouched({});
      setErrors({});
    } catch (err) {
      toast.dismiss(loadingToast);
      toast.error("Network error. Please try again.");
      console.error("Contact submit failed:", err);
    }
  };

  const isDisabled = loading;

  return (
    <section className="font-instrument relative w-full h-auto lg:h-[80vh] flex flex-col lg:flex-row font-host overflow-hidden">
      <div className="flex flex-col justify-between w-full lg:w-[28%] min-w-[260px] px-6 sm:px-8 lg:px-12 py-10 lg:py-16 relative border-b lg:border-none">
        <div className="hidden lg:block absolute left-0 top-20 h-[75%] w-2 bg-white" />
        <div className="mt-4 lg:mt-10">
          <p className="text-sm sm:text-base text-(--color-dark-5) leading-relaxed max-w-xs">
            Let’s turn your blockchain vision into a  global brand story.
          </p>
        </div>
        <div className="mt-8 lg:mb-10">
          <p className="text-sm sm:text-base text-(--color-light-2) leading-relaxed max-w-xs">
            Schedule a free strategy call to explore how NC Global Media can help your
            project grow with clarity, creativity, and credibility.
          </p>
        </div>
      </div>

      <div className="font-host flex flex-col justify-center items-start w-full lg:w-[45%] px-6 sm:px-10 lg:px-16 py-10">
        <h1 className="text-5xl sm:text-6xl text-(--color-light-11) md:text-7xl lg:text-8xl font-normal  mb-8">
          Market <br />
          Ready
        </h1>

        <form className="w-full max-w-md space-y-5" onSubmit={handleSubmit} noValidate>
          <div>
            <Input
              type="text"
              placeholder="Your Name"
              value={values.name}
              onChange={handleChange("name")}
              onBlur={handleBlur("name")}
              className="border-(--color-light-11) text-(--color-light-5) py-4 sm:py-5 focus-visible:ring-0 focus-visible:ring-offset-0"
              aria-invalid={!!errors.name}
              aria-describedby={errors.name ? "err-name" : undefined}
              disabled={isDisabled}
            />
            {errors.name && touched.name && (
              <p id="err-name" className="mt-1 text-xs text-red-500">{errors.name}</p>
            )}
          </div>

          <div>
            <Input
              type="text"
              placeholder="Your Telegram or WhatsApp"
              value={values.contact}
              onChange={handleChange("contact")}
              onBlur={handleBlur("contact")}
              className="border-(--color-light-11) text-(--color-light-5) py-4 sm:py-5 focus-visible:ring-0 focus-visible:ring-offset-0"
              aria-invalid={!!errors.contact}
              aria-describedby={errors.contact ? "err-contact" : undefined}
              disabled={isDisabled}
            />
            {errors.contact && touched.contact && (
              <p id="err-contact" className="mt-1 text-xs text-red-500">{errors.contact}</p>
            )}
          </div>

          <div>
            <Input
              type="email"
              placeholder="Your Email"
              value={values.email}
              onChange={handleChange("email")}
              onBlur={handleBlur("email")}
              className="border-(--color-light-11) text-(--color-light-5) py-4 sm:py-5 focus-visible:ring-0 focus-visible:ring-offset-0"
              aria-invalid={!!errors.email}
              aria-describedby={errors.email ? "err-email" : undefined}
              disabled={isDisabled}
            />
            {errors.email && touched.email && (
              <p id="err-email" className="mt-1 text-xs text-red-500">{errors.email}</p>
            )}
          </div>

          <div>
            <Textarea
              placeholder="How Can We Help You?"
              rows={3}
              value={values.message}
              onChange={handleChange("message")}
              onBlur={handleBlur("message")}
              className="border-(--color-light-11) text-(--color-light-5) py-4 sm:py-5 focus-visible:ring-0 focus-visible:ring-offset-0"
              aria-invalid={!!errors.message}
              aria-describedby={errors.message ? "err-message" : undefined}
              disabled={isDisabled}
            />
            {errors.message && touched.message && (
              <p id="err-message" className="mt-1 text-xs text-red-500">{errors.message}</p>
            )}
          </div>

          <div className="flex justify-end">
            <Button
              type="submit"
              disabled={isDisabled}
              className={`bg-white text-black hover:bg-(--color-light-1) rounded-md px-8 py-5 text-sm sm:text-base ${isDisabled ? "opacity-60 pointer-events-none" : ""}`}
            >
              {loading ? "Submitting..." : "Submit"}
            </Button>
          </div>
          
          {serverMessage && (
            <div role="status" className="mt-2 text-sm text-green-400 wrap-break-word">
              {serverMessage}
            </div>
          )}

          {submitError && (
            <div role="alert" className="mt-2 text-sm text-yellow-300 wrap-break-word">
              {submitError}
            </div>
          )}
        </form>
      </div>

      <div className="relative w-full lg:w-[20%] h-64 sm:h-80 md:h-100 lg:h-160 rounded-2xl overflow-hidden lg:mt-10">
        <Image
          src="/assets/contact2.png"
          alt="Ready Section Background"
          fill
          priority
          className="object-cover rounded-2xl"
        />
      </div>
    </section>
  );
}
