import React, { Suspense } from "react";
import CaseStudyClient from "./CaseStudyClient";

export default function Page() {
  return (
    <main className="bg-white text-black">
      <Suspense fallback={<div />}>
        <CaseStudyClient />
      </Suspense>
    </main>
  );
}
