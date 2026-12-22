import React from "react";
//import ContactPage from "@/src/components/Contact/ContactPage";
import RequestCarePage from "@/src/components/request-care/page";
import { pageMetadata } from "@/app/seo";
import { withPageSchema } from "@/app/page-schema";

export const generateMetadata = pageMetadata("contact");

const page = () => {
  return (
    <div>
        <RequestCarePage sourcePage="/contact" />
      {/* <ContactPage /> */}
    </div>
  );
};

export default withPageSchema("contact", page);
