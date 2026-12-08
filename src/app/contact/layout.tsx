import type { Metadata } from "next";
import { pageMetadata } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: "Contact Us & Schedule a Tour",
  description:
    "Contact Kompassionate Care at 5110 SE Drake Rd, Hillsboro, OR 97123. Call (503) 443-8325 or book a personal tour of our adult foster care home.",
  path: "/contact",
});

export default function ContactLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return children;
}
