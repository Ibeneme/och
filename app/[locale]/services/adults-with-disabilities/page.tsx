import React from "react";
import AdultsWithDisabilitiesComp from "@/src/components/services/adults-with-disabilities/adults-with-disabilities";
import { pageMetadata } from "@/app/seo";
import { withPageSchema } from "@/app/page-schema";

export const generateMetadata = pageMetadata("adultsWithDisabilities");

const page = () => {
  return (
    <div>
      <AdultsWithDisabilitiesComp />
    </div>
  );
};

export default withPageSchema("adultsWithDisabilities", page);
