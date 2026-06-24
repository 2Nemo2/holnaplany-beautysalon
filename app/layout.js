import { Playfair_Display, Lato, Great_Vibes } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
});
const lato = Lato({
  subsets: ["latin"],
  weight: ["300", "400", "700"],
  variable: "--font-lato",
});
const greatVibes = Great_Vibes({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-great-vibes",
});
export const metadata = {
  title: "Holnaplány Beautysalon",
  description:
    "Megújulás a tekintetedtől a lépteidig! Manikűr, körömépítés, masszázs, pedikűr és szempilla Budapest V. kerületében.",
  keywords:
    "köröm, manikűr, körömépítés, masszázs, pedikűr, szempilla, beautysalon, Budapest",
  openGraph: {
    title: "Holnaplány Beautysalon",
    description: "Megújulás a tekintetedtől a lépteidig!",
    locale: "hu_HU",
    type: "website",
  },
};
export default function RootLayout({ children }) {
  return (
    <html lang="hu">
      <body
        className={`${playfair.variable} ${lato.variable} ${greatVibes.variable}`}
      >
        <Navbar />
        {children}
      </body>
    </html>
  );
}
