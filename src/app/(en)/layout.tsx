import "../globals.css";
import LocaleRootLayout from "@/components/layout/LocaleRootLayout";

export default function EnglishRootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return <LocaleRootLayout locale="en">{children}</LocaleRootLayout>;
}
