import type { NextConfig } from "next";
const config: NextConfig = {
  devIndicators: false,
  async redirects() {
    return ["about", "projects", "services", "contact"].map((section) => ({
      source: "/" + section,
      destination: "/#" + section,
      permanent: false,
    }));
  },
};
export default config;
