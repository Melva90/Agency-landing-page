"use client";

import Image from "next/image";
import EnquiryForm from "./enquiry-form";
import { Card } from "@/components/ui/card";


export default function EnquiryPage() {
  return (
    <section className="font-instrument min-h-screen w-full flex flex-col lg:flex-row bg-black text-(--color-light-5) font-host overflow-hidden">
      <Card className="w-full lg:w-[50%] text-(--color-light-5) flex flex-col justify-center items-center lg:items-end text-center lg:text-end px-6 sm:px-10 lg:px-20 py-14 sm:py-16 lg:py-20 lg:-mt-30 relative font-host bg-transparent border-transparent shadow-none">
        <div className="mb-10 sm:mb-12 lg:mb-3">
          <div className="border border-(--color-dark-3) rounded-full px-6 py-2 sm:px-8 sm:py-3 inline-block mb-5 sm:mb-6 mt-10">
            <p className="uppercase text-(--color-dark-3) font-semibold tracking-[0.25em] text-sm sm:text-lg">Join Our</p>
          </div>
          <h1 className="font-host text-4xl sm:text-5xl lg:text-5xl leading-[1.2]">
            Crypto <br /> Marketing <br /> Crew
          </h1>
        </div>

        <div className="border-t border-gray-700 w-full max-w-md pt-6 sm:pt-8 flex flex-col sm:flex-row justify-between sm:justify-end gap-8 sm:gap-10 text-sm sm:text-base">
          <div className="text-center sm:text-right">
            <p className="italic mb-2">Don’t Like Forms? No Problem.</p>
            <p className="text-(--color-light-1)">If forms aren’t your thing, you can reach us directly — we love good emails.</p>
            <p>ncglobalmedia@gmail.com</p>
          </div>

          <div className="text-center sm:text-right">
            <p className="italic mb-2">Interested in joining our team?</p>
            <p className="text-(--color-light-1)">Send your resume and portfolio to our email — let’s build the future of Web3 together.</p>
            <p>careers@ncglobalmedia.com</p>
          </div>
        </div>

        <div className="absolute bottom-0 sm:bottom-10 right-1/2 translate-x-1/2 lg:right-20 lg:translate-x-0 lg:bottom-34">
          <Image src="/assets/updown.png" alt="Logo Icon" width={70} height={70} className="opacity-90 sm:w-20 lg:w-22" />
        </div>
      </Card>
      <div className="w-full lg:w-[50%] flex justify-center lg:justify-start items-center px-6 sm:px-10 lg:px-12 py-10 sm:py-16 lg:py-20 lg:mt-18">
        <EnquiryForm />
      </div>
    </section>
  );
}


