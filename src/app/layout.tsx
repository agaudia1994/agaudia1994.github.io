import type { Metadata } from "next";
import "./globals.css";
import { profile } from "@/data/profile";

export const metadata: Metadata = {
  title: "Arvin Gaudia | Software Developer",
  description: "Arvin Velasquez Gaudia's developer portfolio. Explore web applications, .NET development, realtime systems, and practical software projects.",
  openGraph: { title: "Arvin Gaudia | Software Developer", description: "Practical systems. Thoughtful interfaces. Explore my work and development experience.", type: "website" },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const person = { "@context": "https://schema.org", "@type": "Person", name: "Arvin Velasquez Gaudia", jobTitle: profile.role, sameAs: [profile.github] };
  return <html lang="en"><body><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(person) }} />{children}</body></html>;
}
