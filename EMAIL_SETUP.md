# El. pašto funkcionalumo konfigūracija

## Dabartinis el. paštas
Visur svetainėje naudojamas: **info.isonlt@gmail.com**

## Kaip veikia el. pašto siuntimas

Svetainėje yra 3 kontaktų formos:
1. **Pagrindinis puslapis** - Greita užklausa
2. **Kontaktų puslapis** - Pilna kontaktų forma
3. **Produktų detalių puslapis** - Pasiūlymo forma

### Siuntimo metodai

Sistema palaiko 2 siuntimo metodus:

#### 1. EmailJS (Rekomenduojama)
EmailJS leidžia siųsti el. laiškus tiesiai iš naršyklės be backend'o.

**Kaip įjungti:**
1. Užsiregistruokite: https://dashboard.emailjs.com/
2. Sukurkite Service (pvz., Gmail)
3. Sukurkite Template
4. Atidarykite `.env` failą
5. Užpildykite šias reikšmes:
```
VITE_EMAILJS_SERVICE=your_service_id
VITE_EMAILJS_TEMPLATE=your_template_id
VITE_EMAILJS_PUBLIC=your_public_key
```

**EmailJS Template kintamieji:**
- `from_name` - Vartotojo vardas
- `company` - Įmonės pavadinimas (jei nurodyta)
- `reply_to` - Vartotojo el. paštas
- `message` - Žinutės tekstas
- `subject` - Temos eilutė

#### 2. Mailto (Fallback)
Jei EmailJS nesukonfigūruotas, sistema automatiškai naudoja `mailto:` nuorodas.

**Kaip veikia:**
- Atidaro vartotojo numatytąjį el. pašto klientą
- Automatiškai užpildo gavėją (info.isonlt@gmail.com)
- Automatiškai užpildo temą ir žinutę
- Vartotojas paspaudžia "Siųsti" savo el. pašto kliente

## Failų pridėjimas

Formos palaiko šių tipų failų pridėjimą:
- STEP (.step, .stp)
- DXF (.dxf)
- DWG (.dwg)
- PDF (.pdf)

**Apribojimai:**
- Maksimalus bendras dydis: 25 MB
- Failų informacija pridedama prie žinutės teksto

**Pastaba:** Failai NEPERDUODAMI per EmailJS dėl dydžio apribojimų. Vartotojas turi juos pridėti rankiniu būdu el. laiške arba galima naudoti Supabase Storage.

## Failų vietos, kuriose naudojamas el. paštas

1. **src/lib/email.ts** - Pagrindinis el. pašto siuntimo modulis
2. **src/pages/Home.tsx** - El. pašto nuoroda pagrindiniame puslapyje
3. **src/pages/Contact.tsx** - Kontaktų forma ir el. pašto nuoroda
4. **src/pages/ProductDetail.tsx** - "Siųsti brėžinius" funkcionalumas
5. **src/components/QuoteModal.tsx** - Pasiūlymo modalinis langas

## Testavimas

### EmailJS testas
1. Sukonfiguruokite EmailJS kredencialus `.env` faile
2. Paleiskite svetainę: `npm run dev`
3. Atidarykite kontaktų formą
4. Užpildykite formą ir pabandykite siųsti
5. Turėtumėte gauti el. laišką į EmailJS sukonfigūruotą adresą

### Mailto testas
1. Užkomentuokite EmailJS kredencialus `.env` faile
2. Paleiskite svetainę: `npm run dev`
3. Atidarykite kontaktų formą
4. Užpildykite formą ir pabandykite siųsti
5. Turėtų atidaryti jūsų numatytąjį el. pašto klientą su užpildyta forma

## Privatumo politika

Visos formos reikalauja, kad vartotojas sutiktų su privatumo politika prieš siunčiant.
Privatumo politikos puslapis: `/privatumo-politika`
