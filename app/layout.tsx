import Navbar from "./components/Navbar";
import { Quantico } from "next/font/google";
import "./globals.css";

const quantico = Quantico({
  subsets: ["latin"],
  weight: [ "700"],
});

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={quantico.className}>
        <Navbar />
        {children}
      </body>
    </html>
  );
}