"use client";

import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Select, SelectTrigger, SelectContent, SelectItem } from "@/components/ui/select";
import toast from "react-hot-toast";
import { useCreateEnquiry } from "@/hooks/use-create-enquiry";

const formSchema = z.object({
  fullName: z.string().min(2, "Full name is required"),
  email: z.string().email("Valid email required"),
  telegram: z.string().min(2, "Telegram is required"),
  service: z.string().min(1, "Please select a service"),
  website: z.string().optional(),
  project: z.string().min(5, "Tell us more about your project"),
});

export default function EnquiryForm() {
  const searchParams = useSearchParams();
  const preselectedServiceFromQuery = searchParams?.get("service") ?? "";

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      fullName: "",
      email: "",
      telegram: "",
      service: preselectedServiceFromQuery,
      website: "",
      project: "",
    },
    mode: "onTouched",
  });

  useEffect(() => {
    if (preselectedServiceFromQuery) {
      form.setValue("service", preselectedServiceFromQuery);
    }
  }, [preselectedServiceFromQuery]);

  const { createEnquiry, loading, error: submitError } = useCreateEnquiry();
  const [serverMessage, setServerMessage] = useState<string | null>(null);

  const onSubmit = async (values: z.infer<typeof formSchema>) => {
    setServerMessage(null);
    const loadingToast = toast.loading("Sending enquiry...");

    try {
      const res = await createEnquiry({
        fullName: values.fullName,
        email: values.email,
        telegram: values.telegram,
        service: values.service,
        website: values.website,
        project: values.project,
      });

      toast.dismiss(loadingToast);

      if (res?.error || (res && res.success === false)) {
        const message = res?.error || res?.message || "Failed to send enquiry";
        toast.error(message);
        setServerMessage(null);
      } else {
        const message = res?.message || "Enquiry submitted successfully.";
        toast.success(message);
        setServerMessage(message);
        form.reset();
      }
    } catch (err: any) {
      toast.dismiss(loadingToast);
      toast.error("Network error. Please try again.");
      console.error("Enquiry submit error:", err);
      setServerMessage(null);
    }
  };

  return (
    <div className="min-h-[60vh] flex items-center justify-center py-12 px-4">
      <div className="w-full max-w-3xl bg-white/5 backdrop-blur-sm border border-white/6 rounded-2xl shadow-lg p-8 md:p-10">
        <div className="mb-6 md:mb-8">
          <h2 className="text-2xl md:text-3xl font-semibold">Start a Conversation</h2>
          <p className="mt-2 text-sm md:text-base text-(--color-light-3) max-w-[70%]">
            Tell us about your project — we’ll get back with a bespoke plan and next steps.
          </p>
        </div>

        <Form {...form}>
          <form
            onSubmit={form.handleSubmit(onSubmit)}
            className="w-full"
            noValidate
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
              <FormField
                control={form.control}
                name="fullName"
                render={({ field }) => (
                  <FormItem className="w-full">
                    <FormLabel className="text-sm font-medium">Full name</FormLabel>
                    <FormControl>
                      <Input
                        {...field}
                        placeholder="John Doe"
                        className="mt-1 rounded-lg bg-(--color-light-3) py-3 px-4 border border-white/10 focus:outline-none focus:ring-2 focus:ring-primary"
                        disabled={loading}
                      />
                    </FormControl>
                    <FormMessage className="text-red-400 text-xs mt-1" />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="email"
                render={({ field }) => (
                  <FormItem className="w-full">
                    <FormLabel className="text-sm font-medium">Email address</FormLabel>
                    <FormControl>
                      <Input
                        {...field}
                        placeholder="hello@company.com"
                        className="mt-1 rounded-lg bg-(--color-light-3) py-3 px-4 border border-white/10 focus:outline-none focus:ring-2 focus:ring-primary"
                        disabled={loading}
                      />
                    </FormControl>
                    <FormMessage className="text-red-400 text-xs mt-1" />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="telegram"
                render={({ field }) => (
                  <FormItem className="w-full">
                    <FormLabel className="text-sm font-medium">Telegram</FormLabel>
                    <FormControl>
                      <Input
                        {...field}
                        placeholder="@yourhandle"
                        className="mt-1 rounded-lg bg-(--color-light-3) py-3 px-4 border border-white/10 focus:outline-none focus:ring-2 focus:ring-primary"
                        disabled={loading}
                      />
                    </FormControl>
                    <FormMessage className="text-red-400 text-xs mt-1" />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="service"
                render={({ field }) => (
                  <FormItem className="w-full">
                    <FormLabel className="text-sm font-medium">Service</FormLabel>
                    <FormControl>
                      <Select
                        onValueChange={(v) => field.onChange(v)}
                        value={field.value}
                        disabled={loading}
                      >
                        <SelectTrigger className="mt-1 rounded-lg bg-(--color-light-3) py-3 px-3 border border-white/10 justify-between">
                          <div className="w-full text-left truncate">
                            {field.value ? field.value : <span className="opacity-50">Select a service</span>}
                          </div>
                        </SelectTrigger>

                        <SelectContent className="mt-1 rounded-lg bg-(--color-dark-2) border-(--color-border-1) text-(--color-light-5)">
                          <SelectItem value="PR & Media Outreach.">PR & Media Outreach.</SelectItem>
                          <SelectItem value="Content & Copywriting.">Content & Copywriting.</SelectItem>
                          <SelectItem value="Web Design & Development.">Web Design & Development.</SelectItem>
                          <SelectItem value="Brand Strategy & Identity.">Brand Strategy & Identity.</SelectItem>
                          <SelectItem value="Influencer & Community Marketing.">Influencer & Community Marketing.</SelectItem>
                          <SelectItem value="Analytics & Performance Tracking.">Analytics & Performance Tracking.</SelectItem>
                          <SelectItem value="Marketing">Marketing</SelectItem>
                          <SelectItem value="Branding">Branding</SelectItem>
                          <SelectItem value="Web3 PR">Web3 PR</SelectItem>
                        </SelectContent>
                      </Select>
                    </FormControl>
                    <FormMessage className="text-red-400 text-xs mt-1" />
                  </FormItem>
                )}
              />
            </div>
            <div className="mt-4">
              <FormField
                control={form.control}
                name="website"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-sm font-medium">Website URL</FormLabel>
                    <FormControl>
                      <Input
                        {...field}
                        placeholder="https://your-site.com"
                        className="mt-1 rounded-lg bg-(--color-light-3) py-3 px-4 border border-white/10 focus:outline-none focus:ring-2 focus:ring-primary"
                        disabled={loading}
                      />
                    </FormControl>
                  </FormItem>
                )}
              />
            </div>
            <div className="mt-4">
              <FormField
                control={form.control}
                name="project"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-sm font-medium">Project details</FormLabel>
                    <FormControl>
                      <Textarea
                        {...field}
                        rows={6}
                        placeholder="Describe the scope, timeline, budget or any reference links..."
                        className="mt-1 rounded-lg bg-(--color-light-3) py-3 px-4 border border-white/10 focus:outline-none focus:ring-2 focus:ring-primary"
                        disabled={loading}
                      />
                    </FormControl>
                    <FormMessage className="text-red-400 text-xs mt-1" />
                  </FormItem>
                )}
              />
            </div>
            <div className="mt-6 flex flex-col gap-3">
              <Button
                type="submit"
                disabled={loading}
                className="w-full rounded-full bg-primary hover:brightness-95 py-3 text-sm font-semibold"
              >
                {loading ? "Sending..." : "Send my enquiry"}
              </Button>

              {serverMessage && (
                <div className="text-sm text-green-400">{serverMessage}</div>
              )}

              {submitError && (
                <div className="text-sm text-yellow-300">
                  {String(submitError)}
                </div>
              )}
            </div>
          </form>
        </Form>
      </div>
    </div>
  );
}
