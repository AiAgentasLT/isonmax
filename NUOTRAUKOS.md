# 📸 KATEGORIJŲ NUOTRAUKŲ VADOVAS

## 🎯 Kaip Įkelti Savo Nuotraukas

### 1️⃣ Paruoškite Nuotraukas

Pavadinkite savo nuotraukas taip:
- `konteineriai.jpg` - konteinerių kategorija
- `priekabos.jpg` - priekabų kategorija
- `kausai.jpg` - kaušų kategorija
- `rampos.jpg` - rampų kategorija

### 2️⃣ Įkelkite Nuotraukas

Įkelkite jas į šį katalogą:
```
/public/images/categories/
```

Pavyzdžiui:
```
/public/images/categories/konteineriai.jpg
/public/images/categories/priekabos.jpg
/public/images/categories/kausai.jpg
/public/images/categories/rampos.jpg
```

### 3️⃣ Viskas Paruošta!

Sistema automatiškai rodys jūsų nuotraukas. Jei nuotrauka nerasta - rodys gradientinį foną su ikona.

---

## 📐 Nuotraukų Reikalavimai

### Optimalus Dydis
- **Santykis:** 16:9 (platus)
- **Rezoliucija:** 1600x900px arba 1920x1080px
- **Failų dydis:** iki 500KB

### Palaikomi Formatai
- ✅ JPG/JPEG
- ✅ PNG
- ✅ WEBP

---

## 🎨 Kategorijų Sąrašas

| Kategorija | Failo Pavadinimas | Slug |
|------------|-------------------|------|
| 🏗️ Konteineriai | `konteineriai.jpg` | konteineriai |
| 🚜 Durpinės priekabos | `priekabos.jpg` | priekabos |
| 🪣 Kaušai | `kausai.jpg` | kausai |
| 📐 Rampos | `rampos.jpg` | rampos |

---

## 💡 Patarimai

### ✅ Geros Nuotraukos
- Aiškus produktas centre
- Geras apšvietimas
- Profesionali kompozicija
- Tinkamas kontrastas

### ❌ Vengtina
- Per tamsios nuotraukos
- Neaiškios/nesufokusuotos
- Per daug elementų fone
- Per maža rezoliucija

---

## 🔧 Pažangus Naudojimas

### Norite Pakeisti Nuotraukų Kelius?

Redaguokite `/src/pages/Home.tsx` failą (apie ~179 liniją):

```typescript
const categoryImages: Record<string, string> = {
  'konteineriai': '/images/categories/konteineriai.jpg',
  'priekabos': '/images/categories/priekabos.jpg',
  'kausai': '/images/categories/kausai.jpg',
  'rampos': '/images/categories/rampos.jpg'
};
```

### Norite Pakeisti Aprašymus?

Redaguokite `/src/pages/Home.tsx` failą (apie ~98 liniją):

```typescript
const productCategories = [
  {
    id: 'containers',
    title: 'Konteineriai',
    slug: 'konteineriai',
    icon: Container,
    description: 'Jūsų aprašymas čia',
  },
  // ...
];
```

---

## 🖼️ Nuotraukų Optimizavimas

### Rekomenduojami Įrankiai

1. **TinyPNG** - https://tinypng.com/
   - Nemokamas online optimizatorius
   - Sumažina failų dydį iki 70%

2. **Squoosh** - https://squoosh.app/
   - Google įrankis
   - Palaiko WEBP formatą

3. **ImageOptim** (Mac)
   - Desktop aplikacija
   - Batch processing

---

## 🚀 Automatinis Fallback

Jei nuotrauka neužsikrauna, sistema automatiškai:
- ✅ Rodo spalvotą gradientą
- ✅ Rodo kategoriją atitinkančią ikoną
- ✅ Išlaiko visą funkcionalumą

**Jūsų svetainė visada atrodys profesionaliai!**

---

## 📞 Pagalba

Jei kilo klausimų:
1. Patikrinkite ar failai teisingai pavadinti
2. Patikrinkite ar failai yra `/public/images/categories/` kataloge
3. Patikrinkite failo formatą (JPG/PNG/WEBP)
4. Atnaujinkite naršyklę (Ctrl+Shift+R arba Cmd+Shift+R)
