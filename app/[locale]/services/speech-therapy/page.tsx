import React from "react";
import SpeechTherapyComponent from "@/src/components/services/SpeechTherapy/SpeechTherapy";
import { pageMetadata } from "@/app/seo";
import { withPageSchema } from "@/app/page-schema";

export const generateMetadata = pageMetadata("speechTherapy");

const page = () => {
  return (
    <div>
      <SpeechTherapyComponent/>
    </div>
  );
};

export default withPageSchema("speechTherapy", page);
