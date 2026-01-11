# ISON Admin Sistema - Vadovas

## Kas sukurta?

Sukurta pilna admin panelė ISON produktų katalogo valdymui su šiais funkcionalumais:

### ✅ Funkcijos

1. **Autentifikacija**
   - Saugus prisijungimas su Supabase Auth
   - Admin setup puslapis pirmo vartotojo sukūrimui

2. **Dashboard**
   - Statistika: produktų, kategorijų ir nuotraukų skaičius
   - Greita navigacija į valdymo skiltis

3. **Produktų valdymas**
   - ✅ Produktų sąrašas su paieška
   - ✅ Naujo produkto kūrimas
   - ✅ Produkto redagavimas
   - ✅ Produkto trynimas
   - ✅ Daugiakalbis turinys (LT/EN/RU)
   - ✅ Savybių valdymas

4. **Kategorijų valdymas**
   - ✅ Kategorijų sąrašas
   - ✅ Naujos kategorijos kūrimas
   - ✅ Kategorijos redagavimas
   - ✅ Kategorijos trynimas
   - ✅ Daugiakalbis turinys (LT/EN/RU)
   - ✅ Eilės tvarkos valdymas

## Kaip pradėti?

### 1. Sukurkite pirmą admin vartotoją

1. Atidarykite: **http://localhost:5173/admin/setup**
2. Įveskite:
   - El. paštas: `admin@ison.lt` (arba bet kokį kitą)
   - Slaptažodis: minimum 6 simboliai (pvz: `IsonAdmin2024`)
3. Spauskite "Sukurti admin vartotoją"

### 2. Prisijunkite

1. Eikite į: **http://localhost:5173/admin/login**
2. Įveskite savo el. paštą ir slaptažodį
3. Spauskite "Prisijungti"

### 3. Valdykite turinį

Po prisijungimo galite:
- Pridėti naujus produktus
- Redaguoti esamus produktus
- Kurti kategorijas
- Organizuoti produktus pagal kategorijas
- Valdyti visą turinį trimis kalbomis

## Admin puslapiai

| URL | Aprašymas |
|-----|-----------|
| `/admin/setup` | Pirmo admin vartotojo sukūrimas |
| `/admin/login` | Prisijungimas |
| `/admin/dashboard` | Pagrindinė admin panelė |
| `/admin/products` | Produktų sąrašas |
| `/admin/products/new` | Naujo produkto kūrimas |
| `/admin/products/edit/:id` | Produkto redagavimas |
| `/admin/categories` | Kategorijų valdymas |

## Duomenų bazės struktūra

### Lentelės

1. **products** - Produktų informacija
   - Daugiakalbiai laukai (LT/EN/RU)
   - Savybės (features)
   - Nuoroda į kategoriją
   - Eilės tvarka

2. **categories** - Kategorijos
   - Daugiakalbiai laukai (LT/EN/RU)
   - Nuotrauka
   - Eilės tvarka

3. **product_images** - Produktų nuotraukos
   - Susietos su produktais
   - Eilės tvarka

### Saugumas

- ✅ Row Level Security (RLS) įjungtas visoms lentelėms
- ✅ Viešas skaitymas visiems (products, categories, product_images)
- ✅ Rašymas tik autentifikuotiems vartotojams (admins)

## Deploy

Projektas jau paruoštas deploy'inimui:

```bash
npm run build
```

Build'as sukurtas `dist/` aplanke ir gali būti deploy'intas į bet kurią statinių failų hosting platformą (Netlify, Vercel, Cloudflare Pages, ir t.t.).

## Prisijungimo duomenys

Po admin vartotojo sukūrimo per `/admin/setup`:
- **El. paštas**: Jūsų pasirinktas
- **Slaptažodis**: Jūsų pasirinktas (minimum 6 simboliai)

## Problemos?

### Negaliu prisijungti
- Įsitikinkite, kad sukūrėte vartotoją per `/admin/setup`
- Patikrinkite ar Supabase .env kintamieji teisingi
- Patikrinkite ar naudojate teisingą el. paštą ir slaptažodį

### Negali išsaugoti produkto
- Patikrinkite ar esate prisijungę
- Įsitikinkite, kad slug laukas unikalus
- Pažiūrėkite console klaidų pranešimus

### Klausimai?
Susisiekite: emilis@ison.lt
