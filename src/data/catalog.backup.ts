export interface ProductSpec {
  label: string;
  labelEn?: string;
  labelRu?: string;
  value: string;
}

export interface ProductModel {
  model: string;
  specs: ProductSpec[];
}

export interface Product {
  id: string;
  slug: string;
  nameLt: string;
  nameEn: string;
  nameRu?: string;
  summary: string;
  summaryEn?: string;
  summaryRu?: string;
  description?: string;
  descriptionEn?: string;
  descriptionRu?: string;
  image: string;
  specs?: ProductSpec[];
  models?: ProductModel[];
  features?: string[];
  featuresEn?: string[];
  featuresRu?: string[];
  applications?: string[];
  applicationsEn?: string[];
  applicationsRu?: string[];
  materials?: string[];
}

export interface Category {
  id: string;
  slug: string;
  titleLt: string;
  titleEn: string;
  titleRu: string;
  description: string;
  products: Product[];
}

export const CATALOG: Category[] = [
  {
    id: 'buckets',
    slug: 'buckets',
    titleLt: 'Kaušai (Buckets)',
    titleEn: 'Buckets',
    titleRu: 'Ковши',
    description: 'Universalūs kaušai teleskopiniams ir ratiniams krautuvams, ekskavatorių kaušai.',
    products: [
      {
        id: 'universal-bucket',
        slug: 'universal-bucket',
        nameLt: 'Universalus kaušas',
        nameEn: 'Universal bucket',
        nameRu: 'Универсальный ковш',
        summary: 'Teleskopinio ir ratinio krautuvo kaušas, pritaikytas pagal jūsų krautuvo tvirtinimą.',
        summaryEn: 'Telescopic and wheel loader bucket, adapted to your loader mounting.',
        summaryRu: 'Ковш для телескопического и колесного погрузчика, адаптированный под ваше крепление.',
        image: '/images/products/buckets/universal-bucket.jpg',
        specs: [
          { 
            label: 'Medžiaga', 
            labelEn: 'Material',
            labelRu: 'Материал',
            value: 'S355/Hardox 450' 
          },
          { 
            label: 'Plotis', 
            labelEn: 'Width',
            labelRu: 'Ширина',
            value: '1200-2400 mm' 
          },
          { 
            label: 'Tūris', 
            labelEn: 'Volume',
            labelRu: 'Объем',
            value: '0.5-2.5 m³' 
          }
        ],
        features: [
          'Tvirta konstrukcija iš S355 plieno',
          'Hardox 450 peiliai',
          'Pritaikomas įvairiems krautuvams',
          'Galimi šoniniai peiliai'
        ],
        featuresEn: [
          'Strong construction from S355 steel',
          'Hardox 450 blades',
          'Adaptable to various loaders',
          'Side blades available'
        ],
        featuresRu: [
          'Прочная конструкция из стали S355',
          'Лезвия Hardox 450',
          'Адаптируется к различным погрузчикам',
          'Доступны боковые лезвия'
        ],
        applications: [
          'Žemės kasimo darbai',
          'Medžiagų perkrovimas',
          'Statybos darbai',
          'Žemės ūkio darbai'
        ],
        applicationsEn: [
          'Earth digging work',
          'Material handling',
          'Construction work',
          'Agricultural work'
        ],
        applicationsRu: [
          'Земляные работы',
          'Перегрузка материалов',
          'Строительные работы',
          'Сельскохозяйственные работы'
        ],
        materials: ['S355', 'Hardox 450']
      },
      {
        id: 'universalus-krautuvo-kausas',
        slug: 'universalus-krautuvo-kausas',
        nameLt: 'Universalaus krautuvo kaušas',
        nameEn: 'Universal loader bucket',
        nameRu: 'Универсальный ковш погрузчика',
        summary: 'Universalus krautuvo kaušas įvairiems darbams ir medžiagoms.',
        summaryEn: 'Universal loader bucket for various jobs and materials.',
        summaryRu: 'Универсальный ковш погрузчика для различных работ и материалов.',
        image: '/images/products/universalaus-krautuvo-kausas/Universalaus krautuvo kausas.jpg',
        specs: [
          { 
            label: 'Medžiaga', 
            labelEn: 'Material',
            labelRu: 'Материал',
            value: 'S355/Hardox 450' 
          },
          { 
            label: 'Plotis', 
            labelEn: 'Width',
            labelRu: 'Ширина',
            value: '1200-2400 mm' 
          },
          { 
            label: 'Tūris', 
            labelEn: 'Volume',
            labelRu: 'Объем',
            value: '0.5-2.5 m³' 
          }
        ]
      },
      {
        id: 'digging-buckets',
        slug: 'digging-buckets',
        nameLt: 'Kasimo kaušai',
        nameEn: 'DIGGING BUCKETS',
        nameRu: 'Ковши для копания',
        summary: 'Kasimo kaušai ekskavatorių kasimo darbams, įvairių dydžių ir tūrių.',
        summaryEn: 'Digging buckets for excavator digging work, various sizes and volumes.',
        summaryRu: 'Ковши для копания экскаваторов, различных размеров и объемов.',
        image: '/images/products/buckets/digging-buckets.jpg',
        specs: [
          { 
            label: 'Medžiaga', 
            labelEn: 'Material',
            labelRu: 'Материал',
            value: 'Hardox 450' 
          },
          { 
            label: 'Plotis', 
            labelEn: 'Width',
            labelRu: 'Ширина',
            value: '300-2000 mm' 
          },
          { 
            label: 'Tūris', 
            labelEn: 'Volume',
            labelRu: 'Объем',
            value: '0.1-3.0 m³' 
          }
        ],
        features: [
          'Stiprūs Hardox peiliai',
          'Optimizuota forma kasimui',
          'Atsparūs dilimui',
          'Įvairūs dydžiai'
        ],
        featuresEn: [
          'Strong Hardox blades',
          'Optimized shape for digging',
          'Wear resistant',
          'Various sizes'
        ],
        featuresRu: [
          'Прочные лезвия Hardox',
          'Оптимизированная форма для копания',
          'Износостойкие',
          'Различные размеры'
        ],
        applications: [
          'Gruntų kasimas',
          'Tranšėjų kasimas',
          'Pamatų kasimas',
          'Drenažo darbai'
        ],
        applicationsEn: [
          'Soil digging',
          'Trench digging',
          'Foundation digging',
          'Drainage work'
        ],
        applicationsRu: [
          'Копание грунта',
          'Копание траншей',
          'Копание фундаментов',
          'Дренажные работы'
        ],
        materials: ['Hardox 450', 'S355']
      },
      {
        id: 'ekskavatoriaus-planiravimo-kausas',
        slug: 'ekskavatoriaus-planiravimo-kausas',
        nameLt: 'Ekskavatoriaus planiravimo kaušas',
        nameEn: 'Excavator grading bucket',
        nameRu: 'Планировочный ковш экскаватора',
        summary: 'Planiravimo kaušas ekskavatorių tiksliam paviršių lyginimui.',
        summaryEn: 'Grading bucket for precise surface leveling with excavators.',
        summaryRu: 'Планировочный ковш для точного выравнивания поверхностей экскаваторами.',
        image: '/images/products/ekskavatorius-planiravimo-kausas/ekskavatoriaus-planiravimo-kausas.jpg',
        specs: [
          { 
            label: 'Medžiaga', 
            labelEn: 'Material',
            labelRu: 'Материал',
            value: 'S355' 
          },
          { 
            label: 'Plotis', 
            labelEn: 'Width',
            labelRu: 'Ширина',
            value: '1500-2500 mm' 
          },
          { 
            label: 'Aukštis', 
            labelEn: 'Height',
            labelRu: 'Высота',
            value: '400-600 mm' 
          }
        ]
      },
      {
        id: 'hydraulic-tilt-bucket',
        slug: 'hydraulic-tilt-bucket',
        nameLt: 'Hidraulinis planiravimo kaušas',
        nameEn: 'HYDRAULIC TILT BUCKET',
        nameRu: 'Гидравлический поворотный ковш',
        summary: 'Planiravimo kaušai su hidrauliniu posvyrio mechanizmu 5-20 tonų ekskavatorių.',
        summaryEn: 'Grading buckets with hydraulic tilt mechanism for 5-20 ton excavators.',
        summaryRu: 'Планировочные ковши с гидравлическим механизмом поворота для экскаваторов 5-20 тонн.',
        image: '/images/products/buckets/hydraulic-tilt-bucket.jpg',
        specs: [
          { 
            label: 'Posvyrio kampas', 
            labelEn: 'Tilt angle',
            labelRu: 'Угол поворота',
            value: '±45°' 
          },
          { 
            label: 'Hidraulikos spaudimas', 
            labelEn: 'Hydraulic pressure',
            labelRu: 'Гидравлическое давление',
            value: '200-350 bar' 
          },
          { 
            label: 'Plotis', 
            labelEn: 'Width',
            labelRu: 'Ширина',
            value: '1200-2000 mm' 
          }
        ],
        features: [
          'Hidraulinis posvyrio mechanizmas',
          'Tikslus kampų reguliavimas',
          'Tvirta konstrukcija',
          'Lengvas valdymas'
        ],
        featuresEn: [
          'Hydraulic tilt mechanism',
          'Precise angle adjustment',
          'Strong construction',
          'Easy control'
        ],
        featuresRu: [
          'Гидравлический механизм поворота',
          'Точная регулировка углов',
          'Прочная конструкция',
          'Легкое управление'
        ],
        applications: [
          'Šlaitų lyginimas',
          'Griovių formavimas',
          'Tikslūs planiravimo darbai',
          'Kraštovaizdžio formavimas'
        ],
        applicationsEn: [
          'Slope leveling',
          'Ditch forming',
          'Precise grading work',
          'Landscape forming'
        ],
        applicationsRu: [
          'Выравнивание склонов',
          'Формирование канав',
          'Точные планировочные работы',
          'Формирование ландшафта'
        ],
        materials: ['S355', 'Hardox 400']
      },
      {
        id: 'light-material-bucket',
        slug: 'light-material-bucket',
        nameLt: 'Lengvų medžiagų kaušas',
        nameEn: 'LIGHT MATERIAL BUCKET',
        nameRu: 'Ковш для легких материалов',
        summary: 'Didelio tūrio kaušai lengvoms medžiagoms - pjuvenoms, kompostui, grūdams.',
        summaryEn: 'Large volume buckets for light materials - sawdust, compost, grain.',
        summaryRu: 'Ковши большого объема для легких материалов - опилки, компост, зерно.',
        image: '/images/products/buckets/light-material-bucket.jpg',
        specs: [
          { 
            label: 'Tūris', 
            labelEn: 'Volume',
            labelRu: 'Объем',
            value: '2.0-8.0 m³' 
          },
          { 
            label: 'Medžiagos tankis', 
            labelEn: 'Material density',
            labelRu: 'Плотность материала',
            value: 'iki 800 kg/m³' 
          },
          { 
            label: 'Plotis', 
            labelEn: 'Width',
            labelRu: 'Ширина',
            value: '1800-3000 mm' 
          }
        ],
        features: [
          'Didelis tūris',
          'Lengva konstrukcija',
          'Optimizuota forma',
          'Aukšti šonai'
        ],
        featuresEn: [
          'Large volume',
          'Light construction',
          'Optimized shape',
          'High sides'
        ],
        featuresRu: [
          'Большой объем',
          'Легкая конструкция',
          'Оптимизированная форма',
          'Высокие борта'
        ],
        applications: [
          'Pjuvenų krova',
          'Komposto darbai',
          'Grūdų krova',
          'Šieno darbai'
        ],
        applicationsEn: [
          'Sawdust loading',
          'Compost work',
          'Grain loading',
          'Hay work'
        ],
        applicationsRu: [
          'Погрузка опилок',
          'Работа с компостом',
          'Погрузка зерна',
          'Работа с сеном'
        ],
        materials: ['S355']
      },
      {
        id: 'universal-bucket-with-grab',
        slug: 'universal-bucket-with-grab',
        nameLt: 'Universalus kaušas su griebtuvu',
        nameEn: 'UNIVERSAL BUCKET WITH GRAB',
        nameRu: 'Универсальный ковш с захватом',
        summary: 'Universalus kaušas su griebtuvu - pagrindinė konstrukcija iš 5 mm storio plieno.',
        summaryEn: 'Universal bucket with grab - main construction from 5 mm thick steel.',
        summaryRu: 'Универсальный ковш с захватом - основная конструкция из стали толщиной 5 мм.',
        image: '/images/products/buckets/universal-bucket-with-grab.jpg',
        specs: [
          { 
            label: 'Plieno storis', 
            labelEn: 'Steel thickness',
            labelRu: 'Толщина стали',
            value: '5 mm' 
          },
          { 
            label: 'Griebtuvo plotis', 
            labelEn: 'Grab width',
            labelRu: 'Ширина захвата',
            value: '1200-1800 mm' 
          },
          { 
            label: 'Tūris', 
            labelEn: 'Volume',
            labelRu: 'Объем',
            value: '0.8-2.0 m³' 
          }
        ],
        features: [
          'Dviguba funkcija',
          'Tvirta 5mm konstrukcija',
          'Hidraulinis griebtuvas',
          'Universalus taikymas'
        ],
        featuresEn: [
          'Dual function',
          'Strong 5mm construction',
          'Hydraulic grab',
          'Universal application'
        ],
        featuresRu: [
          'Двойная функция',
          'Прочная конструкция 5мм',
          'Гидравлический захват',
          'Универсальное применение'
        ],
        applications: [
          'Medžiagų griebimas',
          'Kasimo darbai',
          'Atliekų tvarkymas',
          'Statybos darbai'
        ],
        applicationsEn: [
          'Material gripping',
          'Digging work',
          'Waste management',
          'Construction work'
        ],
        applicationsRu: [
          'Захват материалов',
          'Земляные работы',
          'Управление отходами',
          'Строительные работы'
        ],
        materials: ['S355', 'Hardox 400']
      },
      {
        id: 'leveller-bucket',
        slug: 'leveller-bucket',
        nameLt: 'Lyginimo kaušas',
        nameEn: 'Lever Bucket',
        nameRu: 'Выравнивающий ковш',
        summary: 'Žemas, platus kaušas su ilgu dugnu, idealus įvairių paviršių lyginimui.',
        summaryEn: 'Low, wide bucket with long bottom, ideal for leveling various surfaces.',
        summaryRu: 'Низкий, широкий ковш с длинным дном, идеальный для выравнивания различных поверхностей.',
        image: '/images/products/buckets/lever-bucket.jpg',
        specs: [
          { 
            label: 'Plotis', 
            labelEn: 'Width',
            labelRu: 'Ширина',
            value: '2000-3000 mm' 
          },
          { 
            label: 'Aukštis', 
            labelEn: 'Height',
            labelRu: 'Высота',
            value: '300-500 mm' 
          },
          { 
            label: 'Dugno ilgis', 
            labelEn: 'Bottom length',
            labelRu: 'Длина дна',
            value: '1200-1800 mm' 
          }
        ],
        features: [
          'Žemas profilis',
          'Platus darbo plotis',
          'Ilgas dugnas',
          'Tikslus lyginimas'
        ],
        featuresEn: [
          'Low profile',
          'Wide working width',
          'Long bottom',
          'Precise leveling'
        ],
        featuresRu: [
          'Низкий профиль',
          'Широкая рабочая ширина',
          'Длинное дно',
          'Точное выравнивание'
        ],
        applications: [
          'Kelio lyginimas',
          'Aikštelių ruošimas',
          'Paviršių lyginimas',
          'Finišiniai darbai'
        ],
        applicationsEn: [
          'Road leveling',
          'Site preparation',
          'Surface leveling',
          'Finishing work'
        ],
        applicationsRu: [
          'Выравнивание дорог',
          'Подготовка площадок',
          'Выравнивание поверхностей',
          'Финишные работы'
        ],
        materials: ['S355']
      },
      {
        id: 'concrete-mixing-bucket',
        slug: 'concrete-mixing-bucket',
        nameLt: 'Betono maišymo kaušas',
        nameEn: 'CONCRETE MIXING BUCKET',
        nameRu: 'Ковш для смешивания бетона',
        summary: 'Betono maišymo kaušas - geriausias sprendimas betono gamybai bet kuriuo metu ir vietoje.',
        summaryEn: 'Concrete mixing bucket - the best solution for concrete production anytime and anywhere.',
        summaryRu: 'Ковш для смешивания бетона - лучшее решение для производства бетона в любое время и в любом месте.',
        image: '/images/products/buckets/concrete-mixing-bucket.jpg',
        specs: [
          { 
            label: 'Tūris', 
            labelEn: 'Volume',
            labelRu: 'Объем',
            value: '0.5-2.0 m³' 
          },
          { 
            label: 'Maišymo laikas', 
            labelEn: 'Mixing time',
            labelRu: 'Время смешивания',
            value: '2-5 min' 
          },
          { 
            label: 'Hidraulikos poreikis', 
            labelEn: 'Hydraulic requirement',
            labelRu: 'Потребность в гидравлике',
            value: '80-120 l/min' 
          }
        ],
        features: [
          'Integruotas maišymo mechanizmas',
          'Hidraulinis valdymas',
          'Greitas maišymas',
          'Mobilus sprendimas'
        ],
        featuresEn: [
          'Integrated mixing mechanism',
          'Hydraulic control',
          'Fast mixing',
          'Mobile solution'
        ],
        featuresRu: [
          'Интегрированный механизм смешивания',
          'Гидравлическое управление',
          'Быстрое смешивание',
          'Мобильное решение'
        ],
        applications: [
          'Betono gamyba',
          'Skiedinio ruošimas',
          'Statybos darbai',
          'Remonto darbai'
        ],
        applicationsEn: [
          'Concrete production',
          'Mortar preparation',
          'Construction work',
          'Repair work'
        ],
        applicationsRu: [
          'Производство бетона',
          'Приготовление раствора',
          'Строительные работы',
          'Ремонтные работы'
        ],
        materials: ['S355', 'Hardox 400']
      },
      {
        id: 'high-tip-bucket',
        slug: 'high-tip-bucket',
        nameLt: 'Aukšto iškrovimo kaušas',
        nameEn: 'HIGH TIP BUCKET',
        nameRu: 'Ковш высокой разгрузки',
        summary: 'Prieinami įvairių dydžių nuo 4 m³ iki 8,0 m³. Skirti maksimaliam medžiagos tankiui 900 kg/m³.',
        summaryEn: 'Available in various sizes from 4 m³ to 8.0 m³. Designed for maximum material density 900 kg/m³.',
        summaryRu: 'Доступны различных размеров от 4 м³ до 8,0 м³. Предназначены для максимальной плотности материала 900 кг/м³.',
        image: '/images/products/buckets/high-tip-bucket-alt.jpg',
        specs: [
          { 
            label: 'Tūris', 
            labelEn: 'Volume',
            labelRu: 'Объем',
            value: '4.0-8.0 m³' 
          },
          { 
            label: 'Medžiagos tankis', 
            labelEn: 'Material density',
            labelRu: 'Плотность материала',
            value: 'iki 900 kg/m³' 
          },
          { 
            label: 'Iškrovimo aukštis', 
            labelEn: 'Discharge height',
            labelRu: 'Высота разгрузки',
            value: '3.5-4.5 m' 
          }
        ],
        features: [
          'Aukštas iškrovimas',
          'Didelis tūris',
          'Optimizuota forma',
          'Tvirta konstrukcija'
        ],
        featuresEn: [
          'High discharge',
          'Large volume',
          'Optimized shape',
          'Strong construction'
        ],
        featuresRu: [
          'Высокая разгрузка',
          'Большой объем',
          'Оптимизированная форма',
          'Прочная конструкция'
        ],
        applications: [
          'Aukštas iškrovimas',
          'Sunkvežimių krovimas',
          'Sandėliavimo darbai',
          'Medžiagų perkėlimas'
        ],
        applicationsEn: [
          'High discharge',
          'Truck loading',
          'Storage work',
          'Material transfer'
        ],
        applicationsRu: [
          'Высокая разгрузка',
          'Погрузка грузовиков',
          'Складские работы',
          'Перемещение материалов'
        ],
        materials: ['S355']
      },
      {
        id: 'skeleton-bucket',
        slug: 'skeleton-bucket',
        nameLt: 'Skeleto kaušas',
        nameEn: 'SKELETON BUCKET',
        nameRu: 'Скелетный ковш',
        summary: 'ISON LT skeleto kaušai skirti efektyviam masės rūšiavimui, kur gaunate lengvą atidarymą pagal poreikį.',
        summaryEn: 'ISON LT skeleton buckets designed for efficient mass sorting, where you get easy opening as needed.',
        summaryRu: 'Скелетные ковши ISON LT предназначены для эффективной сортировки массы, где вы получаете легкое открытие по мере необходимости.',
        image: '/images/products/buckets/skeleton-bucket.jpg',
        specs: [
          { 
            label: 'Tarpai', 
            labelEn: 'Gaps',
            labelRu: 'Зазоры',
            value: '50-150 mm' 
          },
          { 
            label: 'Plotis', 
            labelEn: 'Width',
            labelRu: 'Ширина',
            value: '1200-2000 mm' 
          },
          { 
            label: 'Medžiaga', 
            labelEn: 'Material',
            labelRu: 'Материал',
            value: 'Hardox 450' 
          }
        ],
        features: [
          'Rūšiavimo tarpai',
          'Lengva konstrukcija',
          'Efektyvus rūšiavimas',
          'Tvirtos grotelės'
        ],
        featuresEn: [
          'Sorting gaps',
          'Light construction',
          'Efficient sorting',
          'Strong grates'
        ],
        featuresRu: [
          'Сортировочные зазоры',
          'Легкая конструкция',
          'Эффективная сортировка',
          'Прочные решетки'
        ],
        applications: [
          'Akmenų rūšiavimas',
          'Atliekų rūšiavimas',
          'Komposto sijojimas',
          'Medžiagų filtravimas'
        ],
        applicationsEn: [
          'Stone sorting',
          'Waste sorting',
          'Compost screening',
          'Material filtering'
        ],
        applicationsRu: [
          'Сортировка камней',
          'Сортировка отходов',
          'Просеивание компоста',
          'Фильтрация материалов'
        ],
        materials: ['Hardox 450', 'S355']
      },
      {
        id: 'v-type-bucket',
        slug: 'v-type-bucket',
        nameLt: 'V tipo kaušas',
        nameEn: 'V–TYPE BUCKET',
        nameRu: 'V-образный ковш',
        summary: 'V-kasimo kaušai ir siaurie drenažo kaušai gali būti pagaminti bet kokio dydžio ekskavatorių.',
        summaryEn: 'V-digging buckets and narrow drainage buckets can be manufactured for excavators of any size.',
        summaryRu: 'V-образные ковши для копания и узкие дренажные ковши могут быть изготовлены для экскаваторов любого размера.',
        image: '/images/products/buckets/v-type-bucket.jpg',
        specs: [
          { 
            label: 'Plotis', 
            labelEn: 'Width',
            labelRu: 'Ширина',
            value: '200-800 mm' 
          },
          { 
            label: 'V kampas', 
            labelEn: 'V angle',
            labelRu: 'V угол',
            value: '60-90°' 
          },
          { 
            label: 'Gylis', 
            labelEn: 'Depth',
            labelRu: 'Глубина',
            value: '400-1200 mm' 
          }
        ],
        features: [
          'V formos konstrukcija',
          'Tikslus kasimas',
          'Siauros tranšėjos',
          'Efektyvus drenažas'
        ],
        featuresEn: [
          'V-shaped construction',
          'Precise digging',
          'Narrow trenches',
          'Efficient drainage'
        ],
        featuresRu: [
          'V-образная конструкция',
          'Точное копание',
          'Узкие траншеи',
          'Эффективный дренаж'
        ],
        applications: [
          'Drenažo kasimas',
          'Vamzdynų klojimas',
          'Kabelių kasimas',
          'Siaurų tranšėjų kasimas'
        ],
        applicationsEn: [
          'Drainage digging',
          'Pipeline laying',
          'Cable digging',
          'Narrow trench digging'
        ],
        applicationsRu: [
          'Копание дренажа',
          'Прокладка трубопроводов',
          'Копание кабелей',
          'Копание узких траншей'
        ],
        materials: ['Hardox 450']
      },
      {
        id: '4-in-1-bucket',
        slug: '4-in-1-bucket',
        nameLt: '4 viename kaušas',
        nameEn: '4 IN 1 BUCKET',
        nameRu: 'Ковш 4 в 1',
        summary: 'ISON LT 4 viename kaušas pagamintas iš tvirto plieno su Hardox ašmenimis.',
        summaryEn: 'ISON LT 4 in 1 bucket made from strong steel with Hardox blades.',
        summaryRu: 'Ковш 4 в 1 ISON LT изготовлен из прочной стали с лезвиями Hardox.',
        image: '/images/products/buckets/4-in-1-bucket.jpg',
        specs: [
          { 
            label: 'Funkcijos', 
            labelEn: 'Functions',
            labelRu: 'Функции',
            value: '4 (kasimas, griebimas, lyginimas, stumdymas)' 
          },
          { 
            label: 'Plotis', 
            labelEn: 'Width',
            labelRu: 'Ширина',
            value: '1500-2200 mm' 
          },
          { 
            label: 'Tūris', 
            labelEn: 'Volume',
            labelRu: 'Объем',
            value: '1.0-2.5 m³' 
          }
        ],
        features: [
          'Keturios funkcijos viename',
          'Hardox ašmenys',
          'Hidraulinis valdymas',
          'Universalus taikymas'
        ],
        featuresEn: [
          'Four functions in one',
          'Hardox blades',
          'Hydraulic control',
          'Universal application'
        ],
        featuresRu: [
          'Четыре функции в одном',
          'Лезвия Hardox',
          'Гидравлическое управление',
          'Универсальное применение'
        ],
        applications: [
          'Kasimo darbai',
          'Griebimo darbai',
          'Lyginimo darbai',
          'Stumdymo darbai'
        ],
        applicationsEn: [
          'Digging work',
          'Gripping work',
          'Leveling work',
          'Pushing work'
        ],
        applicationsRu: [
          'Земляные работы',
          'Работы по захвату',
          'Выравнивающие работы',
          'Толкающие работы'
        ],
        materials: ['S355', 'Hardox 450']
      }
    ]
  },
  {
    id: 'grapples',
    slug: 'grapples',
    titleLt: 'Griebtuvai ir griebtuviniai priedai',
    titleEn: 'Grapples & Clamshells',
    titleRu: 'Грейферы и захваты',
    description: 'Universalūs griebtuvai akmenims, šakoms, atliekoms; saugūs cilindrai, žemi profiliai.',
    products: [
      {
        id: 'clamshell-bucket',
        slug: 'clamshell-bucket',
        nameLt: 'Dviejų žandų kaušas (Clamshell)',
        nameEn: 'CLAMSHELL BUCKET',
        nameRu: 'Двухчелюстной ковш (Clamshell)',
        summary: 'ISON LT dviejų žandų kaušas yra universalus įrankis su daugybe taikymo metodų.',
        summaryEn: 'ISON LT clamshell bucket is a universal tool with many application methods.',
        summaryRu: 'Двухчелюстной ковш ISON LT - это универсальный инструмент с множеством методов применения.',
        image: '/images/products/dvieju-zandu-kausas/Dvieju zandu kausas (Clamshell) copy copy.jpg',
        specs: [
          { 
            label: 'Tūris', 
            labelEn: 'Volume',
            labelRu: 'Объем',
            value: '0.3-2.0 m³' 
          },
          { 
            label: 'Plotis', 
            labelEn: 'Width',
            labelRu: 'Ширина',
            value: '800-1800 mm' 
          },
          { 
            label: 'Medžiaga', 
            labelEn: 'Material',
            labelRu: 'Материал',
            value: 'S355/Hardox 450' 
          }
        ],
        features: [
          'Dviejų žandų konstrukcija',
          'Hidraulinis valdymas',
          'Universalus taikymas',
          'Tvirta konstrukcija'
        ],
        featuresEn: [
          'Two-jaw construction',
          'Hydraulic control',
          'Universal application',
          'Strong construction'
        ],
        featuresRu: [
          'Двухчелюстная конструкция',
          'Гидравлическое управление',
          'Универсальное применение',
          'Прочная конструкция'
        ],
        applications: [
          'Atliekų tvarkymas',
          'Medžiagų griebimas',
          'Akmenų krova',
          'Šakų valymas'
        ],
        applicationsEn: [
          'Waste management',
          'Material gripping',
          'Stone loading',
          'Branch cleaning'
        ],
        applicationsRu: [
          'Управление отходами',
          'Захват материалов',
          'Погрузка камней',
          'Очистка веток'
        ],
        materials: ['S355', 'Hardox 450']
      },
      {
        id: 'dvieju-zandu-kausas-clamshell',
        slug: 'dvieju-zandu-kausas-clamshell',
        nameLt: 'Dviejų žandų kaušas (Clamshell)',
        nameEn: 'Clamshell bucket',
        nameRu: 'Двухчелюстной ковш (Clamshell)',
        summary: 'Universalus dviejų žandų kaušas įvairiems griebimo darbams.',
        summaryEn: 'Universal clamshell bucket for various gripping work.',
        summaryRu: 'Универсальный двухчелюстной ковш для различных работ по захвату.',
        image: '/images/products/dvieju-zandu-kausas/Dvieju zandu kausas (Clamshell) copy copy.jpg',
        specs: [
          { 
            label: 'Tūris', 
            labelEn: 'Volume',
            labelRu: 'Объем',
            value: '0.3-2.0 m³' 
          },
          { 
            label: 'Plotis', 
            labelEn: 'Width',
            labelRu: 'Ширина',
            value: '800-1800 mm' 
          },
          { 
            label: 'Medžiaga', 
            labelEn: 'Material',
            labelRu: 'Материал',
            value: 'S355/Hardox 450' 
          }
        ]
      },
      {
        id: 'clamshell-bucket-cbs',
        slug: 'clamshell-bucket-cbs',
        nameLt: 'Dviejų žandų kaušas (CBS serija)',
        nameEn: 'Clamshell bucket (CBS series)',
        nameRu: 'Двухчелюстной ковш (серия CBS)',
        summary: 'CBS serijos dviejų žandų kaušas su pagerintomis charakteristikomis.',
        summaryEn: 'CBS series clamshell bucket with improved characteristics.',
        summaryRu: 'Двухчелюстной ковш серии CBS с улучшенными характеристиками.',
        image: '/images/products/dvieju-zandu-kausas/clamshell-bucket.jpg',
        specs: [
          { 
            label: 'Serija', 
            labelEn: 'Series',
            labelRu: 'Серия',
            value: 'CBS' 
          },
          { 
            label: 'Tūris', 
            labelEn: 'Volume',
            labelRu: 'Объем',
            value: '0.5-3.0 m³' 
          },
          { 
            label: 'Plotis', 
            labelEn: 'Width',
            labelRu: 'Ширина',
            value: '1000-2000 mm' 
          }
        ]
      },
      {
        id: 'log-grab',
        slug: 'log-grab',
        nameLt: 'Rąstų griebtuvas',
        nameEn: 'LOG GRAB',
        nameRu: 'Захват для бревен',
        summary: 'Specializuotas griebtuvas rąstų ir medienos tvarkymui.',
        summaryEn: 'Specialized grab for log and timber handling.',
        summaryRu: 'Специализированный захват для обработки бревен и древесины.',
        image: '/images/LOG GRAB.jpg',
        specs: [
          { 
            label: 'Atidarymas', 
            labelEn: 'Opening',
            labelRu: 'Раскрытие',
            value: '1200-2500 mm' 
          },
          { 
            label: 'Griebimo jėga', 
            labelEn: 'Gripping force',
            labelRu: 'Сила захвата',
            value: '15-50 kN' 
          },
          { 
            label: 'Medžiaga', 
            labelEn: 'Material',
            labelRu: 'Материал',
            value: 'Hardox 450' 
          }
        ],
        features: [
          'Specializuoti griebimo dantys',
          'Didelė griebimo jėga',
          'Atsparūs dilimui',
          'Efektyvus medienos tvarkymas'
        ],
        featuresEn: [
          'Specialized gripping teeth',
          'High gripping force',
          'Wear resistant',
          'Efficient timber handling'
        ],
        featuresRu: [
          'Специализированные захватные зубья',
          'Высокая сила захвата',
          'Износостойкие',
          'Эффективная обработка древесины'
        ],
        applications: [
          'Rąstų krova',
          'Medienos rūšiavimas',
          'Miško darbai',
          'Medienos transportavimas'
        ],
        applicationsEn: [
          'Log loading',
          'Timber sorting',
          'Forest work',
          'Timber transport'
        ],
        applicationsRu: [
          'Погрузка бревен',
          'Сортировка древесины',
          'Лесные работы',
          'Транспортировка древесины'
        ],
        materials: ['Hardox 450', 'S355']
      },
      {
        id: 'universal-grabs-hardox',
        slug: 'universal-grabs-hardox',
        nameLt: 'Universalūs griebtuvai (Hardox)',
        nameEn: 'UNIVERSAL GRABS-HARDOX',
        nameRu: 'Универсальные захваты (Hardox)',
        summary: 'Universalūs griebtuvai iš Hardox plieno maksimaliam atsparumui.',
        summaryEn: 'Universal grabs made from Hardox steel for maximum durability.',
        summaryRu: 'Универсальные захваты из стали Hardox для максимальной прочности.',
        image: '/images/products/grapples/universal-grabs-hardox.jpg',
        specs: [
          { 
            label: 'Medžiaga', 
            labelEn: 'Material',
            labelRu: 'Материал',
            value: 'Hardox 450/500' 
          },
          { 
            label: 'Plotis', 
            labelEn: 'Width',
            labelRu: 'Ширина',
            value: '1000-2000 mm' 
          },
          { 
            label: 'Griebimo jėga', 
            labelEn: 'Gripping force',
            labelRu: 'Сила захвата',
            value: '20-80 kN' 
          }
        ],
        features: [
          'Hardox plienas',
          'Maksimalus atsparumas',
          'Universalus taikymas',
          'Ilgas tarnavimo laikas'
        ],
        featuresEn: [
          'Hardox steel',
          'Maximum durability',
          'Universal application',
          'Long service life'
        ],
        featuresRu: [
          'Сталь Hardox',
          'Максимальная прочность',
          'Универсальное применение',
          'Долгий срок службы'
        ],
        applications: [
          'Sunkių medžiagų griebimas',
          'Metalo laužo tvarkymas',
          'Akmenų krova',
          'Pramonės darbai'
        ],
        applicationsEn: [
          'Heavy material gripping',
          'Scrap metal handling',
          'Stone loading',
          'Industrial work'
        ],
        applicationsRu: [
          'Захват тяжелых материалов',
          'Обработка металлолома',
          'Погрузка камней',
          'Промышленные работы'
        ],
        materials: ['Hardox 450', 'Hardox 500']
      },
      {
        id: 'stone-gravel-bucket',
        slug: 'stone-gravel-bucket',
        nameLt: 'Akmenų–žvyro kaušas',
        nameEn: 'STONE - GRAVEL BUCKET',
        nameRu: 'Ковш для камней и гравия',
        summary: 'Specializuotas kaušas akmenų ir žvyro darbams.',
        summaryEn: 'Specialized bucket for stone and gravel work.',
        summaryRu: 'Специализированный ковш для работы с камнями и гравием.',
        image: '/images/products/buckets/stone-gravel-bucket.jpg',
        specs: [
          { 
            label: 'Medžiaga', 
            labelEn: 'Material',
            labelRu: 'Материал',
            value: 'Hardox 450' 
          },
          { 
            label: 'Tūris', 
            labelEn: 'Volume',
            labelRu: 'Объем',
            value: '0.8-2.5 m³' 
          },
          { 
            label: 'Plotis', 
            labelEn: 'Width',
            labelRu: 'Ширина',
            value: '1200-2000 mm' 
          }
        ],
        features: [
          'Stiprūs Hardox peiliai',
          'Atsparūs abrazyjai',
          'Optimizuota forma',
          'Ilgas tarnavimo laikas'
        ],
        featuresEn: [
          'Strong Hardox blades',
          'Abrasion resistant',
          'Optimized shape',
          'Long service life'
        ],
        featuresRu: [
          'Прочные лезвия Hardox',
          'Стойкие к истиранию',
          'Оптимизированная форма',
          'Долгий срок службы'
        ],
        applications: [
          'Akmenų krova',
          'Žvyro darbai',
          'Karjerų darbai',
          'Kelio tiesimo darbai'
        ],
        applicationsEn: [
          'Stone loading',
          'Gravel work',
          'Quarry work',
          'Road construction work'
        ],
        applicationsRu: [
          'Погрузка камней',
          'Работа с гравием',
          'Карьерные работы',
          'Дорожно-строительные работы'
        ],
        materials: ['Hardox 450']
      },
      {
        id: 'clamshell-bucket-hardox',
        slug: 'clamshell-bucket-hardox',
        nameLt: 'Daugiafunkcis griebtuvas/kaušas',
        nameEn: 'Multi-function grapple/bucket',
        nameRu: 'Многофункциональный захват/ковш',
        summary: 'Daugiafunkcis griebtuvas su kaušo funkcija iš Hardox plieno.',
        summaryEn: 'Multi-function grapple with bucket function made from Hardox steel.',
        summaryRu: 'Многофункциональный захват с функцией ковша из стали Hardox.',
        image: '/images/products/dvieju-zandu-kausas/dvieju-zandu-kausas-clamshell.jpg',
        specs: [
          { 
            label: 'Medžiaga', 
            labelEn: 'Material',
            labelRu: 'Материал',
            value: 'Hardox 450' 
          },
          { 
            label: 'Funkcijos', 
            labelEn: 'Functions',
            labelRu: 'Функции',
            value: '2 (griebimas + kasimas)' 
          },
          { 
            label: 'Tūris', 
            labelEn: 'Volume',
            labelRu: 'Объем',
            value: '1.0-2.5 m³' 
          }
        ]
      }
    ]
  },
  {
    id: 'spreaders',
    slug: 'spreaders',
    titleLt: 'Skleisti ir maišyti',
    titleEn: 'Spreaders & Mixers',
    titleRu: 'Разбрасыватели и смесители',
    description: 'Smėliapylės ir sniego peiliai – ATV/UTV, krautuvams ir kt.',
    products: [
      {
        id: 'atv-utv-smelio-barstytuvas',
        slug: 'atv-utv-smelio-barstytuvas',
        nameLt: 'ATV/UTV smėlio barstytuvas',
        nameEn: 'ATV UTV smėlio barstytuvas',
        nameRu: 'Разбрасыватель песка ATV/UTV',
        summary: 'Kompaktiškas smėlio barstytuvas ATV ir UTV transporto priemonėms.',
        summaryEn: 'Compact sand spreader for ATV and UTV vehicles.',
        summaryRu: 'Компактный разбрасыватель песка для транспортных средств ATV и UTV.',
        image: '/images/products/atv-utv-smelio-barstytuvas/ATV UTV smelio barstytuvas.jpg',
        specs: [
          { 
            label: 'Talpa', 
            labelEn: 'Capacity',
            labelRu: 'Вместимость',
            value: '100-300 l' 
          },
          { 
            label: 'Darbo plotis', 
            labelEn: 'Working width',
            labelRu: 'Рабочая ширина',
            value: '1000-1500 mm' 
          },
          { 
            label: 'Svoris', 
            labelEn: 'Weight',
            labelRu: 'Вес',
            value: '80-150 kg' 
          }
        ],
        features: [
          'Kompaktiškas dizainas',
          'Lengvas montavimas',
          'Reguliuojamas paskirstymas',
          'Tvirta konstrukcija'
        ],
        featuresEn: [
          'Compact design',
          'Easy mounting',
          'Adjustable distribution',
          'Strong construction'
        ],
        featuresRu: [
          'Компактный дизайн',
          'Легкий монтаж',
          'Регулируемое распределение',
          'Прочная конструкция'
        ],
        applications: [
          'Žiemos kelių priežiūra',
          'Smėlio barstymas',
          'Druskos barstymas',
          'Takų priežiūra'
        ],
        applicationsEn: [
          'Winter road maintenance',
          'Sand spreading',
          'Salt spreading',
          'Path maintenance'
        ],
        applicationsRu: [
          'Зимнее обслуживание дорог',
          'Разбрасывание песка',
          'Разбрасывание соли',
          'Обслуживание дорожек'
        ],
        materials: ['S355', 'Cinkuotas plienas']
      },
      {
        id: 'pushed-sand-spreader',
        slug: 'pushed-sand-spreader',
        nameLt: 'Stumiamas smėlio barstytuvas SP-60',
        nameEn: 'PUSHED SAND SPREADER',
        nameRu: 'Толкаемый разбрасыватель песка SP-60',
        summary: 'Stumiamas smėlio barstytuvas mažiems plotams ir pėsčiųjų takams.',
        summaryEn: 'Pushed sand spreader for small areas and pedestrian paths.',
        summaryRu: 'Толкаемый разбрасыватель песка для небольших площадей и пешеходных дорожек.',
        image: '/images/products/spreaders/pushed-sand-spreader.jpg',
        specs: [
          { 
            label: 'Modelis', 
            labelEn: 'Model',
            labelRu: 'Модель',
            value: 'SP-60' 
          },
          { 
            label: 'Talpa', 
            labelEn: 'Capacity',
            labelRu: 'Вместимость',
            value: '60 l' 
          },
          { 
            label: 'Darbo plotis', 
            labelEn: 'Working width',
            labelRu: 'Рабочая ширина',
            value: '600 mm' 
          },
          { 
            label: 'Svoris', 
            labelEn: 'Weight',
            labelRu: 'Вес',
            value: '25 kg' 
          }
        ],
        features: [
          'Rankinis stumdymas',
          'Kompaktiškas dydis',
          'Lengvas valdymas',
          'Ekonomiškas sprendimas'
        ],
        featuresEn: [
          'Manual pushing',
          'Compact size',
          'Easy control',
          'Economical solution'
        ],
        featuresRu: [
          'Ручное толкание',
          'Компактный размер',
          'Легкое управление',
          'Экономичное решение'
        ],
        applications: [
          'Pėsčiųjų takų priežiūra',
          'Mažų plotų barstymas',
          'Privačių teritorijų priežiūra',
          'Parkų priežiūra'
        ],
        applicationsEn: [
          'Pedestrian path maintenance',
          'Small area spreading',
          'Private area maintenance',
          'Park maintenance'
        ],
        applicationsRu: [
          'Обслуживание пешеходных дорожек',
          'Разбрасывание на небольших площадях',
          'Обслуживание частных территорий',
          'Обслуживание парков'
        ],
        materials: ['S355']
      },
      {
        id: 'atv-utv-towed-spreader',
        slug: 'atv-utv-towed-spreader',
        nameLt: 'ATV/UTV tempiamas barstytuvas',
        nameEn: 'ATV UTV Towed Sand/Gravel spreader',
        nameRu: 'Прицепной разбрасыватель песка/гравия ATV/UTV',
        summary: 'Tempiamas smėlio ir žvyro barstytuvas ATV/UTV transporto priemonėms.',
        summaryEn: 'Towed sand and gravel spreader for ATV/UTV vehicles.',
        summaryRu: 'Прицепной разбрасыватель песка и гравия для транспортных средств ATV/UTV.',
        image: '/images/products/spreaders/atv-utv-towed-sand-gravel-spreader.jpg',
        specs: [
          { 
            label: 'Talpa', 
            labelEn: 'Capacity',
            labelRu: 'Вместимость',
            value: '200-500 l' 
          },
          { 
            label: 'Darbo plotis', 
            labelEn: 'Working width',
            labelRu: 'Рабочая ширина',
            value: '1200-1800 mm' 
          },
          { 
            label: 'Svoris', 
            labelEn: 'Weight',
            labelRu: 'Вес',
            value: '120-200 kg' 
          }
        ],
        features: [
          'Tempiama konstrukcija',
          'Didelė talpa',
          'Reguliuojamas paskirstymas',
          'Universalus taikymas'
        ],
        featuresEn: [
          'Towed construction',
          'Large capacity',
          'Adjustable distribution',
          'Universal application'
        ],
        featuresRu: [
          'Прицепная конструкция',
          'Большая вместимость',
          'Регулируемое распределение',
          'Универсальное применение'
        ],
        applications: [
          'Kelių priežiūra',
          'Smėlio barstymas',
          'Žvyro barstymas',
          'Teritorijų priežiūra'
        ],
        applicationsEn: [
          'Road maintenance',
          'Sand spreading',
          'Gravel spreading',
          'Area maintenance'
        ],
        applicationsRu: [
          'Обслуживание дорог',
          'Разбрасывание песка',
          'Разбрасывание гравия',
          'Обслуживание территорий'
        ],
        materials: ['S355', 'Cinkuotas plienas']
      },
      {
        id: 'concrete-mixing-bucket-spreader',
        slug: 'concrete-mixing-bucket-spreader',
        nameLt: 'Betono maišymo kaušas',
        nameEn: 'CONCRETE MIXING BUCKET',
        nameRu: 'Ковш для смешивания бетона',
        summary: 'Betono maišymo kaušas krautuvams ir ekskavatorių.',
        summaryEn: 'Concrete mixing bucket for loaders and excavators.',
        summaryRu: 'Ковш для смешивания бетона для погрузчиков и экскаваторов.',
        image: '/images/products/buckets/concrete-mixing-bucket.jpg',
        specs: [
          { 
            label: 'Tūris', 
            labelEn: 'Volume',
            labelRu: 'Объем',
            value: '0.5-2.0 m³' 
          },
          { 
            label: 'Maišymo laikas', 
            labelEn: 'Mixing time',
            labelRu: 'Время смешивания',
            value: '2-5 min' 
          },
          { 
            label: 'Hidraulikos poreikis', 
            labelEn: 'Hydraulic requirement',
            labelRu: 'Потребность в гидравлике',
            value: '80-120 l/min' 
          }
        ]
      }
    ]
  },
  {
    id: 'blades',
    slug: 'blades',
    titleLt: 'Stumdyti ir lyginti',
    titleEn: 'Blades & Ploughs',
    titleRu: 'Отвалы и плуги',
    description: 'Sniego peiliai, žemės valymo grėbliai ir lyginimo įranga.',
    products: [
      {
        id: 'atv-utv-sniego-peilis',
        slug: 'atv-utv-sniego-peilis',
        nameLt: 'ATV/UTV sniego peilis',
        nameEn: 'ATV UTV sniego peilis',
        nameRu: 'Снежный отвал ATV/UTV',
        summary: 'Sniego peilis ATV ir UTV transporto priemonėms žiemos sezonui.',
        summaryEn: 'Snow blade for ATV and UTV vehicles for winter season.',
        summaryRu: 'Снежный отвал для транспортных средств ATV и UTV на зимний сезон.',
        image: '/images/products/blades/snow-plough-forklift.jpg',
        specs: [
          { 
            label: 'Plotis', 
            labelEn: 'Width',
            labelRu: 'Ширина',
            value: '1200-1800 mm' 
          },
          { 
            label: 'Aukštis', 
            labelEn: 'Height',
            labelRu: 'Высота',
            value: '400-600 mm' 
          },
          { 
            label: 'Svoris', 
            labelEn: 'Weight',
            labelRu: 'Вес',
            value: '40-80 kg' 
          }
        ],
        features: [
          'Lengvas montavimas',
          'Reguliuojamas kampas',
          'Guminis ašmuo',
          'Kompaktiškas dizainas'
        ],
        featuresEn: [
          'Easy mounting',
          'Adjustable angle',
          'Rubber blade',
          'Compact design'
        ],
        featuresRu: [
          'Легкий монтаж',
          'Регулируемый угол',
          'Резиновое лезвие',
          'Компактный дизайн'
        ],
        applications: [
          'Sniego valymas',
          'Takų valymas',
          'Privačių teritorijų priežiūra',
          'Žiemos darbai'
        ],
        applicationsEn: [
          'Snow clearing',
          'Path clearing',
          'Private area maintenance',
          'Winter work'
        ],
        applicationsRu: [
          'Уборка снега',
          'Очистка дорожек',
          'Обслуживание частных территорий',
          'Зимние работы'
        ],
        materials: ['S355', 'Guma']
      },
      {
        id: 'snow-plough-forklift',
        slug: 'snow-plough-forklift',
        nameLt: 'Sniego plūgas krautuvui',
        nameEn: 'SNOW PLOUGH FOR FORKLIFT',
        nameRu: 'Снежный плуг для погрузчика',
        summary: 'Sniego plūgas krautuvams ir teleskopiniams krautuvams.',
        summaryEn: 'Snow plough for loaders and telescopic loaders.',
        summaryRu: 'Снежный плуг для погрузчиков и телескопических погрузчиков.',
        image: '/images/products/blades/snow-plough-forklift.jpg',
        specs: [
          { 
            label: 'Plotis', 
            labelEn: 'Width',
            labelRu: 'Ширина',
            value: '2000-3000 mm' 
          },
          { 
            label: 'Aukštis', 
            labelEn: 'Height',
            labelRu: 'Высота',
            value: '600-800 mm' 
          },
          { 
            label: 'Svoris', 
            labelEn: 'Weight',
            labelRu: 'Вес',
            value: '150-300 kg' 
          }
        ],
        features: [
          'Tvirta konstrukcija',
          'Hidraulinis valdymas',
          'Reguliuojamas kampas',
          'Guminis ašmuo'
        ],
        featuresEn: [
          'Strong construction',
          'Hydraulic control',
          'Adjustable angle',
          'Rubber blade'
        ],
        featuresRu: [
          'Прочная конструкция',
          'Гидравлическое управление',
          'Регулируемый угол',
          'Резиновое лезвие'
        ],
        applications: [
          'Sniego valymas',
          'Pramonės teritorijų valymas',
          'Sandėlių valymas',
          'Logistikos centrų priežiūra'
        ],
        applicationsEn: [
          'Snow clearing',
          'Industrial area clearing',
          'Warehouse clearing',
          'Logistics center maintenance'
        ],
        applicationsRu: [
          'Уборка снега',
          'Очистка промышленных территорий',
          'Очистка складов',
          'Обслуживание логистических центров'
        ],
        materials: ['S355', 'Guma']
      },
      {
        id: 'land-cleaner-rake',
        slug: 'land-cleaner-rake',
        nameLt: 'Žemės valymo grėblys',
        nameEn: 'LAND CLEANER RAKE',
        nameRu: 'Грабли для очистки земли',
        summary: 'Žemės valymo grėblys akmenų, šakų ir kitų atliekų šalinimui.',
        summaryEn: 'Land cleaning rake for removing stones, branches and other debris.',
        summaryRu: 'Грабли для очистки земли от камней, веток и другого мусора.',
        image: '/images/products/rakes/land-cleaner-rake.jpg',
        specs: [
          { 
            label: 'Plotis', 
            labelEn: 'Width',
            labelRu: 'Ширина',
            value: '1500-2500 mm' 
          },
          { 
            label: 'Dantų skaičius', 
            labelEn: 'Number of teeth',
            labelRu: 'Количество зубьев',
            value: '15-25 vnt' 
          },
          { 
            label: 'Svoris', 
            labelEn: 'Weight',
            labelRu: 'Вес',
            value: '200-400 kg' 
          }
        ],
        features: [
          'Tvirti dantys',
          'Efektyvus valymas',
          'Universalus taikymas',
          'Ilgas tarnavimo laikas'
        ],
        featuresEn: [
          'Strong teeth',
          'Efficient cleaning',
          'Universal application',
          'Long service life'
        ],
        featuresRu: [
          'Прочные зубья',
          'Эффективная очистка',
          'Универсальное применение',
          'Долгий срок службы'
        ],
        applications: [
          'Žemės valymas',
          'Akmenų rinkimas',
          'Šakų valymas',
          'Teritorijų ruošimas'
        ],
        applicationsEn: [
          'Land clearing',
          'Stone picking',
          'Branch clearing',
          'Area preparation'
        ],
        applicationsRu: [
          'Очистка земли',
          'Сбор камней',
          'Очистка веток',
          'Подготовка территорий'
        ],
        materials: ['Hardox 450', 'S355']
      },
      {
        id: 'grading-rotator',
        slug: 'grading-rotator',
        nameLt: 'Lyginimo rotatorius',
        nameEn: 'GRADING ROTATOR',
        nameRu: 'Планировочный ротатор',
        summary: 'Rotacinis lyginimo įrankis tiksliam paviršių lyginimui.',
        summaryEn: 'Rotary grading tool for precise surface leveling.',
        summaryRu: 'Роторный инструмент для точного выравнивания поверхностей.',
        image: '/images/products/buckets/grading-rotator.jpg',
        specs: [
          { 
            label: 'Sukimosi kampas', 
            labelEn: 'Rotation angle',
            labelRu: 'Угол поворота',
            value: '360°' 
          },
          { 
            label: 'Plotis', 
            labelEn: 'Width',
            labelRu: 'Ширина',
            value: '1500-2500 mm' 
          },
          { 
            label: 'Hidraulikos poreikis', 
            labelEn: 'Hydraulic requirement',
            labelRu: 'Потребность в гидравлике',
            value: '60-100 l/min' 
          }
        ],
        features: [
          '360° sukimasis',
          'Hidraulinis valdymas',
          'Tikslus lyginimas',
          'Universalus taikymas'
        ],
        featuresEn: [
          '360° rotation',
          'Hydraulic control',
          'Precise leveling',
          'Universal application'
        ],
        featuresRu: [
          'Поворот на 360°',
          'Гидравлическое управление',
          'Точное выравнивание',
          'Универсальное применение'
        ],
        applications: [
          'Tikslus lyginimas',
          'Šlaitų formavimas',
          'Kelio tiesimas',
          'Kraštovaizdžio formavimas'
        ],
        applicationsEn: [
          'Precise leveling',
          'Slope forming',
          'Road construction',
          'Landscape forming'
        ],
        applicationsRu: [
          'Точное выравнивание',
          'Формирование склонов',
          'Строительство дорог',
          'Формирование ландшафта'
        ],
        materials: ['S355']
      }
    ]
  },
  {
    id: 'trailers',
    slug: 'trailers',
    titleLt: 'Priekabos ir transportavimas',
    titleEn: 'Trailers & Transport',
    titleRu: 'Прицепы и транспорт',
    description: 'Priekabos ATV/UTV, rampos ir transportavimo sprendimai.',
    products: [
      {
        id: 'atv-utv-priekabos',
        slug: 'atv-utv-priekabos',
        nameLt: 'ATV/UTV priekabos',
        nameEn: 'ATV UTV priekabos',
        nameRu: 'Прицепы ATV/UTV',
        summary: 'Kompaktiškas priekabos ATV ir UTV transporto priemonėms.',
        summaryEn: 'Compact trailers for ATV and UTV vehicles.',
        summaryRu: 'Компактные прицепы для транспортных средств ATV и UTV.',
        image: '/images/products/trailers/ATV UTV priekabos.jpg',
        specs: [
          { 
            label: 'Keliamoji galia', 
            labelEn: 'Load capacity',
            labelRu: 'Грузоподъемность',
            value: '500-1500 kg' 
          },
          { 
            label: 'Talpa', 
            labelEn: 'Capacity',
            labelRu: 'Вместимость',
            value: '0.5-2.0 m³' 
          },
          { 
            label: 'Svoris', 
            labelEn: 'Weight',
            labelRu: 'Вес',
            value: '150-400 kg' 
          }
        ],
        features: [
          'Kompaktiškas dizainas',
          'Tvirta konstrukcija',
          'Lengvas valdymas',
          'Universalus taikymas'
        ],
        featuresEn: [
          'Compact design',
          'Strong construction',
          'Easy handling',
          'Universal application'
        ],
        featuresRu: [
          'Компактный дизайн',
          'Прочная конструкция',
          'Легкое управление',
          'Универсальное применение'
        ],
        applications: [
          'Medžiagų transportavimas',
          'Žemės ūkio darbai',
          'Miško darbai',
          'Statybos darbai'
        ],
        applicationsEn: [
          'Material transport',
          'Agricultural work',
          'Forest work',
          'Construction work'
        ],
        applicationsRu: [
          'Транспортировка материалов',
          'Сельскохозяйственные работы',
          'Лесные работы',
          'Строительные работы'
        ],
        materials: ['S355', 'Cinkuotas plienas']
      },
      {
        id: 'atv-utv-trailer',
        slug: 'atv-utv-trailer',
        nameLt: 'ATV/UTV priekaba',
        nameEn: 'ATV UTV Trailer',
        nameRu: 'Прицеп ATV/UTV',
        summary: 'Universali priekaba ATV ir UTV transporto priemonėms.',
        summaryEn: 'Universal trailer for ATV and UTV vehicles.',
        summaryRu: 'Универсальный прицеп для транспортных средств ATV и UTV.',
        image: '/images/products/trailers/atv-utv-trailer.jpg',
        specs: [
          { 
            label: 'Keliamoji galia', 
            labelEn: 'Load capacity',
            labelRu: 'Грузоподъемность',
            value: '750-1200 kg' 
          },
          { 
            label: 'Talpa', 
            labelEn: 'Capacity',
            labelRu: 'Вместимость',
            value: '1.0-2.5 m³' 
          },
          { 
            label: 'Svoris', 
            labelEn: 'Weight',
            labelRu: 'Вес',
            value: '200-350 kg' 
          }
        ]
      },
      {
        id: 'durpines-priekabos',
        slug: 'durpines-priekabos',
        nameLt: 'Durpinės priekabos',
        nameEn: 'Peat trailers',
        nameRu: 'Торфяные прицепы',
        summary: 'Specializuotos priekabos durpių ir lengvų medžiagų transportavimui.',
        summaryEn: 'Specialized trailers for peat and light material transport.',
        summaryRu: 'Специализированные прицепы для транспортировки торфа и легких материалов.',
        image: '/images/products/trailers/durpinepriekaba.jpg',
        specs: [
          {
            label: 'Keliamoji galia',
            labelEn: 'Load capacity',
            labelRu: 'Грузоподъемность',
            value: '1500-3000 kg'
          },
          {
            label: 'Talpa',
            labelEn: 'Capacity',
            labelRu: 'Вместимость',
            value: '3.0-6.0 m³'
          },
          {
            label: 'Tipas',
            labelEn: 'Type',
            labelRu: 'Тип',
            value: 'Durpėms'
          }
        ],
        features: [
          'Didelė talpa',
          'Lengvų medžiagų transportavimui',
          'Tvirta konstrukcija',
          'Patvari danga'
        ],
        featuresEn: [
          'Large capacity',
          'For light material transport',
          'Strong construction',
          'Durable coating'
        ],
        featuresRu: [
          'Большая вместимость',
          'Для транспортировки легких материалов',
          'Прочная конструкция',
          'Долговечное покрытие'
        ],
        applications: [
          'Durpių transportavimas',
          'Žemės ūkio darbai',
          'Kompostų pervežimas',
          'Lengvų medžiagų gabenimas'
        ],
        applicationsEn: [
          'Peat transport',
          'Agricultural work',
          'Compost transport',
          'Light material hauling'
        ],
        applicationsRu: [
          'Транспортировка торфа',
          'Сельскохозяйственные работы',
          'Перевозка компоста',
          'Транспортировка легких материалов'
        ],
        materials: ['S355', 'Cinkuotas plienas']
      }
    ]
  },
  {
    id: 'ramps',
    slug: 'ramps',
    titleLt: 'Rampos',
    titleEn: 'Ramps',
    titleRu: 'Рампы',
    description: 'Mobilios ir stacionarios rampos sunkiajai technikai.',
    products: [
      {
        id: 'mobilios-rampos',
        slug: 'mobilios-rampos',
        nameLt: 'Mobilios rampos (7–15 t)',
        nameEn: 'Mobile ramps (7–15 t)',
        nameRu: 'Мобильные рампы (7–15 т)',
        summary: 'Mobilios rampos sunkiajai technikai iki 15 tonų.',
        summaryEn: 'Mobile ramps for heavy machinery up to 15 tons.',
        summaryRu: 'Мобильные рампы для тяжелой техники до 15 тонн.',
        image: '/images/products/ramps/mobilios-rampos.jpg',
        specs: [
          {
            label: 'Keliamoji galia',
            value: '7–15 t'
          },
          {
            label: 'Tipas',
            value: 'Mobili'
          },
          {
            label: 'Reguliuojamas aukštis',
            value: 'Taip'
          }
        ],
        materials: ['S355']
      },
      {
        id: 'stacionarios-rampos',
        slug: 'stacionarios-rampos',
        nameLt: 'Stacionarios rampos (7–20 t)',
        nameEn: 'Stationary ramps (7–20 t)',
        nameRu: 'Стационарные рампы (7–20 т)',
        summary: 'Stacionarios rampos sunkiajai technikai iki 20 tonų.',
        summaryEn: 'Stationary ramps for heavy machinery up to 20 tons.',
        summaryRu: 'Стационарные рампы для тяжелой техники до 20 тонн.',
        image: '/images/products/ramps/stacionarios-rampos-7-20t.jpg',
        specs: [
          {
            label: 'Keliamoji galia',
            value: '7–20 t'
          },
          {
            label: 'Tipas',
            value: 'Stacionari'
          },
          {
            label: 'Tvirtinimas',
            value: 'Prie pastatų'
          }
        ],
        materials: ['S355']
      },
      {
        id: 'konteinerio-rampa-krautuvams',
        slug: 'konteinerio-rampa-krautuvams',
        nameLt: 'Konteinerio rampa krautuvams',
        nameEn: 'Container ramp for forklifts',
        nameRu: 'Контейнерная рампа для погрузчиков',
        summary: 'Konteinerio rampa krautuvų darbams su konteineriais.',
        summaryEn: 'Container ramp for loader work with containers.',
        summaryRu: 'Контейнерная рампа для работы погрузчиков с контейнерами.',
        image: '/images/products/ramps/konteinerio-rampa-krautuvams.jpg',
        specs: [
          {
            label: 'Tipas',
            value: 'Konteinerio rampa'
          },
          {
            label: 'Pritaikymas',
            value: 'Krautuvams'
          },
          {
            label: 'Kompaktiška',
            value: 'Taip'
          }
        ],
        materials: ['S355']
      }
    ]
  },
  {
    id: 'mounting',
    slug: 'mounting',
    titleLt: 'Tvirtinimo elementai ir adapteriai',
    titleEn: 'Mounting & Attachments',
    titleRu: 'Крепления и адаптеры',
    description: 'Tvirtinimo kronšteinai, adapteriai ir jungtys įvairioms mašinoms.',
    products: [
      {
        id: 'mounting-brackets-s-type',
        slug: 'mounting-brackets-s-type',
        nameLt: 'Tvirtinimo laikikliai',
        nameEn: 'MOUNTING BRACKETS S-type',
        nameRu: 'Крепежные кронштейны S-типа',
        summary: 'Universalūs tvirtinimo kronšteinai įvairioms mašinoms.',
        summaryEn: 'Universal mounting brackets for various machines.',
        summaryRu: 'Универсальные крепежные кронштейны для различных машин.',
        image: '/images/products/mounting/mounting-brackets-s-type.jpg',
        specs: [
          { 
            label: 'Tipas', 
            labelEn: 'Type',
            labelRu: 'Тип',
            value: 'S-type' 
          },
          { 
            label: 'Medžiaga', 
            labelEn: 'Material',
            labelRu: 'Материал',
            value: 'S355' 
          },
          { 
            label: 'Keliamoji galia', 
            labelEn: 'Load capacity',
            labelRu: 'Грузоподъемность',
            value: '2-20 t' 
          }
        ],
        features: [
          'Universalus taikymas',
          'Tvirta konstrukcija',
          'Lengvas montavimas',
          'Standartizuotos jungtys'
        ],
        featuresEn: [
          'Universal application',
          'Strong construction',
          'Easy mounting',
          'Standardized connections'
        ],
        featuresRu: [
          'Универсальное применение',
          'Прочная конструкция',
          'Легкий монтаж',
          'Стандартизированные соединения'
        ],
        applications: [
          'Krautuvų adapteriai',
          'Ekskavatorių jungtys',
          'Priedų montavimas',
          'Universalūs sprendimai'
        ],
        applicationsEn: [
          'Loader adapters',
          'Excavator connections',
          'Attachment mounting',
          'Universal solutions'
        ],
        applicationsRu: [
          'Адаптеры погрузчиков',
          'Соединения экскаваторов',
          'Монтаж навесного оборудования',
          'Универсальные решения'
        ],
        materials: ['S355']
      },
      {
        id: 'mounting-brackets-verachtert',
        slug: 'mounting-brackets-verachtert',
        nameLt: 'Tvirtinimo kronšteinai Verachtert tipo',
        nameEn: 'MOUNTING BRACKETS verachtert type',
        nameRu: 'Крепежные кронштейны типа Verachtert',
        summary: 'Specializuoti tvirtinimo kronšteinai Verachtert tipo jungčių.',
        summaryEn: 'Specialized mounting brackets for Verachtert type connections.',
        summaryRu: 'Специализированные крепежные кронштейны для соединений типа Verachtert.',
        image: '/images/products/mounting/mounting-brackets-s-type.jpg',
        specs: [
          { 
            label: 'Tipas', 
            labelEn: 'Type',
            labelRu: 'Тип',
            value: 'Verachtert' 
          },
          { 
            label: 'Medžiaga', 
            labelEn: 'Material',
            labelRu: 'Материал',
            value: 'S355' 
          },
          { 
            label: 'Keliamoji galia', 
            labelEn: 'Load capacity',
            labelRu: 'Грузоподъемность',
            value: '5-25 t' 
          }
        ],
        features: [
          'Verachtert standartas',
          'Greitas keitimas',
          'Aukšta kokybė',
          'Patikimas fiksavimas'
        ],
        featuresEn: [
          'Verachtert standard',
          'Quick change',
          'High quality',
          'Reliable fixing'
        ],
        featuresRu: [
          'Стандарт Verachtert',
          'Быстрая смена',
          'Высокое качество',
          'Надежная фиксация'
        ],
        applications: [
          'Ekskavatorių priedai',
          'Greito keitimo sistemos',
          'Profesionalūs sprendimai',
          'Pramonės darbai'
        ],
        applicationsEn: [
          'Excavator attachments',
          'Quick change systems',
          'Professional solutions',
          'Industrial work'
        ],
        applicationsRu: [
          'Навесное оборудование экскаваторов',
          'Системы быстрой смены',
          'Профессиональные решения',
          'Промышленные работы'
        ],
        materials: ['S355', 'Hardox 400']
      },
      {
        id: 'mounting-brackets-wheel-loaders',
        slug: 'mounting-brackets-wheel-loaders',
        nameLt: 'Tvirtinimo kronšteinai ratiniams krautuvams',
        nameEn: 'MOUNTING BRACKETS wheel loaders',
        nameRu: 'Крепежные кронштейны для колесных погрузчиков',
        summary: 'Specializuoti tvirtinimo kronšteinai ratiniams krautuvams.',
        summaryEn: 'Specialized mounting brackets for wheel loaders.',
        summaryRu: 'Специализированные крепежные кронштейны для колесных погрузчиков.',
        image: '/images/products/mounting/mounting-brackets-s-type.jpg',
        specs: [
          { 
            label: 'Tipas', 
            labelEn: 'Type',
            labelRu: 'Тип',
            value: 'Wheel loader' 
          },
          { 
            label: 'Medžiaga', 
            labelEn: 'Material',
            labelRu: 'Материал',
            value: 'S355' 
          },
          { 
            label: 'Keliamoji galia', 
            labelEn: 'Load capacity',
            labelRu: 'Грузоподъемность',
            value: '3-15 t' 
          }
        ],
        features: [
          'Ratiniams krautuvams',
          'Optimizuota konstrukcija',
          'Lengvas montavimas',
          'Universalus taikymas'
        ],
        featuresEn: [
          'For wheel loaders',
          'Optimized construction',
          'Easy mounting',
          'Universal application'
        ],
        featuresRu: [
          'Для колесных погрузчиков',
          'Оптимизированная конструкция',
          'Легкий монтаж',
          'Универсальное применение'
        ],
        applications: [
          'Ratinių krautuvų priedai',
          'Kaušų montavimas',
          'Priedų keitimas',
          'Statybos darbai'
        ],
        applicationsEn: [
          'Wheel loader attachments',
          'Bucket mounting',
          'Attachment changing',
          'Construction work'
        ],
        applicationsRu: [
          'Навесное оборудование колесных погрузчиков',
          'Монтаж ковшей',
          'Смена навесного оборудования',
          'Строительные работы'
        ],
        materials: ['S355']
      },
      {
        id: 'telehandler-forks',
        slug: 'telehandler-forks',
        nameLt: 'Padėklų šakės',
        nameEn: 'Pallet forks',
        nameRu: 'Вилы для поддонов',
        summary: 'Padėklų šakės krautuvams ir ekskavatorių.',
        summaryEn: 'Pallet forks for loaders and excavators.',
        summaryRu: 'Вилы для поддонов для погрузчиков и экскаваторов.',
        image: '/images/products/telehandler/telehandler-forks.jpg',
        specs: [
          { 
            label: 'Ilgis', 
            labelEn: 'Length',
            labelRu: 'Длина',
            value: '1000-1500 mm' 
          },
          { 
            label: 'Keliamoji galia', 
            labelEn: 'Load capacity',
            labelRu: 'Грузоподъемность',
            value: '2-8 t' 
          },
          { 
            label: 'Plotis', 
            labelEn: 'Width',
            labelRu: 'Ширина',
            value: '100-150 mm' 
          }
        ],
        features: [
          'Standartinės šakės',
          'Tvirta konstrukcija',
          'Universalus taikymas',
          'Lengvas montavimas'
        ],
        featuresEn: [
          'Standard forks',
          'Strong construction',
          'Universal application',
          'Easy mounting'
        ],
        featuresRu: [
          'Стандартные вилы',
          'Прочная конструкция',
          'Универсальное применение',
          'Легкий монтаж'
        ],
        applications: [
          'Padėklų krova',
          'Sandėliavimo darbai',
          'Logistikos darbai',
          'Pramonės darbai'
        ],
        applicationsEn: [
          'Pallet loading',
          'Warehousing work',
          'Logistics work',
          'Industrial work'
        ],
        applicationsRu: [
          'Погрузка поддонов',
          'Складские работы',
          'Логистические работы',
          'Промышленные работы'
        ],
        materials: ['S355']
      },
      {
        id: 'telehandler-wheel-loader-forks',
        slug: 'telehandler-wheel-loader-forks',
        nameLt: 'Krautuvų šakės – telehandler/ratiniams',
        nameEn: 'TELEHANDLER AND wheel loader forks',
        nameRu: 'Вилы для телескопических и колесных погрузчиков',
        summary: 'Specializuotos šakės telehandler ir ratiniams krautuvams.',
        summaryEn: 'Specialized forks for telehandler and wheel loaders.',
        summaryRu: 'Специализированные вилы для телескопических и колесных погрузчиков.',
        image: '/images/products/telehandler/telehandler-forks.jpg',
        specs: [
          { 
            label: 'Tipas', 
            labelEn: 'Type',
            labelRu: 'Тип',
            value: 'Telehandler/Wheel loader' 
          },
          { 
            label: 'Ilgis', 
            labelEn: 'Length',
            labelRu: 'Длина',
            value: '1200-1800 mm' 
          },
          { 
            label: 'Keliamoji galia', 
            labelEn: 'Load capacity',
            labelRu: 'Грузоподъемность',
            value: '3-12 t' 
          }
        ],
        features: [
          'Dviejų tipų sprendimas',
          'Optimizuota konstrukcija',
          'Aukšta keliamoji galia',
          'Profesionalus sprendimas'
        ],
        featuresEn: [
          'Two-type solution',
          'Optimized construction',
          'High load capacity',
          'Professional solution'
        ],
        featuresRu: [
          'Решение для двух типов',
          'Оптимизированная конструкция',
          'Высокая грузоподъемность',
          'Профессиональное решение'
        ],
        applications: [
          'Telehandler darbai',
          'Ratinių krautuvų darbai',
          'Aukšto kėlimo darbai',
          'Sunkių krovinių krova'
        ],
        applicationsEn: [
          'Telehandler work',
          'Wheel loader work',
          'High lifting work',
          'Heavy cargo loading'
        ],
        applicationsRu: [
          'Работа телескопических погрузчиков',
          'Работа колесных погрузчиков',
          'Работы на высоте',
          'Погрузка тяжелых грузов'
        ],
        materials: ['S355', 'Hardox 400']
      }
    ]
  },
  {
    id: 'containers',
    slug: 'containers',
    titleLt: 'Konteineriai',
    titleEn: 'Containers',
    titleRu: 'Контейнеры',
    description: 'Hardox konteineriai kablio keltuvo sistemoms.',
    products: [
      {
        id: 'hardox-hooklift-konteineriai',
        slug: 'hardox-hooklift-konteineriai',
        nameLt: 'Hardox kablio keltuvo konteineriai',
        nameEn: 'Hardox hooklift containers',
        nameRu: 'Контейнеры Hardox для крюкового подъемника',
        summary: 'Hardox konteineriai kablio keltuvo sistemoms.',
        summaryEn: 'Hardox containers for hooklift systems.',
        summaryRu: 'Контейнеры Hardox для систем крюкового подъемника.',
        image: '/images/products/hardox-kablio-keltuvo-konteineriai/hardox-hooklift-containers.jpg',
        specs: [
          {
            label: 'Medžiaga',
            labelEn: 'Material',
            labelRu: 'Материал',
            value: 'Hardox 450/500'
          },
          {
            label: 'Tūris',
            labelEn: 'Volume',
            labelRu: 'Объем',
            value: '10-40 m³'
          },
          {
            label: 'Keliamoji galia',
            labelEn: 'Load capacity',
            labelRu: 'Грузоподъемность',
            value: '5-25 t'
          }
        ],
        features: [
          'Hardox plienas',
          'Maksimalus atsparumas',
          'Kablio keltuvo sistema',
          'Ilgas tarnavimo laikas'
        ],
        featuresEn: [
          'Hardox steel',
          'Maximum durability',
          'Hooklift system',
          'Long service life'
        ],
        featuresRu: [
          'Сталь Hardox',
          'Максимальная прочность',
          'Система крюкового подъемника',
          'Долгий срок службы'
        ],
        applications: [
          'Atliekų tvarkymas',
          'Statybos atliekos',
          'Pramonės atliekos',
          'Transportavimo sprendimai'
        ],
        applicationsEn: [
          'Waste management',
          'Construction waste',
          'Industrial waste',
          'Transport solutions'
        ],
        applicationsRu: [
          'Управление отходами',
          'Строительные отходы',
          'Промышленные отходы',
          'Транспортные решения'
        ],
        materials: ['Hardox 450', 'Hardox 500']
      }
    ]
  },
  {
    id: 'special',
    slug: 'special',
    titleLt: 'Specialūs ir kiti priedai',
    titleEn: 'Special & Miscellaneous',
    titleRu: 'Специальные и прочие',
    description: 'Specializuoti gaminiai ir nestandartiniai sprendimai.',
    products: [
      {
        id: 'stogo-santvaru-presas',
        slug: 'stogo-santvaru-presas',
        nameLt: 'Stogo santvarų presas',
        nameEn: 'Stogo santvarų presas',
        nameRu: 'Пресс для стропильных ферм',
        summary: 'Stogo santvarų presas, pritaikomas pagal poreikį.',
        summaryEn: 'Roof truss press, customized according to needs.',
        summaryRu: 'Пресс для стропильных ферм, адаптированный под потребности.',
        image: '/images/products/stogo-santvaru-presas/Stogo santvaru presas copy copy.jpg',
        specs: [
          { 
            label: 'Spaudimo jėga', 
            labelEn: 'Pressing force',
            labelRu: 'Сила прессования',
            value: '50-200 kN' 
          },
          { 
            label: 'Darbo plotis', 
            labelEn: 'Working width',
            labelRu: 'Рабочая ширина',
            value: '3-12 m' 
          },
          { 
            label: 'Valdymas', 
            labelEn: 'Control',
            labelRu: 'Управление',
            value: 'Hidraulinis/Pneumatinis' 
          }
        ],
        features: [
          'Automatinis ciklas',
          'Reguliuojama jėga',
          'Tikslus pozicionavimas',
          'Saugos sistemos'
        ],
        featuresEn: [
          'Automatic cycle',
          'Adjustable force',
          'Precise positioning',
          'Safety systems'
        ],
        featuresRu: [
          'Автоматический цикл',
          'Регулируемая сила',
          'Точное позиционирование',
          'Системы безопасности'
        ],
        applications: [
          'Stogo santvarų gamyba',
          'Medienos konstrukcijų spaudimas',
          'Serijinė gamyba',
          'Pramonės sprendimai'
        ],
        applicationsEn: [
          'Roof truss production',
          'Timber construction pressing',
          'Series production',
          'Industrial solutions'
        ],
        applicationsRu: [
          'Производство стропильных ферм',
          'Прессование деревянных конструкций',
          'Серийное производство',
          'Промышленные решения'
        ],
        materials: ['S355', 'Nerūdijantis plienas']
      },
      {
        id: 'sakinio-krautuvo-savivarte-talpa',
        slug: 'sakinio-krautuvo-savivarte-talpa',
        nameLt: 'Šakinio krautuvo savivartė talpa',
        nameEn: 'Šakinio krautuvo savivartė talpa',
        nameRu: 'Самосвальный контейнер для вилочного погрузчика',
        summary: 'Savivartė talpa šakiniams krautuvams medžiagų transportavimui.',
        summaryEn: 'Self-dumping container for forklift material transport.',
        summaryRu: 'Самосвальный контейнер для транспортировки материалов вилочным погрузчиком.',
        image: '/images/products/sakinio-krautuvo-savivarte-talpa/Sakinio krautuvo savivarte talpa.jpg',
        specs: [
          { 
            label: 'Tūris', 
            labelEn: 'Volume',
            labelRu: 'Объем',
            value: '0.5-3.0 m³' 
          },
          { 
            label: 'Keliamoji galia', 
            labelEn: 'Load capacity',
            labelRu: 'Грузоподъемность',
            value: '1-5 t' 
          },
          { 
            label: 'Iškrovimo kampas', 
            labelEn: 'Discharge angle',
            labelRu: 'Угол разгрузки',
            value: '45-60°' 
          }
        ],
        features: [
          'Savivartė konstrukcija',
          'Hidraulinis valdymas',
          'Kompaktiškas dizainas',
          'Lengvas valdymas'
        ],
        featuresEn: [
          'Self-dumping construction',
          'Hydraulic control',
          'Compact design',
          'Easy control'
        ],
        featuresRu: [
          'Самосвальная конструкция',
          'Гидравлическое управление',
          'Компактный дизайн',
          'Легкое управление'
        ],
        applications: [
          'Medžiagų transportavimas',
          'Atliekų tvarkymas',
          'Statybos darbai',
          'Sandėliavimo darbai'
        ],
        applicationsEn: [
          'Material transport',
          'Waste management',
          'Construction work',
          'Warehousing work'
        ],
        applicationsRu: [
          'Транспортировка материалов',
          'Управление отходами',
          'Строительные работы',
          'Складские работы'
        ],
        materials: ['S355']
      },
      {
        id: 'saugos-kopeteles-su-platforma',
        slug: 'saugos-kopeteles-su-platforma',
        nameLt: 'Saugos kopėčios su platforma',
        nameEn: 'Saugos kopėčios su platforma',
        nameRu: 'Лестница безопасности с платформой',
        summary: 'Saugos kopėčios su platforma aukštumoje dirbantiems darbuotojams.',
        summaryEn: 'Safety ladder with platform for workers working at height.',
        summaryRu: 'Лестница безопасности с платформой для работников, работающих на высоте.',
        image: '/images/products/saugos-kopeteles-su-platforma/Saugos kopecios su platforma copy.jpg',
        specs: [
          { 
            label: 'Aukštis', 
            labelEn: 'Height',
            labelRu: 'Высота',
            value: '2-6 m' 
          },
          { 
            label: 'Platformos dydis', 
            labelEn: 'Platform size',
            labelRu: 'Размер платформы',
            value: '1.0x1.5 m' 
          },
          { 
            label: 'Keliamoji galia', 
            labelEn: 'Load capacity',
            labelRu: 'Грузоподъемность',
            value: '300 kg' 
          }
        ],
        features: [
          'Saugi konstrukcija',
          'Stabili platforma',
          'Apsauginiai turėklai',
          'Standartų atitiktis'
        ],
        featuresEn: [
          'Safe construction',
          'Stable platform',
          'Safety railings',
          'Standards compliance'
        ],
        featuresRu: [
          'Безопасная конструкция',
          'Стабильная платформа',
          'Защитные перила',
          'Соответствие стандартам'
        ],
        applications: [
          'Aukštumoje darbai',
          'Pramonės objektai',
          'Statybos darbai',
          'Priežiūros darbai'
        ],
        applicationsEn: [
          'Work at height',
          'Industrial facilities',
          'Construction work',
          'Maintenance work'
        ],
        applicationsRu: [
          'Работы на высоте',
          'Промышленные объекты',
          'Строительные работы',
          'Работы по техническому обслуживанию'
        ],
        materials: ['S355', 'Cinkuotas plienas']
      }
    ]
  }
];