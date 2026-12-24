import HomePage from "@/src/components/home_components/HomePage";
import { pageMetadata } from "@/app/seo";
import { withPageSchema } from "@/app/page-schema";

export const generateMetadata = pageMetadata("home");

function Home() {
  return <HomePage />;
}

export default withPageSchema("home", Home);
