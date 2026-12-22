import React from "react";
import VeteranCareComp from "@/src/components/services/VeteranCareComp/VeteranCareComp";
import { pageMetadata } from "@/app/seo";
import { withPageSchema } from "@/app/page-schema";

export const generateMetadata = pageMetadata("veteranCare");

const page = () => {
  return (
    <div>
      <VeteranCareComp />
    </div>
  );
};

export default withPageSchema("veteranCare", page);
