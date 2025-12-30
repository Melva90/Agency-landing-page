"use client";

import { useEffect, useState } from "react";
import CaseStudy from "@/views/latest-casestudy";

const HomePage = () => {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 500);
    return () => clearTimeout(timer);
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-neutral-900">
        <div className="flex items-center gap-3 text-sm text-gray-300">
          <span className="w-5 h-5 rounded-full border-2 border-gray-500 border-t-white animate-spin" />
          Loading content…
        </div>
      </div>
    );
  }

  return <CaseStudy />;
};

export default HomePage;
