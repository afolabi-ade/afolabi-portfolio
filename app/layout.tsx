
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Afolabi Ademolu | Frontend Developer | React & Next.js Developer",
  description:
    "Afolabi Ademolu is a Frontend Developer from Nigeria specialising in React, Next.js, JavaScript, TypeScript and responsive web development. Available for remote opportunities, freelance projects and website development.",
  keywords: [
    "Afolabi Ademolu",
    "Frontend Developer",
    "React Developer",
    "Next.js Developer",
    "JavaScript Developer",
    "TypeScript Developer",
    "Web Developer Nigeria",
    "Remote Frontend Developer",
    "Freelance Web Developer",
    "Responsive Web Design",
    "Website Development Nigeria",
    "HTML",
    "CSS",
    "Tailwind CSS",
  ],
  authors: [{ name: "Afolabi Ademolu" }],
  creator: "Afolabi Ademolu",
  openGraph: {
    title: "Afolabi Ademolu | Frontend Developer",
    description:
      "Explore my frontend development projects, skills and web development services.",
    type: "website",
    locale: "en_NG",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
