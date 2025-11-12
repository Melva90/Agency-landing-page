"use client";

import { useState } from "react";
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
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      fullName: "",
      email: "",
      telegram: "",
      service: "",
      website: "",
      project: "",
    },
  });

  const { createEnquiry, loading, error: submitError, success } = useCreateEnquiry();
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
    <Form {...form}>
      <form
        onSubmit={form.handleSubmit(onSubmit)}
        className="w-full max-w-lg space-y-4 sm:space-y-4 lg:space-y-2 font-host"
      >
        <FormField
          control={form.control}
          name="fullName"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="text-sm">Full Name</FormLabel>
              <FormControl>
                <Input
                  {...field}
                  className="bg-(--color-light-3) py-5 border-none rounded-none focus-visible:ring-0"
                  disabled={loading}
                />
              </FormControl>
              <FormMessage className="text-red-400 text-xs" />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="email"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="text-sm">Email Address</FormLabel>
              <FormControl>
                <Input
                  {...field}
                  className="bg-(--color-light-3) py-5 border-none rounded-none focus-visible:ring-0"
                  disabled={loading}
                />
              </FormControl>
              <FormMessage className="text-red-400 text-xs" />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="telegram"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="text-sm">Telegram</FormLabel>
              <FormControl>
                <Input
                  {...field}
                  className="bg-(--color-light-3) py-5 border-none rounded-none focus-visible:ring-0"
                  disabled={loading}
                />
              </FormControl>
              <FormMessage className="text-red-400 text-xs" />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="service"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="text-sm">Service</FormLabel>
              <FormControl>
                <Select onValueChange={field.onChange} value={field.value} disabled={loading}>
                  <SelectTrigger className="bg-(--color-light-3) py-5 border-none rounded-none focus-visible:ring-0 justify-end" />
                  <SelectContent className="bg-(--color-dark-2) border-(--color-border-1) text-(--color-light-5)">
                    <SelectItem value="marketing">Marketing</SelectItem>
                    <SelectItem value="branding">Branding</SelectItem>
                    <SelectItem value="web3">Web3 PR</SelectItem>
                  </SelectContent>
                </Select>
              </FormControl>
              <FormMessage className="text-red-400 text-xs" />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="website"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="text-sm">Website URL</FormLabel>
              <FormControl>
                <Input
                  {...field}
                  className="bg-(--color-light-3) py-5 border-none rounded-none focus-visible:ring-0"
                  disabled={loading}
                />
              </FormControl>
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="project"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="text-sm">Project</FormLabel>
              <FormControl>
                <Textarea
                  {...field}
                  className="bg-(--color-light-3) py-5 border-none rounded-none focus-visible:ring-0"
                  rows={4}
                  disabled={loading}
                />
              </FormControl>
              <FormMessage className="text-red-400 text-xs" />
            </FormItem>
          )}
        />

        <div className="pt-6">
          <Button
            type="submit"
            disabled={loading}
            className="w-full rounded-full border-2 border-(--color-dark-3) bg-transparent hover:bg-(--color-light-9) hover:text-(--color-light-10) transition-all py-5 sm:py-6 text-sm font-semibold"
          >
            {loading ? "Sending..." : "SEND MY ENQUIRY"}
          </Button>
        </div>

        {serverMessage && (
          <div className="mt-2 text-sm text-green-400 wrap-break-word">
            {serverMessage}
          </div>
        )}

        {submitError && (
          <div className="mt-2 text-sm text-yellow-300 wrap-break-word">
            {String(submitError)}
          </div>
        )}
      </form>
    </Form>
  );
}
