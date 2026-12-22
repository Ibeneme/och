import React from "react";
import MedicationManagementComp from "@/src/components/services/MedicationManagementComp/MedicationManagementComp";
import { pageMetadata } from "@/app/seo";
import { withPageSchema } from "@/app/page-schema";

export const generateMetadata = pageMetadata("medicationManagement");

const page = () => {
  return (
    <div>
      <MedicationManagementComp />
    </div>
  );
};

export default withPageSchema("medicationManagement", page);
