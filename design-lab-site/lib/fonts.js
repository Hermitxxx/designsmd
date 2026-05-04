import {
  DM_Sans,
  Fira_Code,
  IBM_Plex_Sans,
  Inter,
  JetBrains_Mono,
  Manrope,
  Nunito_Sans,
  Plus_Jakarta_Sans,
  Public_Sans,
  Rubik,
  Space_Grotesk,
  Work_Sans
} from "next/font/google";

const inter = Inter({ subsets: ["latin"], display: "swap" });
const dmSans = DM_Sans({ subsets: ["latin"], display: "swap" });
const spaceGrotesk = Space_Grotesk({ subsets: ["latin"], display: "swap" });
const jetBrainsMono = JetBrains_Mono({ subsets: ["latin"], display: "swap" });
const firaCode = Fira_Code({ subsets: ["latin"], display: "swap" });
const rubik = Rubik({ subsets: ["latin"], display: "swap" });
const manrope = Manrope({ subsets: ["latin"], display: "swap" });
const plusJakarta = Plus_Jakarta_Sans({ subsets: ["latin"], display: "swap" });
const ibmPlex = IBM_Plex_Sans({ subsets: ["latin"], display: "swap" });
const nunito = Nunito_Sans({ subsets: ["latin"], display: "swap" });
const workSans = Work_Sans({ subsets: ["latin"], display: "swap" });
const publicSans = Public_Sans({ subsets: ["latin"], display: "swap" });

const fontMap = {
  Inter: inter.className,
  "Geist Mono": jetBrainsMono.className,
  "Geist Sans": dmSans.className,
  "SF Pro Display": dmSans.className,
  "SF Pro Text": dmSans.className,
  "Soehne": manrope.className,
  Circular: nunito.className,
  "Coinbase Sans": ibmPlex.className,
  "Mark Pro": plusJakarta.className,
  Graphik: workSans.className,
  "IBM Plex Sans": ibmPlex.className,
  "Public Sans": publicSans.className,
  "JetBrains Mono": jetBrainsMono.className,
  "Fira Code": firaCode.className,
  "Space Grotesk": spaceGrotesk.className,
  Rubik: rubik.className
};

export function getBrandFontClass(fontFamily) {
  return fontMap[fontFamily] || inter.className;
}
