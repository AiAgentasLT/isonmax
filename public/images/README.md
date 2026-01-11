# ISON LT - Nuotraukų organizavimo sistema

## Katalogų struktūra

```
public/images/
├── products/
│   ├── buckets/           # Kaušai
│   ├── grapples/          # Griebtuvai ir griebtuviniai priedai
│   ├── spreaders/         # Skleisti ir maišyti
│   ├── blades/            # Stumdyti ir lyginti
│   ├── trailers/          # Priekabos ir transportavimas
│   ├── mounting/          # Tvirtinimo elementai ir adapteriai
│   └── special/           # Specialūs ir kiti priedai
├── hero/                  # Hero sekcijos nuotraukos
├── gallery/               # Galerijos nuotraukos
└── icons/                 # Ikonos ir logotipai
```

## Nuotraukų pavadinimų konvencijos

### Produktų nuotraukos:
- `universalus-kausas-main.webp` (pagrindinė nuotrauka)
- `universalus-kausas-side.webp` (šoninė nuotrauka)
- `universalus-kausas-detail.webp` (detalės nuotrauka)

### Kategorijų hero nuotraukos:
- `buckets-hero.webp`
- `grapples-hero.webp`
- `spreaders-hero.webp`

## Optimizavimo gairės

### Rekomenduojami formatai:
1. **WebP** - pirmas pasirinkimas (90% mažesni failai)
2. **JPEG** - fotografijoms (jei WebP nepalaikomas)
3. **PNG** - tik logotipams/ikonoms su skaidriu fonu

### Rekomenduojami dydžiai:
- **Hero nuotraukos**: 1920x1080px (16:9)
- **Produktų nuotraukos**: 800x600px (4:3)
- **Thumbnail nuotraukos**: 400x300px (4:3)
- **Galerijos nuotraukos**: 1200x800px (3:2)

### Kokybės nustatymai:
- **WebP**: 80-85% kokybė
- **JPEG**: 75-80% kokybė
- **Failų dydis**: iki 200KB (produktams), iki 500KB (hero)

## Online optimizavimo įrankiai

1. **TinyPNG** - https://tinypng.com/
2. **Squoosh** - https://squoosh.app/
3. **Convertio** - https://convertio.co/jpg-webp/

## Responsive images

Kiekvienai nuotraukai rekomenduojama turėti 3 dydžius:
- `product-name-small.webp` (400px)
- `product-name-medium.webp` (800px)
- `product-name-large.webp` (1200px)

## SEO optimizavimas

### Alt tekstai:
- Lietuviškai: "Universalus krautuvo kaušas ISON LT gamybos"
- Angliškai: "Universal loader bucket manufactured by ISON LT"

### Failų pavadinimai:
- Naudoti lietuviškas raides (ą, č, ę, ė, į, š, ų, ū, ž)
- Atskirti žodžius brūkšneliais
- Būti aprašomais

## Lazy loading

Visos produktų nuotraukos automatiškai naudoja lazy loading:
```html
<img loading="lazy" decoding="async" />
```