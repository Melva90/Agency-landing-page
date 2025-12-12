import { Suspense } from "react";
import Enquiry from "@/views/enquiry";

export default function HomePage() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <Enquiry />
    </Suspense>
  );
}
