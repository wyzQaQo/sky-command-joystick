import type { Metadata } from "next";
import HomePageView from "@/components/pages/HomePageView";
import { buildHomeMetadata } from "@/lib/seo-metadata";

export const metadata: Metadata = buildHomeMetadata("en");

export default function EnglishHomePage() {
  return <HomePageView locale="en" />;
}
