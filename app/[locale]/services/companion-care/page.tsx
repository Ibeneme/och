import React from "react";
import CompanionCareComp from "@/src/components/services/CompanionCareComp/CompanionCareComp";
import { pageMetadata } from "@/app/seo";
import { withPageSchema } from "@/app/page-schema";

export const generateMetadata = pageMetadata("companionCare");

const page = () => {
  return (
    <div>
      <CompanionCareComp />
    </div>
  );
};

export default withPageSchema("companionCare", page);
