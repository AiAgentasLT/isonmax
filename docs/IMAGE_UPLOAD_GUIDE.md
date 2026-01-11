# Nuotraukų įkėlimo ir optimizavimo gidas

## 🎯 Tikslas
Sukurti efektyvią, greitai įsikraunančią nuotraukų sistemą ISON LT svetainei.

## 📁 Katalogų struktūra

```
public/images/
├── products/
│   ├── buckets/           # Kaušai (8 produktai)
│   ├── grapples/          # Griebtuvai (6 produktai)
│   ├── spreaders/         # Skleisti ir maišyti (3 produktai)
│   ├── blades/            # Stumdyti ir lyginti (3 produktai)
│   ├── trailers/          # Priekabos (4 produktai)
│   ├── mounting/          # Tvirtinimo elementai (4 produktai)
│   └── special/           # Specialūs priedai (7 produktai)
├── categories/            # Kategorijų hero nuotraukos
├── hero/                  # Pagrindinio puslapio nuotraukos
└── gallery/              # Galerijos nuotraukos
```

## 📸 Nuotraukų tipai kiekvienam produktui

### Rekomenduojamos nuotraukos:
1. **`produktas-main.webp`** - Pagrindinė nuotrauka (privaloma)
2. **`produktas-side.webp`** - Šoninė nuotrauka (rekomenduojama)
3. **`produktas-detail.webp`** - Detalės nuotrauka (papildoma)
4. **`produktas-action.webp`** - Darbo nuotrauka (papildoma)

## 🔧 Optimizavimo reikalavimai

### Dydžiai:
- **Pagrindinės**: 800x600px (4:3 santykis)
- **Hero nuotraukos**: 1920x1080px (16:9 santykis)
- **Thumbnail**: 400x300px (4:3 santykis)

### Formatai (prioriteto tvarka):
1. **WebP** - pirmas pasirinkimas (90% mažesni failai)
2. **JPEG** - fotografijoms
3. **PNG** - tik logotipams su skaidriu fonu

### Kokybė:
- **WebP**: 80-85%
- **JPEG**: 75-80%
- **Maksimalus dydis**: 200KB produktams, 500KB hero

## 🛠️ Optimizavimo įrankiai

### Online įrankiai:
1. **Squoosh** - https://squoosh.app/ (Google)
2. **TinyPNG** - https://tinypng.com/
3. **Convertio** - https://convertio.co/

### Nustatymai Squoosh:
- Format: WebP
- Quality: 80
- Resize: 800x600 (produktams)

## 📋 Produktų sąrašas pagal kategorijas

### 1. Kaušai (buckets/) - 8 produktai:
- `universalus-kausas-main.webp`
- `ekskavatoriaus-planiravimo-kausas-main.webp`
- `hidraulinis-planiravimo-kausas-main.webp`
- `lengvu-medziagu-kausas-main.webp`
- `universalus-kausas-su-griebtuvu-main.webp`
- `lyginimo-kausas-main.webp`
- `betono-maisymo-kausas-main.webp`
- `krautuvu-sniego-kausas-main.webp`

### 2. Griebtuvai (grapples/) - 6 produktai:
- `dvieju-zandu-kausas-main.webp`
- `dvieju-zandu-kausas-cbs-main.webp`
- `rastu-griebtuvas-main.webp`
- `universalus-griebtuvai-hardox-main.webp`
- `akmenu-zvyro-kausas-main.webp`
- `daugiafunkcis-griebtuvas-hardox-main.webp`

### 3. Skleisti ir maišyti (spreaders/) - 3 produktai:
- `atv-utv-smelio-barstytuvas-main.webp`
- `stumiamas-smelio-barstytuvas-sp60-main.webp`
- `betono-maisymo-kausas-main.webp`

### 4. Stumdyti ir lyginti (blades/) - 3 produktai:
- `atv-utv-sniego-peilis-main.webp`
- `sniego-plugas-krautuvui-main.webp`
- `zemes-valymo-greblys-main.webp`

### 5. Priekabos (trailers/) - 4 produktai:
- `atv-utv-priekabos-main.webp`
- `mobilios-rampos-main.webp`
- `stacionarios-rampos-main.webp`
- `konteinerio-rampa-krautuvams-main.webp`

### 6. Tvirtinimo elementai (mounting/) - 4 produktai:
- `tvirtinimo-laikikliai-main.webp`
- `hardox-kablio-keltuvo-konteineriai-main.webp`
- `padeklu-sakes-main.webp`
- `krautuvu-sakes-telehandler-main.webp`

### 7. Specialūs priedai (special/) - 7 produktai:
- `stogo-santvaru-presas-main.webp`
- `sakinio-krautuvo-savivarte-talpa-main.webp`
- `saugos-kopeteles-su-platforma-main.webp`
- `kelmu-rovimo-sakes-main.webp`

## ✅ Patikrinimo sąrašas

Prieš įkeliant nuotraukas:

- [ ] Nuotrauka optimizuota (WebP formatas)
- [ ] Dydis tinkamas (800x600px produktams)
- [ ] Failas mažesnis nei 200KB
- [ ] Pavadinimas atitinka konvenciją
- [ ] Nuotrauka aiški ir profesionali
- [ ] Alt tekstas aprašomas lietuviškai

## 🚀 Automatinis optimizavimas

Svetainė automatiškai:
- Naudoja lazy loading
- Generuoja responsive images
- Pateikia WebP su JPEG fallback
- Optimizuoja įkėlimo greitį

## 📞 Pagalba

Jei kyla klausimų dėl nuotraukų optimizavimo ar įkėlimo, kreipkitės dėl pagalbos!