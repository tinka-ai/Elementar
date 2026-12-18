import type { Metadata } from "next"
import { ELEMENTAR } from "@/lib/entity"
import ContactClient from "./ContactClient"

export const metadata: Metadata = {
  title: "Contact — Program, adresă și telefon",
  description:
    "Contactează ELEMENTAR: Bd. Mircea cel Bătrân 20/1, etajul 3, Chișinău. Telefon 069 830 702, program Marți-Duminică 10:00-20:00 (Luni închis). Fără formular — scrii sau suni direct.",
  alternates: {
    canonical: `${ELEMENTAR.url}/contact`,
  },
  openGraph: {
    title: "Contact ELEMENTAR — Mircea cel Bătrân 20/1, Chișinău",
    description: "Adresă, telefon și program de vizitare pentru ELEMENTAR, parcul de știință din Chișinău, Mircea cel Bătrân 20/1.",
    url: `${ELEMENTAR.url}/contact`,
  },
}

export default function ContactPage() {
  return <ContactClient />
}
