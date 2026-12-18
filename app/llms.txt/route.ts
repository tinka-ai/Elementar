// llms.txt servit prin route handler ca să aibă Content-Type cu charset=utf-8
// (ca fișier static din /public, browserele afișau diacriticele greșit).
export const dynamic = "force-static"

const LLMS_TXT = `# ELEMENTAR — Parc de Știință și Curiozități

> ELEMENTAR este un parc interactiv de știință din Chișinău, situat pe Bd. Mircea cel Bătrân 20/1, etajul 3, unde copiii și adolescenții învață prin experimente practice de fizică, chimie, biologie și astronomie. Parcul este dedicat copiilor, familiilor și excursiilor școlare.

Parcul a fost creat de A.O. „Pro-Elementary”, cu suportul financiar al Suediei, prin intermediul Fundației „Est-Europene”, și funcționează din 2023.

## Ce oferim

- Experimente interactive de fizică
- Demonstrații de chimie
- Zone tematice de astronomie
- Ateliere practice pentru copii
- Programe pentru excursii școlare

## Domenii științifice

- Fizică: experimente cu electricitate, magnetism, mecanică și optică
- Chimie: reacții spectaculoase și experimente interactive sigure
- Biologie: de la celule microscopice la ecosisteme complexe
- Astronomie: sistemul solar, stelele și galaxiile
- Matematică: puzzle-uri, jocuri logice și demonstrații vizuale
- Psihologie și Percepție: experimente cu iluzii optice și cognitive

## Cui ne adresăm

- Copii
- Adolescenți
- Familii
- Școli și grupuri organizate

## Informații pentru vizită

- Program: marți – duminică, 10:00 – 20:00 (ultimele intrări la 19:00). Luni: închis.
- Excursia cu ghid durează 30 de minute. În timpul săptămânii este inclusă în prețul biletului. Sâmbătă și duminică costă 100 lei, cu rezervare din timp; fără programare, excursia se face doar dacă este ghid liber.
- Rezervări și detalii la telefon: 069 830 702. Pentru grupuri: 068 817 781.
- Copiii sub 9 ani trebuie să fie însoțiți și supravegheați permanent de un adult.
- În incintă este o cafenea. Nu se permite introducerea de alimente din exterior.

## Tarife

- Copil (4–17 ani): 200 lei
- Adult (18+): 150 lei
- 1 adult + 1 copil: 300 lei
- 1 adult + 2 copii: 500 lei
- 2 adulți + 1 copil: 400 lei
- Acces gratuit: copiii sub 4 ani și seniorii de peste 80 de ani.

## Grupuri și evenimente

Excursii școlare, zile de naștere, baluri de absolvire și evenimente tematice. Detalii și rezervări: 068 817 781.

## Contact

- Adresă: Bd. Mircea cel Bătrân 20/1, etajul 3, MD-2044, Chișinău, Republica Moldova
- Telefon pentru detalii și programări: +373 69 830 702
- Telefon pentru grupuri: +373 68 817 781
- Email: contact@elementar.md
- Facebook: https://www.facebook.com/elementar.md
- Instagram: https://www.instagram.com/elementar.md

## Pagini principale

- [Acasă](https://elementar.md/): prezentarea parcului, tarife și întrebări frecvente
- [Despre](https://elementar.md/despre): cine suntem, ce oferim, misiunea
- [Domenii](https://elementar.md/domenii): domeniile științifice din parc
- [Întrebări frecvente](https://elementar.md/faq): program, rezervări, tarife, acces
- [Contact](https://elementar.md/contact): adresă, telefoane, program
- [Excursii școlare în Chișinău](https://elementar.md/excursii-scolare-chisinau): informații pentru clase și grupuri
- [Excursie școlară STEM](https://elementar.md/excursie-scolara-stem-chisinau)
- [Activități educative pentru copii în Chișinău](https://elementar.md/activitati-educative-copii-chisinau)
- [Activități pentru copii în weekend](https://elementar.md/activitati-copii-chisinau-weekend)
- [Ghiduri educative](https://elementar.md/ghiduri): ghiduri pentru părinți și profesori
`

export function GET() {
  return new Response(LLMS_TXT, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  })
}
