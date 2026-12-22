import React from "react";
import FallPreventionComp from "@/src/components/services/FallPreventionComp/FallPreventionComp";
import { pageMetadata } from "@/app/seo";
import { withPageSchema } from "@/app/page-schema";

export const generateMetadata = pageMetadata("fallPrevention");

const page = () => {
  return (
    <div>
      <FallPreventionComp />
    </div>
  );
};

export default withPageSchema("fallPrevention", page);
