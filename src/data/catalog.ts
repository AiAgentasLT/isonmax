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

export interface SpecsTable {
  headers: {
    lt: string[];
    en: string[];
    ru: string[];
  };
  rows: string[][] | {
    lt: string[][];
    en: string[][];
    ru: string[][];
  };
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
  images?: string[];
  imagePositions?: string[];
  specs?: ProductSpec[];
  specsTable?: SpecsTable;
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
    id: 'excavator-attachments',
    slug: 'ekskavatoriams',
    titleLt: 'Ekskavatorių priedai',
    titleEn: 'Excavator Attachments',
    titleRu: 'Навесное оборудование для экскаваторов',
    description: 'Kaušai, griebiai ir kiti priedai ekskavatoriams',
    products: [
      {
        id: 'planiravimo-kausas',
        slug: 'planiravimo-kausas',
        nameLt: 'Planiravimo kaušai nuo 1 - 8 tonų ekskavatoriams',
        nameEn: 'Grading Buckets from 1 - 8 tons for excavators',
        nameRu: 'Планировочные ковши от 1 - 8 тонн для экскаваторов',
        summary: 'Tikslūs planiravimo kaušai paviršių lyginimui ir žemės darbams 1-8 tonų ekskavatorims.',
        summaryEn: 'Precision grading buckets for surface leveling and earthworks for 1-8 ton excavators.',
        summaryRu: 'Точные планировочные ковши для выравнивания поверхностей и земляных работ для экскаваторов 1-8 тонн.',
        image: 'https://qaijzxrvdpdzjvdkxkbk.supabase.co/storage/v1/object/public/ekskavatoriupriedai/planiravimokausainuo18tonuekskavatoriams1.jpg',
        images: [
          'https://qaijzxrvdpdzjvdkxkbk.supabase.co/storage/v1/object/public/ekskavatoriupriedai/planiravimokausainuo18tonuekskavatoriams1.jpg',
          'https://qaijzxrvdpdzjvdkxkbk.supabase.co/storage/v1/object/public/ekskavatoriupriedai/planiravimokausainuo18tonuekskavatoriams2.jpg',
          'https://qaijzxrvdpdzjvdkxkbk.supabase.co/storage/v1/object/public/ekskavatoriupriedai/planiravimokausainuo18tonuekskavatoriams3.jpg',
          'https://qaijzxrvdpdzjvdkxkbk.supabase.co/storage/v1/object/public/ekskavatoriupriedai/planiravimokausainuo18tonuekskavatoriams4.jpg',
          'https://qaijzxrvdpdzjvdkxkbk.supabase.co/storage/v1/object/public/ekskavatoriupriedai/planiravimokausainuo18tonuekskavatoriams5.jpg',
          'https://qaijzxrvdpdzjvdkxkbk.supabase.co/storage/v1/object/public/ekskavatoriupriedai/planiravimokausainuo18tonuekskavatoriams6.jpg',
          'https://qaijzxrvdpdzjvdkxkbk.supabase.co/storage/v1/object/public/ekskavatoriupriedai/planiravimokausainuo18tonuekskavatoriams7.jpg',
          'https://qaijzxrvdpdzjvdkxkbk.supabase.co/storage/v1/object/public/ekskavatoriupriedai/planiravimokausainuo18tonuekskavatoriams8.jpg',
          'https://qaijzxrvdpdzjvdkxkbk.supabase.co/storage/v1/object/public/ekskavatoriupriedai/planiravimokausainuo18tonuekskavatoriams9.jpg'
        ],
        models: [
          {
            model: 'PB-700',
            specs: [
              { label: 'Modelis', labelEn: 'Model', labelRu: 'Модель', value: 'PB-700' },
              { label: 'Plotis', labelEn: 'Width', labelRu: 'Ширина', value: '700 mm' },
              { label: 'Aukštis', labelEn: 'Height', labelRu: 'Высота', value: '240 mm' },
              { label: 'Gylis', labelEn: 'Depth', labelRu: 'Глубина', value: '250 mm' },
              { label: 'Tūris', labelEn: 'Volume', labelRu: 'Объем', value: '40 ltr' },
              { label: 'Svoris', labelEn: 'Weight', labelRu: 'Вес', value: '60 kg' },
              { label: 'Cilindrai', labelEn: 'Cylinders', labelRu: 'Цилиндры', value: '1' },
              { label: 'Ekskavatoriaus svoris', labelEn: 'Excavator weight', labelRu: 'Вес экскаватора', value: '1–2 t' }
            ]
          },
          {
            model: 'PB-800',
            specs: [
              { label: 'Modelis', labelEn: 'Model', labelRu: 'Модель', value: 'PB-800' },
              { label: 'Plotis', labelEn: 'Width', labelRu: 'Ширина', value: '800 mm' },
              { label: 'Aukštis', labelEn: 'Height', labelRu: 'Высота', value: '415 mm' },
              { label: 'Gylis', labelEn: 'Depth', labelRu: 'Глубина', value: '490 mm' },
              { label: 'Tūris', labelEn: 'Volume', labelRu: 'Объем', value: '70 ltr' },
              { label: 'Svoris', labelEn: 'Weight', labelRu: 'Вес', value: '90 kg' },
              { label: 'Cilindrai', labelEn: 'Cylinders', labelRu: 'Цилиндры', value: '1' },
              { label: 'Ekskavatoriaus svoris', labelEn: 'Excavator weight', labelRu: 'Вес экскаватора', value: '2–3 t' }
            ]
          },
          {
            model: 'PB-1000',
            specs: [
              { label: 'Modelis', labelEn: 'Model', labelRu: 'Модель', value: 'PB-1000' },
              { label: 'Plotis', labelEn: 'Width', labelRu: 'Ширина', value: '1000 mm' },
              { label: 'Aukštis', labelEn: 'Height', labelRu: 'Высота', value: '415 mm' },
              { label: 'Gylis', labelEn: 'Depth', labelRu: 'Глубина', value: '490 mm' },
              { label: 'Tūris', labelEn: 'Volume', labelRu: 'Объем', value: '90 ltr' },
              { label: 'Svoris', labelEn: 'Weight', labelRu: 'Вес', value: '110 kg' },
              { label: 'Cilindrai', labelEn: 'Cylinders', labelRu: 'Цилиндры', value: '1' },
              { label: 'Ekskavatoriaus svoris', labelEn: 'Excavator weight', labelRu: 'Вес экскаватора', value: '3–4 t' }
            ]
          },
          {
            model: 'PB-1200',
            specs: [
              { label: 'Modelis', labelEn: 'Model', labelRu: 'Модель', value: 'PB-1200' },
              { label: 'Plotis', labelEn: 'Width', labelRu: 'Ширина', value: '1200 mm' },
              { label: 'Aukštis', labelEn: 'Height', labelRu: 'Высота', value: '415 mm' },
              { label: 'Gylis', labelEn: 'Depth', labelRu: 'Глубина', value: '655 mm' },
              { label: 'Tūris', labelEn: 'Volume', labelRu: 'Объем', value: '170 ltr' },
              { label: 'Svoris', labelEn: 'Weight', labelRu: 'Вес', value: '180 kg' },
              { label: 'Cilindrai', labelEn: 'Cylinders', labelRu: 'Цилиндры', value: '1' },
              { label: 'Ekskavatoriaus svoris', labelEn: 'Excavator weight', labelRu: 'Вес экскаватора', value: '5 t' }
            ]
          },
          {
            model: 'PB-1500 (230L)',
            specs: [
              { label: 'Modelis', labelEn: 'Model', labelRu: 'Модель', value: 'PB-1500' },
              { label: 'Plotis', labelEn: 'Width', labelRu: 'Ширина', value: '1500 mm' },
              { label: 'Aukštis', labelEn: 'Height', labelRu: 'Высота', value: '520 mm' },
              { label: 'Gylis', labelEn: 'Depth', labelRu: 'Глубина', value: '655 mm' },
              { label: 'Tūris', labelEn: 'Volume', labelRu: 'Объем', value: '230 ltr' },
              { label: 'Svoris', labelEn: 'Weight', labelRu: 'Вес', value: '230 kg' },
              { label: 'Cilindrai', labelEn: 'Cylinders', labelRu: 'Цилиндры', value: '2' },
              { label: 'Ekskavatoriaus svoris', labelEn: 'Excavator weight', labelRu: 'Вес экскаватора', value: '5–6 t' }
            ]
          },
          {
            model: 'PB-1500 (330L)',
            specs: [
              { label: 'Modelis', labelEn: 'Model', labelRu: 'Модель', value: 'PB-1500' },
              { label: 'Plotis', labelEn: 'Width', labelRu: 'Ширина', value: '1500 mm' },
              { label: 'Aukštis', labelEn: 'Height', labelRu: 'Высота', value: '570 mm' },
              { label: 'Gylis', labelEn: 'Depth', labelRu: 'Глубина', value: '761 mm' },
              { label: 'Tūris', labelEn: 'Volume', labelRu: 'Объем', value: '330 ltr' },
              { label: 'Svoris', labelEn: 'Weight', labelRu: 'Вес', value: '310 kg' },
              { label: 'Cilindrai', labelEn: 'Cylinders', labelRu: 'Цилиндры', value: '2' },
              { label: 'Ekskavatoriaus svoris', labelEn: 'Excavator weight', labelRu: 'Вес экскаватора', value: '6–8 t' }
            ]
          },
          {
            model: 'PB-1700',
            specs: [
              { label: 'Modelis', labelEn: 'Model', labelRu: 'Модель', value: 'PB-1700' },
              { label: 'Plotis', labelEn: 'Width', labelRu: 'Ширина', value: '1700 mm' },
              { label: 'Aukštis', labelEn: 'Height', labelRu: 'Высота', value: '570 mm' },
              { label: 'Gylis', labelEn: 'Depth', labelRu: 'Глубина', value: '761 mm' },
              { label: 'Tūris', labelEn: 'Volume', labelRu: 'Объем', value: '360 ltr' },
              { label: 'Svoris', labelEn: 'Weight', labelRu: 'Вес', value: '340 kg' },
              { label: 'Cilindrai', labelEn: 'Cylinders', labelRu: 'Цилиндры', value: '2' },
              { label: 'Ekskavatoriaus svoris', labelEn: 'Excavator weight', labelRu: 'Вес экскаватора', value: '6–8 t' }
            ]
          }
        ],
        specsTable: {
          headers: {
            lt: ['Modelis', 'Plotis', 'Aukštis', 'Gylis', 'Tūris', 'Svoris', 'Cilindrai', 'Ekskavatoriaus svoris'],
            en: ['Model', 'Width', 'Height', 'Depth', 'Volume', 'Weight', 'Cylinders', 'Excavator weight'],
            ru: ['Модель', 'Ширина', 'Высота', 'Глубина', 'Объем', 'Вес', 'Цилиндры', 'Вес экскаватора']
          },
          rows: [
            ['PB-700', '700 mm', '240 mm', '250 mm', '40 ltr', '60 kg', '1', '1–2 t'],
            ['PB-800', '800 mm', '415 mm', '490 mm', '70 ltr', '90 kg', '1', '2–3 t'],
            ['PB-1000', '1000 mm', '415 mm', '490 mm', '90 ltr', '110 kg', '1', '3–4 t'],
            ['PB-1200', '1200 mm', '415 mm', '655 mm', '170 ltr', '180 kg', '1', '5 t'],
            ['PB-1500', '1500 mm', '520 mm', '655 mm', '230 ltr', '230 kg', '2', '5–6 t'],
            ['PB-1500', '1500 mm', '570 mm', '761 mm', '330 ltr', '310 kg', '2', '6–8 t'],
            ['PB-1700', '1700 mm', '570 mm', '761 mm', '360 ltr', '340 kg', '2', '6–8 t']
          ]
        },
        specs: [
          {
            label: 'Modeliai',
            labelEn: 'Models',
            labelRu: 'Модели',
            value: 'PB-700, PB-800, PB-1000, PB-1200, PB-1500, PB-1700'
          },
          {
            label: 'Plotis',
            labelEn: 'Width',
            labelRu: 'Ширина',
            value: '700-1700 mm'
          },
          {
            label: 'Tūris',
            labelEn: 'Volume',
            labelRu: 'Объем',
            value: '40-360 ltr'
          },
          {
            label: 'Ekskavatoriaus svoris',
            labelEn: 'Excavator weight',
            labelRu: 'Вес экскаватора',
            value: '1-8 t'
          }
        ],
        features: [
          'Platus dugnas tiksliam lyginimui',
          'Hardox dantys ilgaamžiškumui',
          'Pritaikomas įvairiems ekskavatorių',
          'Stipri konstrukcija'
        ],
        featuresEn: [
          'Wide bottom for precise leveling',
          'Hardox teeth for durability',
          'Adaptable to various excavators',
          'Strong construction'
        ],
        featuresRu: [
          'Широкое дно для точного выравнивания',
          'Зубья Hardox для долговечности',
          'Адаптируется к различным экскаваторам',
          'Прочная конструкция'
        ],
        applications: [
          'Paviršių lyginimas',
          'Griovių formavimas',
          'Kelių statyba',
          'Statybvietės paruošimas'
        ],
        applicationsEn: [
          'Surface leveling',
          'Ditch forming',
          'Road construction',
          'Site preparation'
        ],
        applicationsRu: [
          'Выравнивание поверхностей',
          'Формирование канав',
          'Дорожное строительство',
          'Подготовка площадки'
        ],
        materials: ['S355', 'Hardox 450', 'Hardox 500']
      },
      {
        id: 'planiravimo-kausai-10-20t',
        slug: 'planiravimo-kausai-10-20t',
        nameLt: 'Planiravimo kaušai nuo 10 - 20 tonų ekskavatoriams',
        nameEn: 'Grading Buckets from 10 - 20 tons for excavators',
        nameRu: 'Планировочные ковши от 10 - 20 тонн для экскаваторов',
        summary: 'Profesionalūs planiravimo kaušai vidutinės klasės 10-20 tonų ekskavatorims.',
        summaryEn: 'Professional grading buckets for medium class 10-20 ton excavators.',
        summaryRu: 'Профессиональные планировочные ковши для среднеклассных экскаваторов 10-20 тонн.',
        image: 'https://qaijzxrvdpdzjvdkxkbk.supabase.co/storage/v1/object/public/ekskavatoriupriedai/planiravimokausainuo1020tonuekskavatoriams1.jpg',
        images: [
          'https://qaijzxrvdpdzjvdkxkbk.supabase.co/storage/v1/object/public/ekskavatoriupriedai/planiravimokausainuo1020tonuekskavatoriams1.jpg',
          'https://qaijzxrvdpdzjvdkxkbk.supabase.co/storage/v1/object/public/ekskavatoriupriedai/planiravimokausainuo1020tonuekskavatoriams2.jpg',
          'https://qaijzxrvdpdzjvdkxkbk.supabase.co/storage/v1/object/public/ekskavatoriupriedai/planiravimokausainuo1020tonuekskavatoriams3.jpg',
          'https://qaijzxrvdpdzjvdkxkbk.supabase.co/storage/v1/object/public/ekskavatoriupriedai/planiravimokausainuo1020tonuekskavatoriams4.jpg',
          'https://qaijzxrvdpdzjvdkxkbk.supabase.co/storage/v1/object/public/ekskavatoriupriedai/planiravimokausainuo1020tonuekskavatoriams5.jpg'
        ],
        models: [
          {
            model: 'TB-150H',
            specs: [
              { label: 'Modelis', labelEn: 'Model', labelRu: 'Модель', value: 'TB-150H' },
              { label: 'Plotis', labelEn: 'Width', labelRu: 'Ширина', value: '1500 mm' },
              { label: 'Aukštis', labelEn: 'Height', labelRu: 'Высота', value: '562 mm' },
              { label: 'Tūris', labelEn: 'Volume', labelRu: 'Объем', value: '190 ltr' },
              { label: 'Svoris', labelEn: 'Weight', labelRu: 'Вес', value: '240 kg' },
              { label: 'Ekskavatoriaus svoris', labelEn: 'Excavator weight', labelRu: 'Вес экскаватора', value: '6–10 t' }
            ]
          },
          {
            model: 'TB-180H',
            specs: [
              { label: 'Modelis', labelEn: 'Model', labelRu: 'Модель', value: 'TB-180H' },
              { label: 'Plotis', labelEn: 'Width', labelRu: 'Ширина', value: '1800 mm' },
              { label: 'Aukštis', labelEn: 'Height', labelRu: 'Высота', value: '800 mm' },
              { label: 'Tūris', labelEn: 'Volume', labelRu: 'Объем', value: '370 ltr' },
              { label: 'Svoris', labelEn: 'Weight', labelRu: 'Вес', value: '650 kg' },
              { label: 'Ekskavatoriaus svoris', labelEn: 'Excavator weight', labelRu: 'Вес экскаватора', value: '14–18 t' }
            ]
          },
          {
            model: 'TB-200H',
            specs: [
              { label: 'Modelis', labelEn: 'Model', labelRu: 'Модель', value: 'TB-200H' },
              { label: 'Plotis', labelEn: 'Width', labelRu: 'Ширина', value: '2000 mm' },
              { label: 'Aukštis', labelEn: 'Height', labelRu: 'Высота', value: '800 mm' },
              { label: 'Tūris', labelEn: 'Volume', labelRu: 'Объем', value: '410 ltr' },
              { label: 'Svoris', labelEn: 'Weight', labelRu: 'Вес', value: '630 kg' },
              { label: 'Ekskavatoriaus svoris', labelEn: 'Excavator weight', labelRu: 'Вес экскаватора', value: '14–18 t' }
            ]
          },
          {
            model: 'TBS-180H',
            specs: [
              { label: 'Modelis', labelEn: 'Model', labelRu: 'Модель', value: 'TBS-180H' },
              { label: 'Plotis', labelEn: 'Width', labelRu: 'Ширина', value: '1800 mm' },
              { label: 'Aukštis', labelEn: 'Height', labelRu: 'Высота', value: '900 mm' },
              { label: 'Tūris', labelEn: 'Volume', labelRu: 'Объем', value: '600 ltr' },
              { label: 'Svoris', labelEn: 'Weight', labelRu: 'Вес', value: '770 kg' },
              { label: 'Ekskavatoriaus svoris', labelEn: 'Excavator weight', labelRu: 'Вес экскаватора', value: '14–18 t' }
            ]
          },
          {
            model: 'TBS-200H',
            specs: [
              { label: 'Modelis', labelEn: 'Model', labelRu: 'Модель', value: 'TBS-200H' },
              { label: 'Plotis', labelEn: 'Width', labelRu: 'Ширина', value: '2000 mm' },
              { label: 'Aukštis', labelEn: 'Height', labelRu: 'Высота', value: '900 mm' },
              { label: 'Tūris', labelEn: 'Volume', labelRu: 'Объем', value: '660 ltr' },
              { label: 'Svoris', labelEn: 'Weight', labelRu: 'Вес', value: '810 kg' },
              { label: 'Ekskavatoriaus svoris', labelEn: 'Excavator weight', labelRu: 'Вес экскаватора', value: '16–20 t' }
            ]
          },
          {
            model: 'TBS-220H',
            specs: [
              { label: 'Modelis', labelEn: 'Model', labelRu: 'Модель', value: 'TBS-220H' },
              { label: 'Plotis', labelEn: 'Width', labelRu: 'Ширина', value: '2200 mm' },
              { label: 'Aukštis', labelEn: 'Height', labelRu: 'Высота', value: '900 mm' },
              { label: 'Tūris', labelEn: 'Volume', labelRu: 'Объем', value: '700 ltr' },
              { label: 'Svoris', labelEn: 'Weight', labelRu: 'Вес', value: '850 kg' },
              { label: 'Ekskavatoriaus svoris', labelEn: 'Excavator weight', labelRu: 'Вес экскаватора', value: '16–20 t' }
            ]
          }
        ],
        specsTable: {
          headers: {
            lt: ['Modelis', 'Plotis', 'Aukštis', 'Tūris', 'Svoris', 'Ekskavatoriaus svoris'],
            en: ['Model', 'Width', 'Height', 'Volume', 'Weight', 'Excavator weight'],
            ru: ['Модель', 'Ширина', 'Высота', 'Объем', 'Вес', 'Вес экскаватора']
          },
          rows: [
            ['TB-150H', '1500 mm', '562 mm', '190 ltr', '240 kg', '6–10 t'],
            ['TB-180H', '1800 mm', '800 mm', '370 ltr', '650 kg', '14–18 t'],
            ['TB-200H', '2000 mm', '800 mm', '410 ltr', '630 kg', '14–18 t'],
            ['TBS-180H', '1800 mm', '900 mm', '600 ltr', '770 kg', '14–18 t'],
            ['TBS-200H', '2000 mm', '900 mm', '660 ltr', '810 kg', '16–20 t'],
            ['TBS-220H', '2200 mm', '900 mm', '700 ltr', '850 kg', '16–20 t']
          ]
        },
        specs: [
          {
            label: 'Modeliai',
            labelEn: 'Models',
            labelRu: 'Модели',
            value: 'TB-150H, TB-180H, TB-200H, TBS-180H, TBS-200H, TBS-220H'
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
            value: '190-700 ltr'
          },
          {
            label: 'Ekskavatoriaus svoris',
            labelEn: 'Excavator weight',
            labelRu: 'Вес экскаватора',
            value: '6-20 t'
          }
        ],
        features: [
          'Sustiprintas rėmas sunkiems darbams',
          'Platus dugnas tiksliam lyginimui',
          'Hardox 450 dantys',
          'Optimizuotas vidutiniams ekskavatorams',
          'Profesionali kokybė'
        ],
        featuresEn: [
          'Reinforced frame for heavy work',
          'Wide bottom for precise leveling',
          'Hardox 450 teeth',
          'Optimized for medium excavators',
          'Professional quality'
        ],
        featuresRu: [
          'Усиленная рама для тяжелых работ',
          'Широкое дно для точного выравнивания',
          'Зубья Hardox 450',
          'Оптимизирован для средних экскаваторов',
          'Профессиональное качество'
        ],
        applications: [
          'Didelių paviršių lyginimas',
          'Kelių ir aikščių statyba',
          'Griovių formavimas',
          'Statybvietės paruošimas',
          'Žemės darbai'
        ],
        applicationsEn: [
          'Large surface leveling',
          'Road and site construction',
          'Ditch forming',
          'Site preparation',
          'Earthworks'
        ],
        applicationsRu: [
          'Выравнивание больших поверхностей',
          'Строительство дорог и площадок',
          'Формирование канав',
          'Подготовка площадки',
          'Земляные работы'
        ],
        materials: ['S355', 'Hardox 450', 'Hardox 500']
      },
      {
        id: 'sietinis-kausas',
        slug: 'sietinis-kausas',
        nameLt: 'Sietinis kaušas',
        nameEn: 'Skeleton Bucket',
        nameRu: 'Просеивающий ковш',
        summary: 'Sietinis kaušas medžiagų rūšiavimui ir atskyrimui nuo žemių.',
        summaryEn: 'Skeleton bucket for material sorting and separation from soil.',
        summaryRu: 'Просеивающий ковш для сортировки материалов и отделения от грунта.',
        image: 'https://qaijzxrvdpdzjvdkxkbk.supabase.co/storage/v1/object/public/ekskavatoriupriedai/sietiniskausas1.jpg',
        images: [
          'https://qaijzxrvdpdzjvdkxkbk.supabase.co/storage/v1/object/public/ekskavatoriupriedai/sietiniskausas1.jpg',
          'https://qaijzxrvdpdzjvdkxkbk.supabase.co/storage/v1/object/public/ekskavatoriupriedai/sietiniskausas2.jpg',
          'https://qaijzxrvdpdzjvdkxkbk.supabase.co/storage/v1/object/public/ekskavatoriupriedai/sietiniskausas3.jpg',
          'https://qaijzxrvdpdzjvdkxkbk.supabase.co/storage/v1/object/public/ekskavatoriupriedai/sietiniskausas4.jpg',
          'https://qaijzxrvdpdzjvdkxkbk.supabase.co/storage/v1/object/public/ekskavatoriupriedai/sietiniskausas5.jpg',
          'https://qaijzxrvdpdzjvdkxkbk.supabase.co/storage/v1/object/public/ekskavatoriupriedai/sietiniskausas6.jpg'
        ],
        models: [
          {
            model: 'SB-1300',
            specs: [
              { label: 'Modelis', labelEn: 'Model', labelRu: 'Модель', value: 'SB-1300' },
              { label: 'Plotis', labelEn: 'Width', labelRu: 'Ширина', value: '900 mm' },
              { label: 'Tūris', labelEn: 'Volume', labelRu: 'Объем', value: '300 litrai' },
              { label: 'Svoris', labelEn: 'Weight', labelRu: 'Вес', value: '240 kg' },
              { label: 'Mašinos svoris', labelEn: 'Machine weight', labelRu: 'Вес машины', value: '3-6 t' }
            ]
          },
          {
            model: 'SB-1500',
            specs: [
              { label: 'Modelis', labelEn: 'Model', labelRu: 'Модель', value: 'SB-1500' },
              { label: 'Plotis', labelEn: 'Width', labelRu: 'Ширина', value: '1300 mm' },
              { label: 'Tūris', labelEn: 'Volume', labelRu: 'Объем', value: '370 litrai' },
              { label: 'Svoris', labelEn: 'Weight', labelRu: 'Вес', value: '300 kg' },
              { label: 'Mašinos svoris', labelEn: 'Machine weight', labelRu: 'Вес машины', value: '6-9 t' }
            ]
          },
          {
            model: 'SB-1600',
            specs: [
              { label: 'Modelis', labelEn: 'Model', labelRu: 'Модель', value: 'SB-1600' },
              { label: 'Plotis', labelEn: 'Width', labelRu: 'Ширина', value: '1600 mm' },
              { label: 'Tūris', labelEn: 'Volume', labelRu: 'Объем', value: '700 litrai' },
              { label: 'Svoris', labelEn: 'Weight', labelRu: 'Вес', value: '590 kg' },
              { label: 'Mašinos svoris', labelEn: 'Machine weight', labelRu: 'Вес машины', value: '10-16 t' }
            ]
          },
          {
            model: 'SB-1600',
            specs: [
              { label: 'Modelis', labelEn: 'Model', labelRu: 'Модель', value: 'SB-1600' },
              { label: 'Plotis', labelEn: 'Width', labelRu: 'Ширина', value: '1600 mm' },
              { label: 'Tūris', labelEn: 'Volume', labelRu: 'Объем', value: '800 litrai' },
              { label: 'Svoris', labelEn: 'Weight', labelRu: 'Вес', value: '700 kg' },
              { label: 'Mašinos svoris', labelEn: 'Machine weight', labelRu: 'Вес машины', value: '12-23 t' }
            ]
          },
          {
            model: 'SB-1800',
            specs: [
              { label: 'Modelis', labelEn: 'Model', labelRu: 'Модель', value: 'SB-1800' },
              { label: 'Plotis', labelEn: 'Width', labelRu: 'Ширина', value: '1800 mm' },
              { label: 'Tūris', labelEn: 'Volume', labelRu: 'Объем', value: '950 litrai' },
              { label: 'Svoris', labelEn: 'Weight', labelRu: 'Вес', value: '820 kg' },
              { label: 'Mašinos svoris', labelEn: 'Machine weight', labelRu: 'Вес машины', value: '20-27 t' }
            ]
          }
        ],
        specs: [
          {
            label: 'Modeliai',
            labelEn: 'Models',
            labelRu: 'Модели',
            value: 'SB-1300, SB-1500, SB-1600, SB-1800'
          },
          {
            label: 'Plotis',
            labelEn: 'Width',
            labelRu: 'Ширина',
            value: '900-1800 mm'
          },
          {
            label: 'Tūris',
            labelEn: 'Volume',
            labelRu: 'Объем',
            value: '300-950 litrai'
          },
          {
            label: 'Mašinos svoris',
            labelEn: 'Machine weight',
            labelRu: 'Вес машины',
            value: '3-27 t'
          }
        ],
        specsTable: {
          headers: {
            lt: ['Modelis', 'Plotis, mm', 'Tūris, litrai', 'Svoris, kg', 'Mašinos svoris, t'],
            en: ['Model', 'Width, mm', 'Volume, liters', 'Weight, kg', 'Machine weight, t'],
            ru: ['Модель', 'Ширина, мм', 'Объем, литры', 'Вес, кг', 'Вес машины, т']
          },
          rows: {
            lt: [
              ['SB-1300', '900', '300', '240', '3-6'],
              ['SB-1500', '1300', '370', '300', '6-9'],
              ['SB-1600', '1600', '700', '590', '10-16'],
              ['SB-1600', '1600', '800', '700', '12-23'],
              ['SB-1800', '1800', '950', '820', '20-27']
            ],
            en: [
              ['SB-1300', '900', '300', '240', '3-6'],
              ['SB-1500', '1300', '370', '300', '6-9'],
              ['SB-1600', '1600', '700', '590', '10-16'],
              ['SB-1600', '1600', '800', '700', '12-23'],
              ['SB-1800', '1800', '950', '820', '20-27']
            ],
            ru: [
              ['SB-1300', '900', '300', '240', '3-6'],
              ['SB-1500', '1300', '370', '300', '6-9'],
              ['SB-1600', '1600', '700', '590', '10-16'],
              ['SB-1600', '1600', '800', '700', '12-23'],
              ['SB-1800', '1800', '950', '820', '20-27']
            ]
          }
        },
        features: [
          'Efektyvus medžiagų atskyrimas',
          'Stiprūs Hardox sieteliai',
          'Optimalus tarpelių dydis',
          'Ilgaamžė konstrukcija',
          'Lengvas valymas'
        ],
        featuresEn: [
          'Efficient material separation',
          'Strong Hardox screens',
          'Optimal gap size',
          'Durable construction',
          'Easy cleaning'
        ],
        featuresRu: [
          'Эффективное разделение материалов',
          'Прочные экраны Hardox',
          'Оптимальный размер зазоров',
          'Долговечная конструкция',
          'Легкая очистка'
        ],
        applications: [
          'Grunto valymas nuo akmenų',
          'Šaknų atskyrimas',
          'Statybinių atliekų rūšiavimas',
          'Kompostavimas',
          'Žvyro sijojimas'
        ],
        applicationsEn: [
          'Soil cleaning from stones',
          'Root separation',
          'Construction waste sorting',
          'Composting',
          'Gravel screening'
        ],
        applicationsRu: [
          'Очистка грунта от камней',
          'Отделение корней',
          'Сортировка строительных отходов',
          'Компостирование',
          'Просеивание гравия'
        ],
        materials: ['S355', 'Hardox 450', 'Hardox 500']
      },
      {
        id: 'kasimo-kausas',
        slug: 'kasimo-kausas',
        nameLt: 'Kasimo kaušas',
        nameEn: 'Digging Bucket',
        nameRu: 'Копающий ковш',
        summary: 'Stiprus kasimo kaušas sunkiems žemės darbams ir gruntui.',
        summaryEn: 'Heavy-duty digging bucket for tough earthworks and soil.',
        summaryRu: 'Усиленный копающий ковш для тяжелых земляных работ.',
        image: 'https://qaijzxrvdpdzjvdkxkbk.supabase.co/storage/v1/object/public/durpynotechnikairpriedai/kasimokausas1.jpg',
        images: [
          'https://qaijzxrvdpdzjvdkxkbk.supabase.co/storage/v1/object/public/durpynotechnikairpriedai/kasimokausas1.jpg',
          'https://qaijzxrvdpdzjvdkxkbk.supabase.co/storage/v1/object/public/durpynotechnikairpriedai/kasimokausas2.jpg',
          'https://qaijzxrvdpdzjvdkxkbk.supabase.co/storage/v1/object/public/durpynotechnikairpriedai/kasimokausas3.jpg',
          'https://qaijzxrvdpdzjvdkxkbk.supabase.co/storage/v1/object/public/durpynotechnikairpriedai/kasimokausas4.jpg',
          'https://qaijzxrvdpdzjvdkxkbk.supabase.co/storage/v1/object/public/durpynotechnikairpriedai/kasimokausas5.jpg',
          'https://qaijzxrvdpdzjvdkxkbk.supabase.co/storage/v1/object/public/durpynotechnikairpriedai/kasimokausas6.jpg'
        ],
        models: [
          { model: 'DB-80', specs: [{ label: 'Modelis', labelEn: 'Model', labelRu: 'Модель', value: 'DB-80' }, { label: 'Plotis', labelEn: 'Width', labelRu: 'Ширина', value: '500 mm' }, { label: 'Tūris', labelEn: 'Volume', labelRu: 'Объем', value: '80 ltr' }, { label: 'Svoris', labelEn: 'Weight', labelRu: 'Вес', value: '60 kg' }, { label: 'Ekskavatoriaus svoris', labelEn: 'Excavator weight', labelRu: 'Вес экскаватора', value: '2 t' }] },
          { model: 'DB-180', specs: [{ label: 'Modelis', labelEn: 'Model', labelRu: 'Модель', value: 'DB-180' }, { label: 'Plotis', labelEn: 'Width', labelRu: 'Ширина', value: '600 mm' }, { label: 'Tūris', labelEn: 'Volume', labelRu: 'Объем', value: '180 ltr' }, { label: 'Svoris', labelEn: 'Weight', labelRu: 'Вес', value: '110 kg' }, { label: 'Ekskavatoriaus svoris', labelEn: 'Excavator weight', labelRu: 'Вес экскаватора', value: '3–4 t' }] },
          { model: 'DB-300', specs: [{ label: 'Modelis', labelEn: 'Model', labelRu: 'Модель', value: 'DB-300' }, { label: 'Plotis', labelEn: 'Width', labelRu: 'Ширина', value: '600 mm' }, { label: 'Tūris', labelEn: 'Volume', labelRu: 'Объем', value: '300 ltr' }, { label: 'Svoris', labelEn: 'Weight', labelRu: 'Вес', value: '170 kg' }, { label: 'Ekskavatoriaus svoris', labelEn: 'Excavator weight', labelRu: 'Вес экскаватора', value: '5–7 t' }] },
          { model: 'DB-400', specs: [{ label: 'Modelis', labelEn: 'Model', labelRu: 'Модель', value: 'DB-400' }, { label: 'Plotis', labelEn: 'Width', labelRu: 'Ширина', value: '800 mm' }, { label: 'Tūris', labelEn: 'Volume', labelRu: 'Объем', value: '400 ltr' }, { label: 'Svoris', labelEn: 'Weight', labelRu: 'Вес', value: '240 kg' }, { label: 'Ekskavatoriaus svoris', labelEn: 'Excavator weight', labelRu: 'Вес экскаватора', value: '7–8 t' }] },
          { model: 'DB-650', specs: [{ label: 'Modelis', labelEn: 'Model', labelRu: 'Модель', value: 'DB-650' }, { label: 'Plotis', labelEn: 'Width', labelRu: 'Ширина', value: '900 mm' }, { label: 'Tūris', labelEn: 'Volume', labelRu: 'Объем', value: '650 ltr' }, { label: 'Svoris', labelEn: 'Weight', labelRu: 'Вес', value: '500 kg' }, { label: 'Ekskavatoriaus svoris', labelEn: 'Excavator weight', labelRu: 'Вес экскаватора', value: '13–16 t' }] },
          { model: 'DB-850', specs: [{ label: 'Modelis', labelEn: 'Model', labelRu: 'Модель', value: 'DB-850' }, { label: 'Plotis', labelEn: 'Width', labelRu: 'Ширина', value: '950 mm' }, { label: 'Tūris', labelEn: 'Volume', labelRu: 'Объем', value: '850 ltr' }, { label: 'Svoris', labelEn: 'Weight', labelRu: 'Вес', value: '550 kg' }, { label: 'Ekskavatoriaus svoris', labelEn: 'Excavator weight', labelRu: 'Вес экскаватора', value: '16–18 t' }] },
          { model: 'DB-1000', specs: [{ label: 'Modelis', labelEn: 'Model', labelRu: 'Модель', value: 'DB-1000' }, { label: 'Plotis', labelEn: 'Width', labelRu: 'Ширина', value: '1000 mm' }, { label: 'Tūris', labelEn: 'Volume', labelRu: 'Объем', value: '1000 ltr' }, { label: 'Svoris', labelEn: 'Weight', labelRu: 'Вес', value: '810 kg' }, { label: 'Ekskavatoriaus svoris', labelEn: 'Excavator weight', labelRu: 'Вес экскаватора', value: '18–20 t' }] },
          { model: 'DB-1500', specs: [{ label: 'Modelis', labelEn: 'Model', labelRu: 'Модель', value: 'DB-1500' }, { label: 'Plotis', labelEn: 'Width', labelRu: 'Ширина', value: '1200 mm' }, { label: 'Tūris', labelEn: 'Volume', labelRu: 'Объем', value: '1500 ltr' }, { label: 'Svoris', labelEn: 'Weight', labelRu: 'Вес', value: '1430 kg' }, { label: 'Ekskavatoriaus svoris', labelEn: 'Excavator weight', labelRu: 'Вес экскаватора', value: '22–24 t' }] }
        ],
        specsTable: {
          headers: {
            lt: ['Modelis', 'Plotis', 'Tūris', 'Svoris', 'Ekskavatoriaus svoris'],
            en: ['Model', 'Width', 'Volume', 'Weight', 'Excavator weight'],
            ru: ['Модель', 'Ширина', 'Объем', 'Вес', 'Вес экскаватора']
          },
          rows: [
            ['DB-80', '500 mm', '80 ltr', '60 kg', '2 t'],
            ['DB-180', '600 mm', '180 ltr', '110 kg', '3–4 t'],
            ['DB-300', '600 mm', '300 ltr', '170 kg', '5–7 t'],
            ['DB-400', '800 mm', '400 ltr', '240 kg', '7–8 t'],
            ['DB-650', '900 mm', '650 ltr', '500 kg', '13–16 t'],
            ['DB-850', '950 mm', '850 ltr', '550 kg', '16–18 t'],
            ['DB-1000', '1000 mm', '1000 ltr', '810 kg', '18–20 t'],
            ['DB-1500', '1200 mm', '1500 ltr', '1430 kg', '22–24 t']
          ]
        },
        specs: [
          {
            label: 'Modeliai',
            labelEn: 'Models',
            labelRu: 'Модели',
            value: 'DB-80, DB-180, DB-300, DB-400, DB-650, DB-850, DB-1000, DB-1500'
          },
          {
            label: 'Plotis',
            labelEn: 'Width',
            labelRu: 'Ширина',
            value: '500-1200 mm'
          },
          {
            label: 'Tūris',
            labelEn: 'Volume',
            labelRu: 'Объем',
            value: '80-1500 ltr'
          },
          {
            label: 'Ekskavatoriaus svoris',
            labelEn: 'Excavator weight',
            labelRu: 'Вес экскаватора',
            value: '2-24 t'
          }
        ],
        features: [
          'Sustiprintas Hardox plienas',
          'Agresyvūs kasimo dantys',
          'Optimizuota geometrija',
          'Atsparumas dilimui'
        ],
        featuresEn: [
          'Reinforced Hardox steel',
          'Aggressive digging teeth',
          'Optimized geometry',
          'Wear resistance'
        ],
        featuresRu: [
          'Усиленная сталь Hardox',
          'Агрессивные копающие зубья',
          'Оптимизированная геометрия',
          'Износостойкость'
        ],
        applications: [
          'Grunto kasimas',
          'Pamatų kasimas',
          'Griovių kasimas',
          'Tranšėjų formavimas'
        ],
        applicationsEn: [
          'Soil excavation',
          'Foundation digging',
          'Ditch digging',
          'Trench forming'
        ],
        applicationsRu: [
          'Копание грунта',
          'Рытье фундаментов',
          'Рытье канав',
          'Формирование траншей'
        ],
        materials: ['S355', 'Hardox 450', 'Hardox 500']
      },
      {
        id: 'betono-maisykle',
        slug: 'betono-maisykle',
        nameLt: 'Betono maišyklė',
        nameEn: 'Concrete Mixing Bucket',
        nameRu: 'Бетономешалка',
        summary: 'Betono maišymo kaušas - geriausias sprendimas betono gamybai bet kuriuo metu ir vietoje.',
        summaryEn: 'Concrete mixing bucket - the best solution for concrete production anytime, anywhere.',
        summaryRu: 'Бетоносмесительный ковш - лучшее решение для производства бетона в любое время и в любом месте.',
        image: 'https://qaijzxrvdpdzjvdkxkbk.supabase.co/storage/v1/object/public/ekskavatoriupriedai/betonomaisykle1.jpg',
        images: [
          'https://qaijzxrvdpdzjvdkxkbk.supabase.co/storage/v1/object/public/ekskavatoriupriedai/betonomaisykle1.jpg',
          'https://qaijzxrvdpdzjvdkxkbk.supabase.co/storage/v1/object/public/ekskavatoriupriedai/betonomaisykle2.jpg',
          'https://qaijzxrvdpdzjvdkxkbk.supabase.co/storage/v1/object/public/ekskavatoriupriedai/betonomaisykle4.jpg',
          'https://qaijzxrvdpdzjvdkxkbk.supabase.co/storage/v1/object/public/ekskavatoriupriedai/betonomaisykle5.jpg',
          'https://qaijzxrvdpdzjvdkxkbk.supabase.co/storage/v1/object/public/ekskavatoriupriedai/betonomaisykle6.jpg'
        ],
        models: [
          {
            model: 'CM-300',
            specs: [
              { label: 'Modelis', labelEn: 'Model', labelRu: 'Модель', value: 'CM-300' },
              { label: 'Nominali talpa', labelEn: 'Nominal capacity', labelRu: 'Номинальная емкость', value: '300 ltr' },
              { label: 'Kaušo svoris', labelEn: 'Bucket weight', labelRu: 'Вес ковша', value: '350 kg' },
              { label: 'Bendras svoris', labelEn: 'Total weight', labelRu: 'Общий вес', value: '1142 kg' },
              { label: 'Alyvos srautas', labelEn: 'Oil flow', labelRu: 'Поток масла', value: '25 l/min' },
              { label: 'Kaušo plotis', labelEn: 'Bucket width', labelRu: 'Ширина ковша', value: '1620 mm' }
            ]
          },
          {
            model: 'CM-500',
            specs: [
              { label: 'Modelis', labelEn: 'Model', labelRu: 'Модель', value: 'CM-500' },
              { label: 'Nominali talpa', labelEn: 'Nominal capacity', labelRu: 'Номинальная емкость', value: '500 ltr' },
              { label: 'Kaušo svoris', labelEn: 'Bucket weight', labelRu: 'Вес ковша', value: '470 kg' },
              { label: 'Bendras svoris', labelEn: 'Total weight', labelRu: 'Общий вес', value: '1785 kg' },
              { label: 'Alyvos srautas', labelEn: 'Oil flow', labelRu: 'Поток масла', value: '30 l/min' },
              { label: 'Kaušo plotis', labelEn: 'Bucket width', labelRu: 'Ширина ковша', value: '1620 mm' }
            ]
          },
          {
            model: 'CM-800',
            specs: [
              { label: 'Modelis', labelEn: 'Model', labelRu: 'Модель', value: 'CM-800' },
              { label: 'Nominali talpa', labelEn: 'Nominal capacity', labelRu: 'Номинальная емкость', value: '800 ltr' },
              { label: 'Kaušo svoris', labelEn: 'Bucket weight', labelRu: 'Вес ковша', value: '580 kg' },
              { label: 'Bendras svoris', labelEn: 'Total weight', labelRu: 'Общий вес', value: '2650 kg' },
              { label: 'Alyvos srautas', labelEn: 'Oil flow', labelRu: 'Поток масла', value: '50 l/min' },
              { label: 'Kaušo plotis', labelEn: 'Bucket width', labelRu: 'Ширина ковша', value: '1720 mm' }
            ]
          }
        ],
        specsTable: {
          headers: {
            lt: ['Modelis', 'Nominali talpa', 'Kaušo svoris', 'Bendras svoris', 'Alyvos srautas', 'Kaušo plotis'],
            en: ['Model', 'Nominal capacity', 'Bucket weight', 'Total weight', 'Oil flow', 'Bucket width'],
            ru: ['Модель', 'Номинальная емкость', 'Вес ковша', 'Общий вес', 'Поток масла', 'Ширина ковша']
          },
          rows: [
            ['CM-300', '300 ltr', '390 kg', '1142 kg', '25 l/min', '1620 mm'],
            ['CM-500', '500 ltr', '470 kg', '1785 kg', '30 l/min', '1620 mm'],
            ['CM-800', '800 ltr', '580 kg', '2660 kg', '50 l/min', '1720 mm']
          ]
        },
        specs: [
          {
            label: 'Modelis',
            labelEn: 'Model',
            labelRu: 'Модель',
            value: 'CM-300, CM-500, CM-800'
          },
          {
            label: 'Nominali talpa',
            labelEn: 'Nominal capacity',
            labelRu: 'Номинальная емкость',
            value: '300-800 ltr'
          },
          {
            label: 'Kaušo svoris',
            labelEn: 'Bucket weight',
            labelRu: 'Вес ковша',
            value: '390-580 kg'
          },
          {
            label: 'Bendras svoris',
            labelEn: 'Total weight',
            labelRu: 'Общий вес',
            value: '1142-2660 kg'
          },
          {
            label: 'Alyvos srautas',
            labelEn: 'Oil flow',
            labelRu: 'Поток масла',
            value: '25-50 l/min'
          },
          {
            label: 'Kaušo plotis',
            labelEn: 'Bucket width',
            labelRu: 'Ширина ковша',
            value: '1620-1720 mm'
          }
        ],
        features: [
          'Hidraulinis maišymo mechanizmas',
          'Greitas ir vienodas maišymas',
          'Lengva eksploatacija',
          'Tvirta konstrukcija'
        ],
        featuresEn: [
          'Hydraulic mixing mechanism',
          'Fast and uniform mixing',
          'Easy operation',
          'Robust construction'
        ],
        featuresRu: [
          'Гидравлический механизм смешивания',
          'Быстрое и равномерное смешивание',
          'Простая эксплуатация',
          'Прочная конструкция'
        ],
        applications: [
          'Betono gamyba statybvietėje',
          'Mažų betono kiekių ruošimas',
          'Remonto darbai',
          'Betonavimo darbai'
        ],
        applicationsEn: [
          'On-site concrete production',
          'Small batch concrete preparation',
          'Repair works',
          'Concreting works'
        ],
        applicationsRu: [
          'Производство бетона на месте',
          'Приготовление малых партий бетона',
          'Ремонтные работы',
          'Бетонирование'
        ],
        materials: ['S355', 'Hardox 450', 'Hardox 500']
      },
      {
        id: 'skandinavisko-tipo-kausas',
        slug: 'skandinavisko-tipo-kausas',
        nameLt: 'Skandinaviško tipo kaušai',
        nameEn: 'Scandinavian Type Buckets',
        nameRu: 'Ковши скандинавского типа',
        summary: 'Specialūs skandinaviško tipo kaušai optimizuotam darbui šiaurės šalių sąlygomis.',
        summaryEn: 'Special Scandinavian type buckets optimized for Nordic conditions.',
        summaryRu: 'Специальные ковши скандинавского типа, оптимизированные для северных условий.',
        image: 'https://qaijzxrvdpdzjvdkxkbk.supabase.co/storage/v1/object/public/ekskavatoriupriedai/skandinaviskotipokausai1.jpg',
        images: [
          'https://qaijzxrvdpdzjvdkxkbk.supabase.co/storage/v1/object/public/ekskavatoriupriedai/skandinaviskotipokausai1.jpg',
          'https://qaijzxrvdpdzjvdkxkbk.supabase.co/storage/v1/object/public/ekskavatoriupriedai/skandinaviskotipokausai2.jpg',
          'https://qaijzxrvdpdzjvdkxkbk.supabase.co/storage/v1/object/public/ekskavatoriupriedai/skandinaviskotipokausai3.jpg',
          'https://qaijzxrvdpdzjvdkxkbk.supabase.co/storage/v1/object/public/ekskavatoriupriedai/skandinaviskotipokausai4.jpg',
          'https://qaijzxrvdpdzjvdkxkbk.supabase.co/storage/v1/object/public/ekskavatoriupriedai/skandinaviskotipokausai5.jpg',
          'https://qaijzxrvdpdzjvdkxkbk.supabase.co/storage/v1/object/public/ekskavatoriupriedai/skandinaviskotipokausai6.jpg',
          'https://qaijzxrvdpdzjvdkxkbk.supabase.co/storage/v1/object/public/ekskavatoriupriedai/skandinaviskotipokausai7.jpg',
          'https://qaijzxrvdpdzjvdkxkbk.supabase.co/storage/v1/object/public/ekskavatoriupriedai/skandinaviskotipokausai8.jpg',
          'https://qaijzxrvdpdzjvdkxkbk.supabase.co/storage/v1/object/public/ekskavatoriupriedai/skandinaviskotipokausai9.jpg'
        ],
        models: [
          { model: 'B-120', specs: [{ label: 'Modelis', labelEn: 'Model', labelRu: 'Модель', value: 'B-120' }, { label: 'Plotis', labelEn: 'Width', labelRu: 'Ширина', value: '1200 mm' }, { label: 'Aukštis', labelEn: 'Height', labelRu: 'Высота', value: '465 mm' }, { label: 'Tūris', labelEn: 'Volume', labelRu: 'Объем', value: '180 ltr' }, { label: 'Svoris', labelEn: 'Weight', labelRu: 'Вес', value: '170 kg' }, { label: 'Ekskavatoriaus svoris', labelEn: 'Excavator weight', labelRu: 'Вес экскаватора', value: '4–5 t' }] },
          { model: 'B-130', specs: [{ label: 'Modelis', labelEn: 'Model', labelRu: 'Модель', value: 'B-130' }, { label: 'Plotis', labelEn: 'Width', labelRu: 'Ширина', value: '1300 mm' }, { label: 'Aukštis', labelEn: 'Height', labelRu: 'Высота', value: '605 mm' }, { label: 'Tūris', labelEn: 'Volume', labelRu: 'Объем', value: '350 ltr' }, { label: 'Svoris', labelEn: 'Weight', labelRu: 'Вес', value: '280 kg' }, { label: 'Ekskavatoriaus svoris', labelEn: 'Excavator weight', labelRu: 'Вес экскаватора', value: '6–8 t' }] },
          { model: 'B-150', specs: [{ label: 'Modelis', labelEn: 'Model', labelRu: 'Модель', value: 'B-150' }, { label: 'Plotis', labelEn: 'Width', labelRu: 'Ширина', value: '1500 mm' }, { label: 'Aukštis', labelEn: 'Height', labelRu: 'Высота', value: '945 mm' }, { label: 'Tūris', labelEn: 'Volume', labelRu: 'Объем', value: '650 ltr' }, { label: 'Svoris', labelEn: 'Weight', labelRu: 'Вес', value: '540 kg' }, { label: 'Ekskavatoriaus svoris', labelEn: 'Excavator weight', labelRu: 'Вес экскаватора', value: '10–16 t' }] },
          { model: 'B-160', specs: [{ label: 'Modelis', labelEn: 'Model', labelRu: 'Модель', value: 'B-160' }, { label: 'Plotis', labelEn: 'Width', labelRu: 'Ширина', value: '1600 mm' }, { label: 'Aukštis', labelEn: 'Height', labelRu: 'Высота', value: '986 mm' }, { label: 'Tūris', labelEn: 'Volume', labelRu: 'Объем', value: '750 ltr' }, { label: 'Svoris', labelEn: 'Weight', labelRu: 'Вес', value: '590 kg' }, { label: 'Ekskavatoriaus svoris', labelEn: 'Excavator weight', labelRu: 'Вес экскаватора', value: '10–16 t' }] },
          { model: 'B-170', specs: [{ label: 'Modelis', labelEn: 'Model', labelRu: 'Модель', value: 'B-170' }, { label: 'Plotis', labelEn: 'Width', labelRu: 'Ширина', value: '1700 mm' }, { label: 'Aukštis', labelEn: 'Height', labelRu: 'Высота', value: '976 mm' }, { label: 'Tūris', labelEn: 'Volume', labelRu: 'Объем', value: '800 ltr' }, { label: 'Svoris', labelEn: 'Weight', labelRu: 'Вес', value: '630 kg' }, { label: 'Ekskavatoriaus svoris', labelEn: 'Excavator weight', labelRu: 'Вес экскаватора', value: '14–20 t' }] },
          { model: 'B-180', specs: [{ label: 'Modelis', labelEn: 'Model', labelRu: 'Модель', value: 'B-180' }, { label: 'Plotis', labelEn: 'Width', labelRu: 'Ширина', value: '1800 mm' }, { label: 'Aukštis', labelEn: 'Height', labelRu: 'Высота', value: '1057 mm' }, { label: 'Tūris', labelEn: 'Volume', labelRu: 'Объем', value: '1100 ltr' }, { label: 'Svoris', labelEn: 'Weight', labelRu: 'Вес', value: '795 kg' }, { label: 'Ekskavatoriaus svoris', labelEn: 'Excavator weight', labelRu: 'Вес экскаватора', value: '20–23 t' }] },
          { model: 'B-190', specs: [{ label: 'Modelis', labelEn: 'Model', labelRu: 'Модель', value: 'B-190' }, { label: 'Plotis', labelEn: 'Width', labelRu: 'Ширина', value: '2000 mm' }, { label: 'Aukštis', labelEn: 'Height', labelRu: 'Высота', value: '1085 mm' }, { label: 'Tūris', labelEn: 'Volume', labelRu: 'Объем', value: '1300 ltr' }, { label: 'Svoris', labelEn: 'Weight', labelRu: 'Вес', value: '1050 kg' }, { label: 'Ekskavatoriaus svoris', labelEn: 'Excavator weight', labelRu: 'Вес экскаватора', value: '23–27 t' }] },
          { model: 'B-200', specs: [{ label: 'Modelis', labelEn: 'Model', labelRu: 'Модель', value: 'B-200' }, { label: 'Plotis', labelEn: 'Width', labelRu: 'Ширина', value: '2000 mm' }, { label: 'Aukštis', labelEn: 'Height', labelRu: 'Высота', value: '1220 mm' }, { label: 'Tūris', labelEn: 'Volume', labelRu: 'Объем', value: '1450 ltr' }, { label: 'Svoris', labelEn: 'Weight', labelRu: 'Вес', value: '1100 kg' }, { label: 'Ekskavatoriaus svoris', labelEn: 'Excavator weight', labelRu: 'Вес экскаватора', value: '27–32 t' }] }
        ],
        specsTable: {
          headers: {
            lt: ['Modelis', 'Plotis', 'Aukštis', 'Tūris', 'Svoris', 'Ekskavatoriaus svoris'],
            en: ['Model', 'Width', 'Height', 'Volume', 'Weight', 'Excavator weight'],
            ru: ['Модель', 'Ширина', 'Высота', 'Объем', 'Вес', 'Вес экскаватора']
          },
          rows: [
            ['B-120', '1200 mm', '465 mm', '180 ltr', '170 kg', '4–5 t'],
            ['B-130', '1300 mm', '605 mm', '350 ltr', '280 kg', '6–8 t'],
            ['B-150', '1500 mm', '945 mm', '650 ltr', '540 kg', '10–16 t'],
            ['B-160', '1600 mm', '986 mm', '750 ltr', '590 kg', '10–16 t'],
            ['B-170', '1700 mm', '976 mm', '800 ltr', '630 kg', '14–20 t'],
            ['B-180', '1800 mm', '1057 mm', '1100 ltr', '795 kg', '20–23 t'],
            ['B-190', '2000 mm', '1085 mm', '1300 ltr', '1050 kg', '23–27 t'],
            ['B-200', '2000 mm', '1220 mm', '1450 ltr', '1100 kg', '27–32 t']
          ]
        },
        specs: [
          {
            label: 'Modeliai',
            labelEn: 'Models',
            labelRu: 'Модели',
            value: 'B-120, B-130, B-150, B-160, B-170, B-180, B-190, B-200'
          },
          {
            label: 'Plotis',
            labelEn: 'Width',
            labelRu: 'Ширина',
            value: '1200-2000 mm'
          },
          {
            label: 'Tūris',
            labelEn: 'Volume',
            labelRu: 'Объем',
            value: '180-1450 ltr'
          },
          {
            label: 'Ekskavatoriaus svoris',
            labelEn: 'Excavator weight',
            labelRu: 'Вес экскаватора',
            value: '4-32 t'
          }
        ],
        features: [
          'Skandinaviško tipo tvirtinimas',
          'Aukštos kokybės Hardox plienas',
          'Optimizuotas profilis',
          'Atsparumas žemoms temperatūroms'
        ],
        featuresEn: [
          'Scandinavian type mounting',
          'High-quality Hardox steel',
          'Optimized profile',
          'Low temperature resistance'
        ],
        featuresRu: [
          'Крепление скандинавского типа',
          'Высококачественная сталь Hardox',
          'Оптимизированный профиль',
          'Устойчивость к низким температурам'
        ],
        applications: [
          'Universalūs žemės darbai',
          'Krovos darbai',
          'Grunto judėjimas',
          'Statybos darbai'
        ],
        applicationsEn: [
          'Universal earthworks',
          'Loading works',
          'Soil movement',
          'Construction works'
        ],
        applicationsRu: [
          'Универсальные земляные работы',
          'Погрузочные работы',
          'Перемещение грунта',
          'Строительные работы'
        ],
        materials: ['S355', 'Hardox 450', 'Hardox 500']
      },
      {
        id: 'kausas-4-in-1',
        slug: 'kausas-4-in-1',
        nameLt: 'Daugiafunkcinis 4 in 1 kaušas',
        nameEn: 'Multifunctional 4 in 1 Bucket',
        nameRu: 'Многофункциональный ковш 4 в 1',
        summary: 'Daugiafunkcis 4 viename kaušas - kasa, griebia, stumia ir lygina.',
        summaryEn: 'Multifunctional 4-in-1 bucket - digs, grabs, pushes and levels.',
        summaryRu: 'Многофункциональный ковш 4 в 1 - копает, захватывает, толкает и выравнивает.',
        image: 'https://qaijzxrvdpdzjvdkxkbk.supabase.co/storage/v1/object/public/durpynotechnikairpriedai/daugiafunkcinis4in1kausas1.jpg',
        images: [
          'https://qaijzxrvdpdzjvdkxkbk.supabase.co/storage/v1/object/public/durpynotechnikairpriedai/daugiafunkcinis4in1kausas1.jpg',
          'https://qaijzxrvdpdzjvdkxkbk.supabase.co/storage/v1/object/public/durpynotechnikairpriedai/daugiafunkcinis4in1kausas2.jpg',
          'https://qaijzxrvdpdzjvdkxkbk.supabase.co/storage/v1/object/public/durpynotechnikairpriedai/daugiafunkcinis4in1kausas3.jpg',
          'https://qaijzxrvdpdzjvdkxkbk.supabase.co/storage/v1/object/public/durpynotechnikairpriedai/daugiafunkcinis4in1kausas4.jpg',
          'https://qaijzxrvdpdzjvdkxkbk.supabase.co/storage/v1/object/public/durpynotechnikairpriedai/daugiafunkcinis4in1kausas5.jpg',
          'https://qaijzxrvdpdzjvdkxkbk.supabase.co/storage/v1/object/public/durpynotechnikairpriedai/daugiafunkcinis4in1kausas6.jpg'
        ],
        models: [
          {
            model: 'CBM-200',
            specs: [
              { label: 'Modelis', labelEn: 'Model', labelRu: 'Модель', value: 'CBM-200' },
              { label: 'Plotis', labelEn: 'Width', labelRu: 'Ширина', value: '2000 mm' },
              { label: 'Gylis', labelEn: 'Depth', labelRu: 'Глубина', value: '1130 mm' },
              { label: 'Aukštis', labelEn: 'Height', labelRu: 'Высота', value: '1090 mm' },
              { label: 'Tūris', labelEn: 'Volume', labelRu: 'Объем', value: '1200 ltr' },
              { label: 'Svoris', labelEn: 'Weight', labelRu: 'Вес', value: '680 kg' }
            ]
          },
          {
            model: 'CBM-230',
            specs: [
              { label: 'Modelis', labelEn: 'Model', labelRu: 'Модель', value: 'CBM-230' },
              { label: 'Plotis', labelEn: 'Width', labelRu: 'Ширина', value: '2300 mm' },
              { label: 'Gylis', labelEn: 'Depth', labelRu: 'Глубина', value: '1130 mm' },
              { label: 'Aukštis', labelEn: 'Height', labelRu: 'Высота', value: '1090 mm' },
              { label: 'Tūris', labelEn: 'Volume', labelRu: 'Объем', value: '1500 ltr' },
              { label: 'Svoris', labelEn: 'Weight', labelRu: 'Вес', value: '740 kg' }
            ]
          },
          {
            model: 'CBM-250',
            specs: [
              { label: 'Modelis', labelEn: 'Model', labelRu: 'Модель', value: 'CBM-250' },
              { label: 'Plotis', labelEn: 'Width', labelRu: 'Ширина', value: '2500 mm' },
              { label: 'Gylis', labelEn: 'Depth', labelRu: 'Глубина', value: '1500 mm' },
              { label: 'Aukštis', labelEn: 'Height', labelRu: 'Высота', value: '1200 mm' },
              { label: 'Tūris', labelEn: 'Volume', labelRu: 'Объем', value: '2200 ltr' },
              { label: 'Svoris', labelEn: 'Weight', labelRu: 'Вес', value: '830 kg' }
            ]
          },
          {
            model: 'CBM-280',
            specs: [
              { label: 'Modelis', labelEn: 'Model', labelRu: 'Модель', value: 'CBM-280' },
              { label: 'Plotis', labelEn: 'Width', labelRu: 'Ширина', value: '2800 mm' },
              { label: 'Gylis', labelEn: 'Depth', labelRu: 'Глубина', value: '1300 mm' },
              { label: 'Aukštis', labelEn: 'Height', labelRu: 'Высота', value: '1260 mm' },
              { label: 'Tūris', labelEn: 'Volume', labelRu: 'Объем', value: '3800 ltr' },
              { label: 'Svoris', labelEn: 'Weight', labelRu: 'Вес', value: '1100 kg' }
            ]
          }
        ],
        specs: [
          {
            label: 'Modelis',
            labelEn: 'Model',
            labelRu: 'Модель',
            value: 'CBM-200, CBM-230, CBM-250, CBM-280'
          },
          {
            label: 'Plotis',
            labelEn: 'Width',
            labelRu: 'Ширина',
            value: '2000-2800 mm'
          },
          {
            label: 'Gylis',
            labelEn: 'Depth',
            labelRu: 'Глубина',
            value: '1130-1300 mm'
          },
          {
            label: 'Aukštis',
            labelEn: 'Height',
            labelRu: 'Высота',
            value: '1090-1260 mm'
          },
          {
            label: 'Tūris',
            labelEn: 'Volume',
            labelRu: 'Объем',
            value: '1200-3800 ltr'
          },
          {
            label: 'Svoris',
            labelEn: 'Weight',
            labelRu: 'Вес',
            value: '680-1100 kg'
          }
        ],
        features: [
          'Keturios funkcijos viename įrankyje',
          'Hidraulinis griebimo mechanizmas',
          'Hardox ašmenys',
          'Universalus pritaikymas',
          'Greitas funkcijų keitimas'
        ],
        featuresEn: [
          'Four functions in one tool',
          'Hydraulic gripping mechanism',
          'Hardox blades',
          'Universal adaptation',
          'Quick function change'
        ],
        featuresRu: [
          'Четыре функции в одном инструменте',
          'Гидравлический механизм захвата',
          'Лезвия Hardox',
          'Универсальная адаптация',
          'Быстрое переключение функций'
        ],
        applications: [
          'Kasimo darbai',
          'Medžiagų griebimas',
          'Stūmimo darbai',
          'Paviršių lyginimas',
          'Krovos darbai'
        ],
        applicationsEn: [
          'Digging works',
          'Material grabbing',
          'Pushing works',
          'Surface leveling',
          'Loading works'
        ],
        applicationsRu: [
          'Копательные работы',
          'Захват материалов',
          'Толкающие работы',
          'Выравнивание поверхностей',
          'Погрузочные работы'
        ],
        materials: ['S355', 'Hardox 450', 'Hardox 500']
      },
      {
        id: 'greiferinis-kausas-sietinis',
        slug: 'greiferinis-kausas-sietinis',
        nameLt: 'Greiferinis kaušas - sietinis',
        nameEn: 'Screening Bucket',
        nameRu: 'Просеивающий ковш',
        summary: 'Greiferinis sietinis kaušas medžiagų rūšiavimui ir sijojimui tiesiai darbo vietoje.',
        summaryEn: 'Screening bucket for material sorting and sieving directly on site.',
        summaryRu: 'Просеивающий ковш для сортировки и просеивания материалов прямо на месте.',
        image: 'https://qaijzxrvdpdzjvdkxkbk.supabase.co/storage/v1/object/public/durpynotechnikairpriedai/greiferiniskausassietinis1.jpg',
        images: [
          'https://qaijzxrvdpdzjvdkxkbk.supabase.co/storage/v1/object/public/durpynotechnikairpriedai/greiferiniskausassietinis1.jpg',
          'https://qaijzxrvdpdzjvdkxkbk.supabase.co/storage/v1/object/public/durpynotechnikairpriedai/greiferiniskausassietinis2.jpg',
          'https://qaijzxrvdpdzjvdkxkbk.supabase.co/storage/v1/object/public/durpynotechnikairpriedai/greiferiniskausassietinis3.jpg',
          'https://qaijzxrvdpdzjvdkxkbk.supabase.co/storage/v1/object/public/durpynotechnikairpriedai/greiferiniskausassietinis4.jpg',
          'https://qaijzxrvdpdzjvdkxkbk.supabase.co/storage/v1/object/public/durpynotechnikairpriedai/greiferiniskausassietinis5.jpg',
          'https://qaijzxrvdpdzjvdkxkbk.supabase.co/storage/v1/object/public/durpynotechnikairpriedai/greiferiniskausassietinis6.jpg'
        ],
        models: [
          { model: 'CBS-180', specs: [{ label: 'Modelis', labelEn: 'Model', labelRu: 'Модель', value: 'CBS-180' }, { label: 'Talpa, l', labelEn: 'Volume, l', labelRu: 'Объем, л', value: '1500' }, { label: 'Gylis, mm', labelEn: 'Depth, mm', labelRu: 'Глубина, мм', value: '1100' }, { label: 'Plotis, mm', labelEn: 'Width, mm', labelRu: 'Ширина, мм', value: '1800' }, { label: 'Aukštis, mm', labelEn: 'Height, mm', labelRu: 'Высота, мм', value: '1200' }, { label: 'Aukštis iki plokštės viršaus, mm', labelEn: 'Height to plate top, mm', labelRu: 'Высота до верха пластины, мм', value: '2020' }] },
          { model: 'CBS-200', specs: [{ label: 'Modelis', labelEn: 'Model', labelRu: 'Модель', value: 'CBS-200' }, { label: 'Talpa, l', labelEn: 'Volume, l', labelRu: 'Объем, л', value: '1700' }, { label: 'Gylis, mm', labelEn: 'Depth, mm', labelRu: 'Глубина, мм', value: '1100' }, { label: 'Plotis, mm', labelEn: 'Width, mm', labelRu: 'Ширина, мм', value: '2000' }, { label: 'Aukštis, mm', labelEn: 'Height, mm', labelRu: 'Высота, мм', value: '1200' }, { label: 'Aukštis iki plokštės viršaus, mm', labelEn: 'Height to plate top, mm', labelRu: 'Высота до верха пластины, мм', value: '2020' }] },
          { model: 'CBS-180C', specs: [{ label: 'Modelis', labelEn: 'Model', labelRu: 'Модель', value: 'CBS-180C' }, { label: 'Talpa, l', labelEn: 'Volume, l', labelRu: 'Объем, л', value: '1200' }, { label: 'Gylis, mm', labelEn: 'Depth, mm', labelRu: 'Глубина, мм', value: '800' }, { label: 'Plotis, mm', labelEn: 'Width, mm', labelRu: 'Ширина, мм', value: '1800' }, { label: 'Aukštis, mm', labelEn: 'Height, mm', labelRu: 'Высота, мм', value: '1100' }, { label: 'Aukštis iki plokštės viršaus, mm', labelEn: 'Height to plate top, mm', labelRu: 'Высота до верха пластины, мм', value: '2600' }] }
        ],
        specs: [
          {
            label: 'Modeliai',
            labelEn: 'Models',
            labelRu: 'Модели',
            value: 'CBS-180, CBS-200, CBS-180C'
          },
          {
            label: 'Plotis',
            labelEn: 'Width',
            labelRu: 'Ширина',
            value: '1800-2000 mm'
          },
          {
            label: 'Talpa',
            labelEn: 'Volume',
            labelRu: 'Объем',
            value: '1200-1700 l'
          },
          {
            label: 'Gylis',
            labelEn: 'Depth',
            labelRu: 'Глубина',
            value: '800-1100 mm'
          }
        ],
        features: [
          'Keičiamos sietelės',
          'Efektyvus sijojimas',
          'Tvirta konstrukcija',
          'Lengva priežiūra'
        ],
        featuresEn: [
          'Replaceable screens',
          'Efficient screening',
          'Robust construction',
          'Easy maintenance'
        ],
        featuresRu: [
          'Сменные сетки',
          'Эффективное просеивание',
          'Прочная конструкция',
          'Простое обслуживание'
        ],
        applications: [
          'Žvyro sijojimas',
          'Grunto rūšiavimas',
          'Kompostų sijojimas',
          'Atliekų rūšiavimas',
          'Akmenų atskyrimas'
        ],
        applicationsEn: [
          'Gravel screening',
          'Soil sorting',
          'Compost screening',
          'Waste sorting',
          'Stone separation'
        ],
        applicationsRu: [
          'Просеивание гравия',
          'Сортировка грунта',
          'Просеивание компоста',
          'Сортировка отходов',
          'Отделение камней'
        ],
        materials: ['S355', 'Hardox 450', 'Hardox 500']
      },
      {
        id: 'greiferinis-kausas-uzdaras',
        slug: 'greiferinis-kausas-uzdaras',
        nameLt: 'Greiferinis kaušas - uždaras',
        nameEn: 'Clamshell Bucket - Closed',
        nameRu: 'Грейферный ковш - закрытый',
        summary: 'Uždaras greiferinis kaušas efektyviam biriųjų medžiagų krovimui ir transportavimui.',
        summaryEn: 'Closed clamshell bucket for efficient loading and transport of loose materials.',
        summaryRu: 'Закрытый грейферный ковш для эффективной погрузки и транспортировки сыпучих материалов.',
        image: 'https://qaijzxrvdpdzjvdkxkbk.supabase.co/storage/v1/object/public/ekskavatoriupriedai/greiferiniskausasuzdaras1.jpg',
        images: [
          'https://qaijzxrvdpdzjvdkxkbk.supabase.co/storage/v1/object/public/ekskavatoriupriedai/greiferiniskausasuzdaras1.jpg',
          'https://qaijzxrvdpdzjvdkxkbk.supabase.co/storage/v1/object/public/ekskavatoriupriedai/greiferiniskausasuzdaras2.jpg',
          'https://qaijzxrvdpdzjvdkxkbk.supabase.co/storage/v1/object/public/ekskavatoriupriedai/greiferiniskausasuzdaras3.jpg',
          'https://qaijzxrvdpdzjvdkxkbk.supabase.co/storage/v1/object/public/ekskavatoriupriedai/greiferiniskausasuzdaras4.jpg',
          'https://qaijzxrvdpdzjvdkxkbk.supabase.co/storage/v1/object/public/ekskavatoriupriedai/greiferiniskausasuzdaras5.jpg'
        ],
        models: [
          { model: 'CB-400', specs: [{ label: 'Modelis', labelEn: 'Model', labelRu: 'Модель', value: 'CB-400' }, { label: 'Tūris', labelEn: 'Volume', labelRu: 'Объем', value: '400 ltr' }, { label: 'Plotis', labelEn: 'Width', labelRu: 'Ширина', value: '800 mm' }, { label: 'Svoris', labelEn: 'Weight', labelRu: 'Вес', value: '350 kg' }, { label: 'Ekskavatoriaus svoris', labelEn: 'Excavator weight', labelRu: 'Вес экскаватора', value: '5–8 t' }] },
          { model: 'CB-600', specs: [{ label: 'Modelis', labelEn: 'Model', labelRu: 'Модель', value: 'CB-600' }, { label: 'Tūris', labelEn: 'Volume', labelRu: 'Объем', value: '600 ltr' }, { label: 'Plotis', labelEn: 'Width', labelRu: 'Ширина', value: '1000 mm' }, { label: 'Svoris', labelEn: 'Weight', labelRu: 'Вес', value: '450 kg' }, { label: 'Ekskavatoriaus svoris', labelEn: 'Excavator weight', labelRu: 'Вес экскаватора', value: '8–12 t' }] },
          { model: 'CB-800', specs: [{ label: 'Modelis', labelEn: 'Model', labelRu: 'Модель', value: 'CB-800' }, { label: 'Tūris', labelEn: 'Volume', labelRu: 'Объем', value: '800 ltr' }, { label: 'Plotis', labelEn: 'Width', labelRu: 'Ширина', value: '1200 mm' }, { label: 'Svoris', labelEn: 'Weight', labelRu: 'Вес', value: '580 kg' }, { label: 'Ekskavatoriaus svoris', labelEn: 'Excavator weight', labelRu: 'Вес экскаватора', value: '12–18 t' }] }
        ],
        specs: [
          {
            label: 'Modeliai',
            labelEn: 'Models',
            labelRu: 'Модели',
            value: 'CB-400, CB-600, CB-800'
          },
          {
            label: 'Tūris',
            labelEn: 'Volume',
            labelRu: 'Объем',
            value: '400-800 ltr'
          },
          {
            label: 'Plotis',
            labelEn: 'Width',
            labelRu: 'Ширина',
            value: '800-1200 mm'
          },
          {
            label: 'Ekskavatoriaus svoris',
            labelEn: 'Excavator weight',
            labelRu: 'Вес экскаватора',
            value: '5-18 t'
          }
        ],
        features: [
          'Uždara konstrukcija',
          'Hidraulinis valdymas',
          'Tikslus griebimas',
          'Patvarūs dantys',
          'Universalus pritaikymas'
        ],
        featuresEn: [
          'Closed construction',
          'Hydraulic control',
          'Precise gripping',
          'Durable teeth',
          'Universal application'
        ],
        featuresRu: [
          'Закрытая конструкция',
          'Гидравлическое управление',
          'Точный захват',
          'Прочные зубья',
          'Универсальное применение'
        ],
        applications: [
          'Grunto kasimas',
          'Žvyro krovimas',
          'Smėlio transportavimas',
          'Akmenų krovimas',
          'Statybinės medžiagos'
        ],
        applicationsEn: [
          'Soil excavation',
          'Gravel loading',
          'Sand transport',
          'Stone loading',
          'Building materials'
        ],
        applicationsRu: [
          'Выкапывание грунта',
          'Погрузка гравия',
          'Транспортировка песка',
          'Погрузка камней',
          'Строительные материалы'
        ],
        materials: ['S355', 'Hardox 450', 'Hardox 500']
      },
      {
        id: 'hardox-griebtuvas',
        slug: 'hardox-griebtuvas',
        nameLt: 'Universalus Hardox griebtuvas',
        nameEn: 'Universal Hardox Grapple',
        nameRu: 'Универсальный захват Hardox',
        summary: 'Ypač stiprus universalus Hardox griebtuvas sunkioms medžiagoms ir intensyviam darbui.',
        summaryEn: 'Extra strong universal Hardox grapple for heavy materials and intensive work.',
        summaryRu: 'Особо прочный универсальный захват Hardox для тяжелых материалов и интенсивной работы.',
        image: 'https://qaijzxrvdpdzjvdkxkbk.supabase.co/storage/v1/object/public/durpynotechnikairpriedai/universalushardoxgriebtuvasekskavatoriams1.jpg',
        images: [
          'https://qaijzxrvdpdzjvdkxkbk.supabase.co/storage/v1/object/public/durpynotechnikairpriedai/universalushardoxgriebtuvasekskavatoriams1.jpg',
          'https://qaijzxrvdpdzjvdkxkbk.supabase.co/storage/v1/object/public/durpynotechnikairpriedai/universalushardoxgriebtuvasekskavatoriams2.jpg',
          'https://qaijzxrvdpdzjvdkxkbk.supabase.co/storage/v1/object/public/durpynotechnikairpriedai/universalushardoxgriebtuvasekskavatoriams3.jpg',
          'https://qaijzxrvdpdzjvdkxkbk.supabase.co/storage/v1/object/public/durpynotechnikairpriedai/universalushardoxgriebtuvasekskavatoriams4.jpg',
          'https://qaijzxrvdpdzjvdkxkbk.supabase.co/storage/v1/object/public/durpynotechnikairpriedai/universalushardoxgriebtuvasekskavatoriams5.jpg'
        ],
        models: [
          { model: 'G 22-660/5', specs: [{ label: 'Modelis', labelEn: 'Model', labelRu: 'Модель', value: 'G 22-660/5' }, { label: 'Bar', labelEn: 'Bar', labelRu: 'Bar', value: '250' }, { label: 'Atviro kaušo plotis', labelEn: 'Open bucket width', labelRu: 'Ширина открытого ковша', value: '1020 mm' }, { label: 'Aukštis', labelEn: 'Height', labelRu: 'Высота', value: '870 mm' }, { label: 'Plotis', labelEn: 'Width', labelRu: 'Ширина', value: '620 mm' }, { label: 'Svoris', labelEn: 'Weight', labelRu: 'Вес', value: '420 kg' }, { label: 'Ekskavatoriaus svoris', labelEn: 'Excavator weight', labelRu: 'Вес экскаватора', value: '6–10 t' }] },
          { model: 'G 28-660/5', specs: [{ label: 'Modelis', labelEn: 'Model', labelRu: 'Модель', value: 'G 28-660/5' }, { label: 'Bar', labelEn: 'Bar', labelRu: 'Bar', value: '250' }, { label: 'Atviro kaušo plotis', labelEn: 'Open bucket width', labelRu: 'Ширина открытого ковша', value: '1020 mm' }, { label: 'Aukštis', labelEn: 'Height', labelRu: 'Высота', value: '870 mm' }, { label: 'Plotis', labelEn: 'Width', labelRu: 'Ширина', value: '620 mm' }, { label: 'Svoris', labelEn: 'Weight', labelRu: 'Вес', value: '450 kg' }, { label: 'Ekskavatoriaus svoris', labelEn: 'Excavator weight', labelRu: 'Вес экскаватора', value: '7–12 t' }] },
          { model: 'G 28-630/5', specs: [{ label: 'Modelis', labelEn: 'Model', labelRu: 'Модель', value: 'G 28-630/5' }, { label: 'Bar', labelEn: 'Bar', labelRu: 'Bar', value: '300' }, { label: 'Atviro kaušo plotis', labelEn: 'Open bucket width', labelRu: 'Ширина открытого ковша', value: '1450 mm' }, { label: 'Aukštis', labelEn: 'Height', labelRu: 'Высота', value: '783 mm' }, { label: 'Plotis', labelEn: 'Width', labelRu: 'Ширина', value: '622 mm' }, { label: 'Svoris', labelEn: 'Weight', labelRu: 'Вес', value: '490 kg' }, { label: 'Ekskavatoriaus svoris', labelEn: 'Excavator weight', labelRu: 'Вес экскаватора', value: '12–18 t' }] },
          { model: 'G 28-750/7', specs: [{ label: 'Modelis', labelEn: 'Model', labelRu: 'Модель', value: 'G 28-750/7' }, { label: 'Bar', labelEn: 'Bar', labelRu: 'Bar', value: '300' }, { label: 'Atviro kaušo plotis', labelEn: 'Open bucket width', labelRu: 'Ширина открытого ковша', value: '1524 mm' }, { label: 'Aukštis', labelEn: 'Height', labelRu: 'Высота', value: '805 mm' }, { label: 'Plotis', labelEn: 'Width', labelRu: 'Ширина', value: '750 mm' }, { label: 'Svoris', labelEn: 'Weight', labelRu: 'Вес', value: '570 kg' }, { label: 'Ekskavatoriaus svoris', labelEn: 'Excavator weight', labelRu: 'Вес экскаватора', value: '16–24 t' }] },
          { model: 'G 28-1000/9', specs: [{ label: 'Modelis', labelEn: 'Model', labelRu: 'Модель', value: 'G 28-1000/9' }, { label: 'Bar', labelEn: 'Bar', labelRu: 'Bar', value: '300' }, { label: 'Atviro kaušo plotis', labelEn: 'Open bucket width', labelRu: 'Ширина открытого ковша', value: '1524 mm' }, { label: 'Aukštis', labelEn: 'Height', labelRu: 'Высота', value: '805 mm' }, { label: 'Plotis', labelEn: 'Width', labelRu: 'Ширина', value: '1024 mm' }, { label: 'Svoris', labelEn: 'Weight', labelRu: 'Вес', value: '650 kg' }, { label: 'Ekskavatoriaus svoris', labelEn: 'Excavator weight', labelRu: 'Вес экскаватора', value: '16–24 t' }] }
        ],
        specs: [
          {
            label: 'Modeliai',
            labelEn: 'Models',
            labelRu: 'Модели',
            value: 'G 22-660/5, G 28-660/5, G 28-630/5, G 28-750/7, G 28-1000/9'
          },
          {
            label: 'Plotis',
            labelEn: 'Width',
            labelRu: 'Ширина',
            value: '620-1024 mm'
          },
          {
            label: 'Atviro kaušo plotis',
            labelEn: 'Open bucket width',
            labelRu: 'Ширина открытого ковша',
            value: '1020-1524 mm'
          },
          {
            label: 'Ekskavatoriaus svoris',
            labelEn: 'Excavator weight',
            labelRu: 'Вес экскаватора',
            value: '6-24 t'
          }
        ],
        features: [
          'Hardox plieno konstrukcija',
          'Hidraulinis griebimo mechanizmas',
          'Didelė griebimo jėga',
          'Atsparumas dilimui',
          'Galimas rotatorius'
        ],
        featuresEn: [
          'Hardox steel construction',
          'Hydraulic gripping mechanism',
          'High gripping force',
          'Wear resistance',
          'Rotator available'
        ],
        featuresRu: [
          'Конструкция из стали Hardox',
          'Гидравлический механизм захвата',
          'Высокая сила захвата',
          'Износостойкость',
          'Доступен ротатор'
        ],
        applications: [
          'Laužo tvarkymas',
          'Rąstų krova',
          'Medžiagų rūšiavimas',
          'Šiukšlių tvarkymas',
          'Sunkių medžiagų krova'
        ],
        applicationsEn: [
          'Scrap handling',
          'Log loading',
          'Material sorting',
          'Waste management',
          'Heavy material loading'
        ],
        applicationsRu: [
          'Обработка лома',
          'Погрузка бревен',
          'Сортировка материалов',
          'Управление отходами',
          'Погрузка тяжелых материалов'
        ],
        materials: ['S355', 'Hardox 450', 'Hardox 500']
      },
      {
        id: 'kelmu-rovimo-sakes',
        slug: 'kelmu-rovimo-sakes',
        nameLt: 'Kelmų rovimo šakės',
        nameEn: 'Stump Removal Forks',
        nameRu: 'Вилы для удаления пней',
        summary: 'Stiprios šakės kelmų rovimui ir žemės valymo darbams. Pažangus dizainas maksimaliam efektyvumui.',
        summaryEn: 'Strong forks for stump removal and land clearing work. Advanced design for maximum efficiency.',
        summaryRu: 'Прочные вилы для удаления пней и расчистки земли. Передовой дизайн для максимальной эффективности.',
        image: 'https://qaijzxrvdpdzjvdkxkbk.supabase.co/storage/v1/object/public/durpynotechnikairpriedai/ekskavatoriausgreblys1.jpg',
        images: [
          'https://qaijzxrvdpdzjvdkxkbk.supabase.co/storage/v1/object/public/durpynotechnikairpriedai/ekskavatoriausgreblys1.jpg',
          'https://qaijzxrvdpdzjvdkxkbk.supabase.co/storage/v1/object/public/durpynotechnikairpriedai/ekskavatoriausgreblys2.jpg',
          'https://qaijzxrvdpdzjvdkxkbk.supabase.co/storage/v1/object/public/durpynotechnikairpriedai/ekskavatoriausgreblys3.jpg',
          'https://qaijzxrvdpdzjvdkxkbk.supabase.co/storage/v1/object/public/durpynotechnikairpriedai/ekskavatoriausgreblys4.jpg',
          'https://qaijzxrvdpdzjvdkxkbk.supabase.co/storage/v1/object/public/durpynotechnikairpriedai/ekskavatoriausgreblys5.jpg',
          'https://qaijzxrvdpdzjvdkxkbk.supabase.co/storage/v1/object/public/durpynotechnikairpriedai/ekskavatoriausgreblys6.jpg'
        ],
        models: [
          { model: 'STB-70', specs: [{ label: 'Modelis', labelEn: 'Model', labelRu: 'Модель', value: 'STB-70' }, { label: 'Plotis, mm', labelEn: 'Width, mm', labelRu: 'Ширина, мм', value: '710' }, { label: 'Gylis, mm', labelEn: 'Depth, mm', labelRu: 'Глубина, мм', value: '782' }, { label: 'Aukštis, mm', labelEn: 'Height, mm', labelRu: 'Высота, мм', value: '720' }, { label: 'Svoris, kg', labelEn: 'Weight, kg', labelRu: 'Вес, кг', value: '320' }, { label: 'Nagai / dantys, vnt.', labelEn: 'Claws / teeth, pcs', labelRu: 'Когти / зубья, шт.', value: '4' }, { label: 'Tinkama mašinos masė, t', labelEn: 'Suitable machine weight, t', labelRu: 'Подходящая масса машины, т', value: '6–12' }] },
          { model: 'STB-100', specs: [{ label: 'Modelis', labelEn: 'Model', labelRu: 'Модель', value: 'STB-100' }, { label: 'Plotis, mm', labelEn: 'Width, mm', labelRu: 'Ширина, мм', value: '1020' }, { label: 'Gylis, mm', labelEn: 'Depth, mm', labelRu: 'Глубина, мм', value: '870' }, { label: 'Aukštis, mm', labelEn: 'Height, mm', labelRu: 'Высота, мм', value: '620' }, { label: 'Svoris, kg', labelEn: 'Weight, kg', labelRu: 'Вес, кг', value: '650' }, { label: 'Nagai / dantys, vnt.', labelEn: 'Claws / teeth, pcs', labelRu: 'Когти / зубья, шт.', value: '5' }, { label: 'Tinkama mašinos masė, t', labelEn: 'Suitable machine weight, t', labelRu: 'Подходящая масса машины, т', value: '14–28' }] }
        ],
        specs: [
          {
            label: 'Modeliai',
            labelEn: 'Models',
            labelRu: 'Модели',
            value: 'STB-70, STB-100'
          },
          {
            label: 'Plotis',
            labelEn: 'Width',
            labelRu: 'Ширина',
            value: '710-1020 mm'
          },
          {
            label: 'Nagai / dantys',
            labelEn: 'Claws / teeth',
            labelRu: 'Когти / зубья',
            value: '4-5 vnt.'
          },
          {
            label: 'Tinkama mašinos masė',
            labelEn: 'Suitable machine weight',
            labelRu: 'Подходящая масса машины',
            value: '6-28 t'
          }
        ],
        features: [
          'Sustiprinta konstrukcija',
          'Gilaus įsiskverbimo galimybė',
          'Atsparumas dideliems apkrovoms',
          'Greitas montavimas'
        ],
        featuresEn: [
          'Reinforced construction',
          'Deep penetration capability',
          'High load resistance',
          'Quick mounting'
        ],
        featuresRu: [
          'Усиленная конструкция',
          'Возможность глубокого проникновения',
          'Устойчивость к высоким нагрузкам',
          'Быстрый монтаж'
        ],
        materials: ['S355', 'Hardox 450', 'Hardox 500']
      }
    ]
  },
  {
    id: 'wheel-loader-attachments',
    slug: 'ratiniams-krautuvams',
    titleLt: 'Ratinių krautuvų priedai',
    titleEn: 'Wheel Loader Attachments',
    titleRu: 'Навесное оборудование для фронтальных погрузчиков',
    description: 'Universalūs kaušai ir įrankiai teleskopiniams ir ratiniams krautuvams',
    products: [
      {
        id: 'auksto-vertimo-kausas',
        slug: 'auksto-vertimo-kausas',
        nameLt: 'Aukšto vertimo kaušas',
        nameEn: 'High Tip Bucket',
        nameRu: 'Ковш с высокой разгрузкой',
        summary: 'Specializuotas aukšto vertimo kaušas didesniam išpylimo aukščiui ir efektyvesniam darbui.',
        summaryEn: 'Specialized high tip bucket for greater discharge height and more efficient work.',
        summaryRu: 'Специализированный ковш с высокой разгрузкой для большей высоты выгрузки и более эффективной работы.',
        image: 'https://qaijzxrvdpdzjvdkxkbk.supabase.co/storage/v1/object/public/durpynotechnikairpriedai/aukstovertimokausas1.jpg',
        images: [
          'https://qaijzxrvdpdzjvdkxkbk.supabase.co/storage/v1/object/public/durpynotechnikairpriedai/aukstovertimokausas1.jpg',
          'https://qaijzxrvdpdzjvdkxkbk.supabase.co/storage/v1/object/public/durpynotechnikairpriedai/aukstovertimokausas2.jpg',
          'https://qaijzxrvdpdzjvdkxkbk.supabase.co/storage/v1/object/public/durpynotechnikairpriedai/aukstovertimokausas3.jpg',
          'https://qaijzxrvdpdzjvdkxkbk.supabase.co/storage/v1/object/public/durpynotechnikairpriedai/aukstovertimokausas4.jpg',
          'https://qaijzxrvdpdzjvdkxkbk.supabase.co/storage/v1/object/public/durpynotechnikairpriedai/aukstovertimokausas5.jpg',
          'https://qaijzxrvdpdzjvdkxkbk.supabase.co/storage/v1/object/public/durpynotechnikairpriedai/aukstovertimokausas6.jpg'
        ],
        models: [
          {
            model: 'HTB-4',
            specs: [
              { label: 'Modelis', labelEn: 'Model', labelRu: 'Модель', value: 'HTB-4' },
              { label: 'Plotis', labelEn: 'Width', labelRu: 'Ширина', value: '2500 mm' },
              { label: 'Aukštis', labelEn: 'Height', labelRu: 'Высота', value: '1350 mm' },
              { label: 'Gylis', labelEn: 'Depth', labelRu: 'Глубина', value: '1500 mm' },
              { label: 'Tūris', labelEn: 'Volume', labelRu: 'Объем', value: '4000 ltr' },
              { label: 'Svoris', labelEn: 'Weight', labelRu: 'Вес', value: '1300 kg' }
            ]
          },
          {
            model: 'HTB-5',
            specs: [
              { label: 'Modelis', labelEn: 'Model', labelRu: 'Модель', value: 'HTB-5' },
              { label: 'Plotis', labelEn: 'Width', labelRu: 'Ширина', value: '2500 mm' },
              { label: 'Aukštis', labelEn: 'Height', labelRu: 'Высота', value: '1650 mm' },
              { label: 'Gylis', labelEn: 'Depth', labelRu: 'Глубина', value: '1500 mm' },
              { label: 'Tūris', labelEn: 'Volume', labelRu: 'Объем', value: '5000 ltr' },
              { label: 'Svoris', labelEn: 'Weight', labelRu: 'Вес', value: '1520 kg' }
            ]
          },
          {
            model: 'HTB-6',
            specs: [
              { label: 'Modelis', labelEn: 'Model', labelRu: 'Модель', value: 'HTB-6' },
              { label: 'Plotis', labelEn: 'Width', labelRu: 'Ширина', value: '2800 mm' },
              { label: 'Aukštis', labelEn: 'Height', labelRu: 'Высота', value: '1650 mm' },
              { label: 'Gylis', labelEn: 'Depth', labelRu: 'Глубина', value: '1500 mm' },
              { label: 'Tūris', labelEn: 'Volume', labelRu: 'Объем', value: '6000 ltr' },
              { label: 'Svoris', labelEn: 'Weight', labelRu: 'Вес', value: '1800 kg' }
            ]
          },
          {
            model: 'HTB-7',
            specs: [
              { label: 'Modelis', labelEn: 'Model', labelRu: 'Модель', value: 'HTB-7' },
              { label: 'Plotis', labelEn: 'Width', labelRu: 'Ширина', value: '3000 mm' },
              { label: 'Aukštis', labelEn: 'Height', labelRu: 'Высота', value: '1780 mm' },
              { label: 'Gylis', labelEn: 'Depth', labelRu: 'Глубина', value: '1820 mm' },
              { label: 'Tūris', labelEn: 'Volume', labelRu: 'Объем', value: '7000 ltr' },
              { label: 'Svoris', labelEn: 'Weight', labelRu: 'Вес', value: '2100 kg' }
            ]
          },
          {
            model: 'HTB-8',
            specs: [
              { label: 'Modelis', labelEn: 'Model', labelRu: 'Модель', value: 'HTB-8' },
              { label: 'Plotis', labelEn: 'Width', labelRu: 'Ширина', value: '3000 mm' },
              { label: 'Aukštis', labelEn: 'Height', labelRu: 'Высота', value: '1960 mm' },
              { label: 'Gylis', labelEn: 'Depth', labelRu: 'Глубина', value: '1950 mm' },
              { label: 'Tūris', labelEn: 'Volume', labelRu: 'Объем', value: '8000 ltr' },
              { label: 'Svoris', labelEn: 'Weight', labelRu: 'Вес', value: '2400 kg' }
            ]
          }
        ],
        specs: [
          {
            label: 'Modelis',
            labelEn: 'Model',
            labelRu: 'Модель',
            value: 'HTB-4, HTB-5, HTB-6, HTB-7, HTB-8'
          },
          {
            label: 'Plotis',
            labelEn: 'Width',
            labelRu: 'Ширина',
            value: '2500-3000 mm'
          },
          {
            label: 'Aukštis',
            labelEn: 'Height',
            labelRu: 'Высота',
            value: '1350-1960 mm'
          },
          {
            label: 'Gylis',
            labelEn: 'Depth',
            labelRu: 'Глубина',
            value: '1500-1950 mm'
          },
          {
            label: 'Tūris',
            labelEn: 'Volume',
            labelRu: 'Объем',
            value: '4000-8000 ltr'
          },
          {
            label: 'Svoris',
            labelEn: 'Weight',
            labelRu: 'Вес',
            value: '1300-2400 kg'
          }
        ],
        features: [
          'Didesnis išpylimo aukštis',
          'Optimizuota geometrija krovai',
          'Sustiprintos tvirtinimo vietos',
          'Hardox dugno plokštė',
          'Efektyvus medžiagų judėjimas'
        ],
        featuresEn: [
          'Higher discharge height',
          'Optimized geometry for loading',
          'Reinforced mounting points',
          'Hardox bottom plate',
          'Efficient material flow'
        ],
        featuresRu: [
          'Большая высота разгрузки',
          'Оптимизированная геометрия для загрузки',
          'Усиленные точки крепления',
          'Днище из Hardox',
          'Эффективное движение материалов'
        ],
        applications: [
          'Krova į aukštus konteinerius',
          'Transporto priemonių krovimas',
          'Siloso pripildymas',
          'Aukšto tikslumo darbai'
        ],
        applicationsEn: [
          'Loading into high containers',
          'Vehicle loading',
          'Silo filling',
          'High precision work'
        ],
        applicationsRu: [
          'Загрузка в высокие контейнеры',
          'Загрузка транспортных средств',
          'Наполнение силосов',
          'Работы высокой точности'
        ],
        materials: ['S355', 'Hardox 450', 'Hardox 500']
      },
      {
        id: 'tempimo-gerve-wheel-loader',
        slug: 'tempimo-gerve-sunkiajai-technikai',
        nameLt: 'Tempimo gervė sunkiajai technikai',
        nameEn: 'Winch for Heavy Equipment',
        nameRu: 'Лебедка для тяжелой техники',
        summary: 'Galingas hidraulinis tempimo gervė sunkiajai technikai - iki 25 tonų traukos jėga.',
        summaryEn: 'Powerful hydraulic winch for heavy equipment - up to 25 tons pulling force.',
        summaryRu: 'Мощная гидравлическая лебедка для тяжелой техники - до 25 тонн тяговой силы.',
        image: 'https://qaijzxrvdpdzjvdkxkbk.supabase.co/storage/v1/object/public/ratiniukrautuvupriedai/tempimogervesunkiajaitechnikai1.jpg',
        images: [
          'https://qaijzxrvdpdzjvdkxkbk.supabase.co/storage/v1/object/public/ratiniukrautuvupriedai/tempimogervesunkiajaitechnikai1.jpg',
          'https://qaijzxrvdpdzjvdkxkbk.supabase.co/storage/v1/object/public/ratiniukrautuvupriedai/tempimogervesunkiajaitechnikai2.jpg',
          'https://qaijzxrvdpdzjvdkxkbk.supabase.co/storage/v1/object/public/ratiniukrautuvupriedai/tempimogervesunkiajaitechnikai3.jpg',
          'https://qaijzxrvdpdzjvdkxkbk.supabase.co/storage/v1/object/public/ratiniukrautuvupriedai/tempimogervesunkiajaitechnikai4.jpg'
        ],
        specs: [
          {
            label: 'Modelis',
            labelEn: 'Model',
            labelRu: 'Модель',
            value: 'Gervė – 25 T'
          },
          {
            label: 'Plotis',
            labelEn: 'Width',
            labelRu: 'Ширина',
            value: '2200 mm'
          },
          {
            label: 'Aukštis',
            labelEn: 'Height',
            labelRu: 'Высота',
            value: '1650 mm'
          },
          {
            label: 'Tempimo galia',
            labelEn: 'Pulling capacity',
            labelRu: 'Тяговая мощность',
            value: '25 tonos'
          },
          {
            label: 'Pavara',
            labelEn: 'Drive',
            labelRu: 'Привод',
            value: 'Hidraulinė'
          }
        ],
        specsTable: {
          headers: {
            lt: ['Modelis', 'Plotis', 'Aukštis', 'Tempimo galia', 'Pavara'],
            en: ['Model', 'Width', 'Height', 'Pulling capacity', 'Drive'],
            ru: ['Модель', 'Ширина', 'Высота', 'Тяговая мощность', 'Привод']
          },
          rows: [
            ['Gervė – 25 T', '2200 mm', '1650 mm', '25 tonos', 'Hidraulinė']
          ]
        },
        features: [
          'Hidraulinis variklis',
          'Didelė traukos jėga',
          'Automatinis stabdis',
          'Universalus tvirtinimas',
          'Valdymas iš kabinos',
          'Nuotolinio valdymo galimybė'
        ],
        featuresEn: [
          'Hydraulic motor',
          'High pulling force',
          'Automatic brake',
          'Universal mounting',
          'Cabin control',
          'Remote control option'
        ],
        featuresRu: [
          'Гидравлический мотор',
          'Высокая тяговая сила',
          'Автоматический тормоз',
          'Универсальное крепление',
          'Управление из кабины',
          'Возможность дистанционного управления'
        ],
        applications: [
          'Transporto priemonių traukimas',
          'Sunkmašinių traukimas',
          'Gelbėjimo darbai',
          'Medžių traukimas',
          'Statybos darbai'
        ],
        applicationsEn: [
          'Vehicle recovery',
          'Heavy equipment pulling',
          'Rescue operations',
          'Tree pulling',
          'Construction work'
        ],
        applicationsRu: [
          'Эвакуация транспортных средств',
          'Буксировка тяжелой техники',
          'Спасательные работы',
          'Вытаскивание деревьев',
          'Строительные работы'
        ],
        materials: ['S355', 'Hardox 450', 'Hardox 500']
      },
      {
        id: 'betono-maisykle-wheel-loader',
        slug: 'betono-maisykle-ratiniams',
        nameLt: 'Betono maišyklė',
        nameEn: 'Concrete Mixing Bucket',
        nameRu: 'Бетономешалка',
        summary: 'Betono maišymo kaušas ratiniams krautuvams - geriausias sprendimas betono gamybai bet kuriuo metu ir vietoje.',
        summaryEn: 'Concrete mixing bucket for wheel loaders - the best solution for concrete production anytime, anywhere.',
        summaryRu: 'Бетоносмесительный ковш для фронтальных погрузчиков - лучшее решение для производства бетона в любое время и в любом месте.',
        image: 'https://qaijzxrvdpdzjvdkxkbk.supabase.co/storage/v1/object/public/ekskavatoriupriedai/betonomaisykle1.jpg',
        images: [
          'https://qaijzxrvdpdzjvdkxkbk.supabase.co/storage/v1/object/public/ekskavatoriupriedai/betonomaisykle1.jpg',
          'https://qaijzxrvdpdzjvdkxkbk.supabase.co/storage/v1/object/public/ekskavatoriupriedai/betonomaisykle2.jpg',
          'https://qaijzxrvdpdzjvdkxkbk.supabase.co/storage/v1/object/public/ekskavatoriupriedai/betonomaisykle4.jpg',
          'https://qaijzxrvdpdzjvdkxkbk.supabase.co/storage/v1/object/public/ekskavatoriupriedai/betonomaisykle5.jpg',
          'https://qaijzxrvdpdzjvdkxkbk.supabase.co/storage/v1/object/public/ekskavatoriupriedai/betonomaisykle6.jpg'
        ],
        models: [
          {
            model: 'CM-300',
            specs: [
              { label: 'Modelis', labelEn: 'Model', labelRu: 'Модель', value: 'CM-300' },
              { label: 'Nominali talpa', labelEn: 'Nominal capacity', labelRu: 'Номинальная емкость', value: '300 ltr' },
              { label: 'Kaušo svoris', labelEn: 'Bucket weight', labelRu: 'Вес ковша', value: '390 kg' },
              { label: 'Bendras svoris', labelEn: 'Total weight', labelRu: 'Общий вес', value: '1142 kg' },
              { label: 'Alyvos srautas', labelEn: 'Oil flow', labelRu: 'Поток масла', value: '25 l/min' },
              { label: 'Kaušo plotis', labelEn: 'Bucket width', labelRu: 'Ширина ковша', value: '1620 mm' }
            ]
          },
          {
            model: 'CM-500',
            specs: [
              { label: 'Modelis', labelEn: 'Model', labelRu: 'Модель', value: 'CM-500' },
              { label: 'Nominali talpa', labelEn: 'Nominal capacity', labelRu: 'Номинальная емкость', value: '500 ltr' },
              { label: 'Kaušo svoris', labelEn: 'Bucket weight', labelRu: 'Вес ковша', value: '470 kg' },
              { label: 'Bendras svoris', labelEn: 'Total weight', labelRu: 'Общий вес', value: '1785 kg' },
              { label: 'Alyvos srautas', labelEn: 'Oil flow', labelRu: 'Поток масла', value: '30 l/min' },
              { label: 'Kaušo plotis', labelEn: 'Bucket width', labelRu: 'Ширина ковша', value: '1620 mm' }
            ]
          },
          {
            model: 'CM-800',
            specs: [
              { label: 'Modelis', labelEn: 'Model', labelRu: 'Модель', value: 'CM-800' },
              { label: 'Nominali talpa', labelEn: 'Nominal capacity', labelRu: 'Номинальная емкость', value: '800 ltr' },
              { label: 'Kaušo svoris', labelEn: 'Bucket weight', labelRu: 'Вес ковша', value: '580 kg' },
              { label: 'Bendras svoris', labelEn: 'Total weight', labelRu: 'Общий вес', value: '2660 kg' },
              { label: 'Alyvos srautas', labelEn: 'Oil flow', labelRu: 'Поток масла', value: '50 l/min' },
              { label: 'Kaušo plotis', labelEn: 'Bucket width', labelRu: 'Ширина ковша', value: '1720 mm' }
            ]
          }
        ],
        specsTable: {
          headers: {
            lt: ['Modelis', 'Nominali talpa', 'Kaušo svoris', 'Bendras svoris', 'Alyvos srautas', 'Kaušo plotis'],
            en: ['Model', 'Nominal capacity', 'Bucket weight', 'Total weight', 'Oil flow', 'Bucket width'],
            ru: ['Модель', 'Номинальная емкость', 'Вес ковша', 'Общий вес', 'Поток масла', 'Ширина ковша']
          },
          rows: [
            ['CM-300', '300 ltr', '390 kg', '1142 kg', '25 l/min', '1620 mm'],
            ['CM-500', '500 ltr', '470 kg', '1785 kg', '30 l/min', '1620 mm'],
            ['CM-800', '800 ltr', '580 kg', '2660 kg', '50 l/min', '1720 mm']
          ]
        },
        specs: [
          {
            label: 'Modelis',
            labelEn: 'Model',
            labelRu: 'Модель',
            value: 'CM-300, CM-500, CM-800'
          },
          {
            label: 'Nominali talpa',
            labelEn: 'Nominal capacity',
            labelRu: 'Номинальная емкость',
            value: '300-800 ltr'
          },
          {
            label: 'Kaušo svoris',
            labelEn: 'Bucket weight',
            labelRu: 'Вес ковша',
            value: '390-580 kg'
          },
          {
            label: 'Bendras svoris',
            labelEn: 'Total weight',
            labelRu: 'Общий вес',
            value: '1142-2660 kg'
          },
          {
            label: 'Alyvos srautas',
            labelEn: 'Oil flow',
            labelRu: 'Поток масла',
            value: '25-50 l/min'
          },
          {
            label: 'Kaušo plotis',
            labelEn: 'Bucket width',
            labelRu: 'Ширина ковша',
            value: '1620-1720 mm'
          }
        ],
        features: [
          'Hidraulinis maišymo mechanizmas',
          'Greitas ir vienodas maišymas',
          'Lengva eksploatacija',
          'Tvirta konstrukcija',
          'Pritaikomas įvairiems krautuvams'
        ],
        featuresEn: [
          'Hydraulic mixing mechanism',
          'Fast and uniform mixing',
          'Easy operation',
          'Robust construction',
          'Adaptable to various loaders'
        ],
        featuresRu: [
          'Гидравлический механизм смешивания',
          'Быстрое и равномерное смешивание',
          'Простая эксплуатация',
          'Прочная конструкция',
          'Адаптируется к различным погрузчикам'
        ],
        applications: [
          'Betono gamyba statybvietėje',
          'Mažų betono kiekių ruošimas',
          'Remonto darbai',
          'Betonavimo darbai',
          'Greitojo betono ruošimas'
        ],
        applicationsEn: [
          'On-site concrete production',
          'Small batch concrete preparation',
          'Repair works',
          'Concreting works',
          'Quick concrete preparation'
        ],
        applicationsRu: [
          'Производство бетона на месте',
          'Приготовление малых партий бетона',
          'Ремонтные работы',
          'Бетонирование',
          'Быстрое приготовление бетона'
        ],
        materials: ['S355', 'Hardox 450', 'Hardox 500']
      },
      {
        id: 'lengvu-medziagu-kausas',
        slug: 'lengvu-medziagu-kausas',
        nameLt: 'Lengvų medžiagų kaušas',
        nameEn: 'Light Material Bucket',
        nameRu: 'Ковш для легких материалов',
        summary: 'Didelio tūrio kaušas lengvoms medžiagoms - trąšoms, pašarams, smėliui, pilstytiems produktams.',
        summaryEn: 'Large volume bucket for light materials - fertilizers, feed, sand, bulk products.',
        summaryRu: 'Ковш большого объема для легких материалов - удобрений, кормов, песка, сыпучих продуктов.',
        image: 'https://qaijzxrvdpdzjvdkxkbk.supabase.co/storage/v1/object/public/ratiniukrautuvupriedai/lengvumedziagukausas1.jpg',
        images: [
          'https://qaijzxrvdpdzjvdkxkbk.supabase.co/storage/v1/object/public/ratiniukrautuvupriedai/lengvumedziagukausas1.jpg',
          'https://qaijzxrvdpdzjvdkxkbk.supabase.co/storage/v1/object/public/ratiniukrautuvupriedai/lengvumedziagukausas2.jpg',
          'https://qaijzxrvdpdzjvdkxkbk.supabase.co/storage/v1/object/public/ratiniukrautuvupriedai/lengvumedziagukausas3.jpg',
          'https://qaijzxrvdpdzjvdkxkbk.supabase.co/storage/v1/object/public/ratiniukrautuvupriedai/lengvumedziagukausas4.jpg',
          'https://qaijzxrvdpdzjvdkxkbk.supabase.co/storage/v1/object/public/ratiniukrautuvupriedai/lengvumedziagukausas5.jpg'
        ],
        models: [
          {
            model: 'LMB-15',
            specs: [
              { label: 'Modelis', labelEn: 'Model', labelRu: 'Модель', value: 'LMB-15' },
              { label: 'Plotis', labelEn: 'Width', labelRu: 'Ширина', value: '2300 mm' },
              { label: 'Aukštis', labelEn: 'Height', labelRu: 'Высота', value: '894 mm' },
              { label: 'Gylis', labelEn: 'Depth', labelRu: 'Глубина', value: '1317 mm' },
              { label: 'Tūris', labelEn: 'Volume', labelRu: 'Объем', value: '1500 ltr' },
              { label: 'Svoris', labelEn: 'Weight', labelRu: 'Вес', value: '420 kg' }
            ]
          },
          {
            model: 'LMB-20',
            specs: [
              { label: 'Modelis', labelEn: 'Model', labelRu: 'Модель', value: 'LMB-20' },
              { label: 'Plotis', labelEn: 'Width', labelRu: 'Ширина', value: '2300 mm' },
              { label: 'Aukštis', labelEn: 'Height', labelRu: 'Высота', value: '1185 mm' },
              { label: 'Gylis', labelEn: 'Depth', labelRu: 'Глубина', value: '1457 mm' },
              { label: 'Tūris', labelEn: 'Volume', labelRu: 'Объем', value: '2500 ltr' },
              { label: 'Svoris', labelEn: 'Weight', labelRu: 'Вес', value: '480 kg' }
            ]
          },
          {
            model: 'LMB-25',
            specs: [
              { label: 'Modelis', labelEn: 'Model', labelRu: 'Модель', value: 'LMB-25' },
              { label: 'Plotis', labelEn: 'Width', labelRu: 'Ширина', value: '2500 mm' },
              { label: 'Aukštis', labelEn: 'Height', labelRu: 'Высота', value: '1223 mm' },
              { label: 'Gylis', labelEn: 'Depth', labelRu: 'Глубина', value: '1550 mm' },
              { label: 'Tūris', labelEn: 'Volume', labelRu: 'Объем', value: '2500 ltr' },
              { label: 'Svoris', labelEn: 'Weight', labelRu: 'Вес', value: '730 kg' }
            ]
          },
          {
            model: 'LMB-30',
            specs: [
              { label: 'Modelis', labelEn: 'Model', labelRu: 'Модель', value: 'LMB-30' },
              { label: 'Plotis', labelEn: 'Width', labelRu: 'Ширина', value: '2500 mm' },
              { label: 'Aukštis', labelEn: 'Height', labelRu: 'Высота', value: '1287 mm' },
              { label: 'Gylis', labelEn: 'Depth', labelRu: 'Глубина', value: '1658 mm' },
              { label: 'Tūris', labelEn: 'Volume', labelRu: 'Объем', value: '3000 ltr' },
              { label: 'Svoris', labelEn: 'Weight', labelRu: 'Вес', value: '800 kg' }
            ]
          },
          {
            model: 'LMB-35',
            specs: [
              { label: 'Modelis', labelEn: 'Model', labelRu: 'Модель', value: 'LMB-35' },
              { label: 'Plotis', labelEn: 'Width', labelRu: 'Ширина', value: '2500 mm' },
              { label: 'Aukštis', labelEn: 'Height', labelRu: 'Высота', value: '1400 mm' },
              { label: 'Gylis', labelEn: 'Depth', labelRu: 'Глубина', value: '1759 mm' },
              { label: 'Tūris', labelEn: 'Volume', labelRu: 'Объем', value: '3500 ltr' },
              { label: 'Svoris', labelEn: 'Weight', labelRu: 'Вес', value: '850 kg' }
            ]
          }
        ],
        specs: [
          {
            label: 'Modelis',
            labelEn: 'Model',
            labelRu: 'Модель',
            value: 'LMB-15, LMB-20, LMB-25, LMB-30, LMB-35'
          },
          {
            label: 'Plotis',
            labelEn: 'Width',
            labelRu: 'Ширина',
            value: '2300-2500 mm'
          },
          {
            label: 'Aukštis',
            labelEn: 'Height',
            labelRu: 'Высота',
            value: '894-1400 mm'
          },
          {
            label: 'Gylis',
            labelEn: 'Depth',
            labelRu: 'Глубина',
            value: '1317-1759 mm'
          },
          {
            label: 'Tūris',
            labelEn: 'Volume',
            labelRu: 'Объем',
            value: '1500-3500 ltr'
          },
          {
            label: 'Svoris',
            labelEn: 'Weight',
            labelRu: 'Вес',
            value: '420-850 kg'
          }
        ],
        features: [
          'Didelis tūris',
          'Lengva konstrukcija',
          'Optimizuotas pilstymai medžiagoms',
          'Sustiprintos briaunos',
          'Lengva medžiagų išpylimas'
        ],
        featuresEn: [
          'Large volume',
          'Lightweight construction',
          'Optimized for bulk materials',
          'Reinforced edges',
          'Easy material discharge'
        ],
        featuresRu: [
          'Большой объем',
          'Легкая конструкция',
          'Оптимизирован для сыпучих материалов',
          'Усиленные края',
          'Легкая выгрузка материалов'
        ],
        applications: [
          'Trąšų krova',
          'Pašarų krova',
          'Smėlio transportavimas',
          'Pjuvenų krova',
          'Grūdų krova'
        ],
        applicationsEn: [
          'Fertilizer loading',
          'Feed loading',
          'Sand transport',
          'Sawdust loading',
          'Grain loading'
        ],
        applicationsRu: [
          'Загрузка удобрений',
          'Загрузка кормов',
          'Транспортировка песка',
          'Загрузка опилок',
          'Загрузка зерна'
        ],
        materials: ['S355', 'Hardox 450', 'Hardox 500']
      },
      {
        id: 'akmenu-kausas',
        slug: 'akmenu-kausas',
        nameLt: 'Akmenų kaušas',
        nameEn: 'Stone Bucket',
        nameRu: 'Ковш для камней',
        summary: 'Sustiprintas kaušas akmenims, žvyrui ir kitiems sunkiems abrazyviniams medžiagoms.',
        summaryEn: 'Reinforced bucket for stones, gravel and other heavy abrasive materials.',
        summaryRu: 'Усиленный ковш для камней, гравия и других тяжелых абразивных материалов.',
        image: 'https://qaijzxrvdpdzjvdkxkbk.supabase.co/storage/v1/object/public/ratiniukrautuvupriedai/akmenukausas1.jpg',
        images: [
          'https://qaijzxrvdpdzjvdkxkbk.supabase.co/storage/v1/object/public/ratiniukrautuvupriedai/akmenukausas1.jpg',
          'https://qaijzxrvdpdzjvdkxkbk.supabase.co/storage/v1/object/public/ratiniukrautuvupriedai/akmenukausas2.jpg'
        ],
        models: [
          {
            model: 'STB-180',
            specs: [
              { label: 'Modelis', labelEn: 'Model', labelRu: 'Модель', value: 'STB-180' },
              { label: 'Plotis', labelEn: 'Width', labelRu: 'Ширина', value: '1800 mm' },
              { label: 'Aukštis', labelEn: 'Height', labelRu: 'Высота', value: '600 mm' },
              { label: 'Gylis', labelEn: 'Depth', labelRu: 'Глубина', value: '950 mm' },
              { label: 'Tūris', labelEn: 'Volume', labelRu: 'Объем', value: '580 ltr' },
              { label: 'Svoris', labelEn: 'Weight', labelRu: 'Вес', value: '620 kg' }
            ]
          },
          {
            model: 'STB-200',
            specs: [
              { label: 'Modelis', labelEn: 'Model', labelRu: 'Модель', value: 'STB-200' },
              { label: 'Plotis', labelEn: 'Width', labelRu: 'Ширина', value: '2000 mm' },
              { label: 'Aukštis', labelEn: 'Height', labelRu: 'Высота', value: '600 mm' },
              { label: 'Gylis', labelEn: 'Depth', labelRu: 'Глубина', value: '950 mm' },
              { label: 'Tūris', labelEn: 'Volume', labelRu: 'Объем', value: '600 ltr' },
              { label: 'Svoris', labelEn: 'Weight', labelRu: 'Вес', value: '700 kg' }
            ]
          },
          {
            model: 'STB-230',
            specs: [
              { label: 'Modelis', labelEn: 'Model', labelRu: 'Модель', value: 'STB-230' },
              { label: 'Plotis', labelEn: 'Width', labelRu: 'Ширина', value: '2300 mm' },
              { label: 'Aukštis', labelEn: 'Height', labelRu: 'Высота', value: '600 mm' },
              { label: 'Gylis', labelEn: 'Depth', labelRu: 'Глубина', value: '950 mm' },
              { label: 'Tūris', labelEn: 'Volume', labelRu: 'Объем', value: '655 ltr' },
              { label: 'Svoris', labelEn: 'Weight', labelRu: 'Вес', value: '850 kg' }
            ]
          }
        ],
        specs: [
          {
            label: 'Modelis',
            labelEn: 'Model',
            labelRu: 'Модель',
            value: 'STB-180, STB-200, STB-230'
          },
          {
            label: 'Plotis',
            labelEn: 'Width',
            labelRu: 'Ширина',
            value: '1800-2300 mm'
          },
          {
            label: 'Aukštis',
            labelEn: 'Height',
            labelRu: 'Высота',
            value: '600 mm'
          },
          {
            label: 'Gylis',
            labelEn: 'Depth',
            labelRu: 'Глубина',
            value: '950 mm'
          },
          {
            label: 'Tūris',
            labelEn: 'Volume',
            labelRu: 'Объем',
            value: '580-655 ltr'
          },
          {
            label: 'Svoris',
            labelEn: 'Weight',
            labelRu: 'Вес',
            value: '620-850 kg'
          }
        ],
        features: [
          'Hardox dugno ir šonų plokštės',
          'Sustiprintos briaunos',
          'Atsparumas smūgiams',
          'Ilgas tarnavimo laikas',
          'Sustiprintos tvirtinimo vietos',
          'Apsauga nuo nudilimo'
        ],
        featuresEn: [
          'Hardox bottom and side plates',
          'Reinforced edges',
          'Impact resistance',
          'Long service life',
          'Reinforced mounting points',
          'Wear protection'
        ],
        featuresRu: [
          'Днище и боковины из Hardox',
          'Усиленные края',
          'Устойчивость к ударам',
          'Длительный срок службы',
          'Усиленные точки крепления',
          'Защита от износа'
        ],
        applications: [
          'Akmenų krova',
          'Žvyro transportavimas',
          'Statybinių atliekų krova',
          'Uolienų transportavimas',
          'Sunkių medžiagų krova'
        ],
        applicationsEn: [
          'Stone loading',
          'Gravel transport',
          'Construction waste loading',
          'Rock transport',
          'Heavy material handling'
        ],
        applicationsRu: [
          'Загрузка камней',
          'Транспортировка гравия',
          'Загрузка строительных отходов',
          'Транспортировка горных пород',
          'Работа с тяжелыми материалами'
        ],
        materials: ['S355', 'Hardox 450', 'Hardox 500']
      },
      {
        id: 'kausas-su-prispaudeju',
        slug: 'kausas-su-prispaudeju',
        nameLt: 'Kaušas su prispaudėju',
        nameEn: 'Bucket with Clamp',
        nameRu: 'Ковш с зажимом',
        summary: 'Universalus kaušas su hidrauliniu prispaudėju medžiagų laikymui ir transportavimui.',
        summaryEn: 'Universal bucket with hydraulic clamp for holding and transporting materials.',
        summaryRu: 'Универсальный ковш с гидравлическим зажимом для удержания и транспортировки материалов.',
        image: 'https://qaijzxrvdpdzjvdkxkbk.supabase.co/storage/v1/object/public/ratiniukrautuvupriedai/kausassuprispaudeju1.jpg',
        images: [
          'https://qaijzxrvdpdzjvdkxkbk.supabase.co/storage/v1/object/public/ratiniukrautuvupriedai/kausassuprispaudeju1.jpg',
          'https://qaijzxrvdpdzjvdkxkbk.supabase.co/storage/v1/object/public/ratiniukrautuvupriedai/kausassuprispaudeju2.jpg',
          'https://qaijzxrvdpdzjvdkxkbk.supabase.co/storage/v1/object/public/ratiniukrautuvupriedai/kausassuprispaudeju3.jpg',
          'https://qaijzxrvdpdzjvdkxkbk.supabase.co/storage/v1/object/public/ratiniukrautuvupriedai/kausassuprispaudeju4.jpg',
          'https://qaijzxrvdpdzjvdkxkbk.supabase.co/storage/v1/object/public/ratiniukrautuvupriedai/kausassuprispaudeju5.jpg'
        ],
        models: [
          {
            model: 'UBG-200',
            specs: [
              { label: 'Modelis', labelEn: 'Model', labelRu: 'Модель', value: 'UBG-200' },
              { label: 'Plotis', labelEn: 'Width', labelRu: 'Ширина', value: '2000 mm' },
              { label: 'Aukštis', labelEn: 'Height', labelRu: 'Высота', value: '1040 mm' },
              { label: 'Gylis', labelEn: 'Depth', labelRu: 'Глубина', value: '1290 mm' },
              { label: 'Tūris', labelEn: 'Volume', labelRu: 'Объем', value: '1270 ltr' },
              { label: 'Svoris', labelEn: 'Weight', labelRu: 'Вес', value: '620 kg' }
            ]
          },
          {
            model: 'UBG-230',
            specs: [
              { label: 'Modelis', labelEn: 'Model', labelRu: 'Модель', value: 'UBG-230' },
              { label: 'Plotis', labelEn: 'Width', labelRu: 'Ширина', value: '2300 mm' },
              { label: 'Aukštis', labelEn: 'Height', labelRu: 'Высота', value: '1040 mm' },
              { label: 'Gylis', labelEn: 'Depth', labelRu: 'Глубина', value: '1290 mm' },
              { label: 'Tūris', labelEn: 'Volume', labelRu: 'Объем', value: '1450 ltr' },
              { label: 'Svoris', labelEn: 'Weight', labelRu: 'Вес', value: '700 kg' }
            ]
          },
          {
            model: 'UBG-250',
            specs: [
              { label: 'Modelis', labelEn: 'Model', labelRu: 'Модель', value: 'UBG-250' },
              { label: 'Plotis', labelEn: 'Width', labelRu: 'Ширина', value: '2500 mm' },
              { label: 'Aukštis', labelEn: 'Height', labelRu: 'Высота', value: '1040 mm' },
              { label: 'Gylis', labelEn: 'Depth', labelRu: 'Глубина', value: '1290 mm' },
              { label: 'Tūris', labelEn: 'Volume', labelRu: 'Объем', value: '1580 ltr' },
              { label: 'Svoris', labelEn: 'Weight', labelRu: 'Вес', value: '850 kg' }
            ]
          }
        ],
        specs: [
          {
            label: 'Modelis',
            labelEn: 'Model',
            labelRu: 'Модель',
            value: 'UBG-200, UBG-230, UBG-250'
          },
          {
            label: 'Plotis',
            labelEn: 'Width',
            labelRu: 'Ширина',
            value: '2000-2500 mm'
          },
          {
            label: 'Aukštis',
            labelEn: 'Height',
            labelRu: 'Высота',
            value: '1040 mm'
          },
          {
            label: 'Gylis',
            labelEn: 'Depth',
            labelRu: 'Глубина',
            value: '1290 mm'
          },
          {
            label: 'Tūris',
            labelEn: 'Volume',
            labelRu: 'Объем',
            value: '1270-1580 ltr'
          },
          {
            label: 'Svoris',
            labelEn: 'Weight',
            labelRu: 'Вес',
            value: '620-850 kg'
          }
        ],
        features: [
          'Hidraulinis prispaudėjas',
          'Patikimas medžiagų laikymas',
          'Universalus pritaikymas',
          'Hardox apatinė dalis',
          'Greitas prispaudimo mechanizmas'
        ],
        featuresEn: [
          'Hydraulic clamp',
          'Reliable material holding',
          'Universal adaptation',
          'Hardox bottom part',
          'Quick clamping mechanism'
        ],
        featuresRu: [
          'Гидравлический зажим',
          'Надежное удержание материалов',
          'Универсальная адаптация',
          'Нижняя часть из Hardox',
          'Быстрый механизм зажима'
        ],
        applications: [
          'Birios medžiagos transportavimas',
          'Šieno/šiaudų krova',
          'Medžiagų prispaudimas',
          'Universalūs krovos darbai'
        ],
        applicationsEn: [
          'Loose material transport',
          'Hay/straw loading',
          'Material clamping',
          'Universal loading works'
        ],
        applicationsRu: [
          'Транспортировка сыпучих материалов',
          'Загрузка сена/соломы',
          'Зажим материалов',
          'Универсальные погрузочные работы'
        ],
        materials: ['S355', 'Hardox 450', 'Hardox 500']
      },
      {
        id: 'kausas-4-in-1-wheel-loader',
        slug: 'kausas-4-in-1-ratiniams',
        nameLt: 'Daugiafunkcinis 4 in 1 kaušas',
        nameEn: 'Multifunctional 4 in 1 Bucket',
        nameRu: 'Многофункциональный ковш 4 в 1',
        summary: 'Daugiafunkcis 4 viename kaušas ratiniams krautuvams - kasa, griebia, stumia ir lygina.',
        summaryEn: 'Multifunctional 4-in-1 bucket for wheel loaders - digs, grabs, pushes and levels.',
        summaryRu: 'Многофункциональный ковш 4 в 1 для фронтальных погрузчиков - копает, захватывает, толкает и выравнивает.',
        image: 'https://qaijzxrvdpdzjvdkxkbk.supabase.co/storage/v1/object/public/durpynotechnikairpriedai/daugiafunkcinis4in1kausas1.jpg',
        images: [
          'https://qaijzxrvdpdzjvdkxkbk.supabase.co/storage/v1/object/public/durpynotechnikairpriedai/daugiafunkcinis4in1kausas1.jpg',
          'https://qaijzxrvdpdzjvdkxkbk.supabase.co/storage/v1/object/public/durpynotechnikairpriedai/daugiafunkcinis4in1kausas2.jpg',
          'https://qaijzxrvdpdzjvdkxkbk.supabase.co/storage/v1/object/public/durpynotechnikairpriedai/daugiafunkcinis4in1kausas3.jpg',
          'https://qaijzxrvdpdzjvdkxkbk.supabase.co/storage/v1/object/public/durpynotechnikairpriedai/daugiafunkcinis4in1kausas4.jpg',
          'https://qaijzxrvdpdzjvdkxkbk.supabase.co/storage/v1/object/public/durpynotechnikairpriedai/daugiafunkcinis4in1kausas5.jpg',
          'https://qaijzxrvdpdzjvdkxkbk.supabase.co/storage/v1/object/public/durpynotechnikairpriedai/daugiafunkcinis4in1kausas6.jpg'
        ],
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
            value: '1800-3000 mm'
          },
          {
            label: 'Tūris',
            labelEn: 'Volume',
            labelRu: 'Объем',
            value: '1.0-3.5 m³'
          },
          {
            label: 'Hidraulika',
            labelEn: 'Hydraulics',
            labelRu: 'Гидравлика',
            value: '2 funkcijos'
          }
        ],
        features: [
          'Keturios funkcijos viename įrankyje',
          'Hidraulinis griebimo mechanizmas',
          'Universalus darbas',
          'Hardox ašmenys ir dantys',
          'Greitas funkcijų keitimas',
          'Tinkamas teleskopiniams ir ratiniams krautuvams'
        ],
        featuresEn: [
          'Four functions in one tool',
          'Hydraulic gripping mechanism',
          'Universal work',
          'Hardox blades and teeth',
          'Quick function change',
          'Suitable for telescopic and wheel loaders'
        ],
        featuresRu: [
          'Четыре функции в одном инструменте',
          'Гидравлический механизм захвата',
          'Универсальная работа',
          'Лезвия и зубья Hardox',
          'Быстрое переключение функций',
          'Подходит для телескопических и фронтальных погрузчиков'
        ],
        applications: [
          'Kasimo darbai',
          'Medžiagų griebimas',
          'Stūmimo darbai',
          'Paviršių lyginimas',
          'Krovos darbai',
          'Statybos objektai'
        ],
        applicationsEn: [
          'Digging works',
          'Material grabbing',
          'Pushing works',
          'Surface leveling',
          'Loading works',
          'Construction sites'
        ],
        applicationsRu: [
          'Копательные работы',
          'Захват материалов',
          'Толкающие работы',
          'Выравнивание поверхностей',
          'Погрузочные работы',
          'Строительные объекты'
        ],
        materials: ['S355', 'Hardox 450', 'Hardox 500']
      }
    ]
  },
  {
    id: 'hook-containers',
    slug: 'hook-konteineriai',
    titleLt: 'Hook tipo užtraukiami konteineriai',
    titleEn: 'Hook Lift Containers',
    titleRu: 'Крюковые контейнеры',
    description: 'Hardox konteineriai kablio keltuvo sistemoms ir specializuotos platformos',
    products: [
      {
        id: 'ask-tipo-konteineriai',
        slug: 'ask-tipo-konteineriai',
        nameLt: 'ASK tipo konteineriai',
        nameEn: 'ASK Type Containers',
        nameRu: 'Контейнеры типа ASK',
        summary: 'ASK tipo konteineriai profesionaliam atliekų tvarkymui ir medžiagų transportavimui.',
        summaryEn: 'ASK type containers for professional waste management and material transport.',
        summaryRu: 'Контейнеры типа ASK для профессионального управления отходами и транспортировки материалов.',
        image: 'https://qaijzxrvdpdzjvdkxkbk.supabase.co/storage/v1/object/public/hooktipokonteineriaiirplatformos/asktipokonteineriai1.jpg',
        models: [
          { model: 'ASK-7', specs: [{ label: 'Modelis', labelEn: 'Model', labelRu: 'Модель', value: 'ASK-7' }, { label: 'Ilgis', labelEn: 'Length', labelRu: 'Длина', value: '3420 mm' }, { label: 'Aukštis', labelEn: 'Height', labelRu: 'Высота', value: '1390 mm' }, { label: 'Tūris', labelEn: 'Volume', labelRu: 'Объем', value: '7 m³' }, { label: 'Svoris', labelEn: 'Weight', labelRu: 'Вес', value: '560 kg' }] },
          { model: 'ASK-10', specs: [{ label: 'Modelis', labelEn: 'Model', labelRu: 'Модель', value: 'ASK-10' }, { label: 'Ilgis', labelEn: 'Length', labelRu: 'Длина', value: '4100 mm' }, { label: 'Aukštis', labelEn: 'Height', labelRu: 'Высота', value: '1700 mm' }, { label: 'Tūris', labelEn: 'Volume', labelRu: 'Объем', value: '10 m³' }, { label: 'Svoris', labelEn: 'Weight', labelRu: 'Вес', value: '730 kg' }] }
        ],
        specs: [
          {
            label: 'Modeliai',
            labelEn: 'Models',
            labelRu: 'Модели',
            value: 'ASK-7, ASK-10'
          },
          {
            label: 'Tūris',
            labelEn: 'Volume',
            labelRu: 'Объем',
            value: '7-10 m³'
          },
          {
            label: 'Ilgis',
            labelEn: 'Length',
            labelRu: 'Длина',
            value: '3420-4100 mm'
          },
          {
            label: 'Sistema',
            labelEn: 'System',
            labelRu: 'Система',
            value: 'ASK/Hook lift'
          }
        ],
        features: [
          'Tvirtinama ASK sistema',
          'Sustiprintos konstrukcijos',
          'Hardox medžiaga ilgaamžiškumui',
          'Įvairūs tūriai',
          'Atsparus dilimui dugnas'
        ],
        featuresEn: [
          'ASK system mounting',
          'Reinforced structure',
          'Hardox material for durability',
          'Various volumes',
          'Wear-resistant bottom'
        ],
        featuresRu: [
          'Крепление системы ASK',
          'Усиленная конструкция',
          'Материал Hardox для долговечности',
          'Различные объемы',
          'Износостойкое дно'
        ],
        applications: [
          'Atliekų tvarkymas',
          'Statybinių atliekų vežimas',
          'Medžiagų transportavimas',
          'Komunalinės paslaugos',
          'Pramoninės atliekos'
        ],
        applicationsEn: [
          'Waste management',
          'Construction waste transport',
          'Material transportation',
          'Municipal services',
          'Industrial waste'
        ],
        applicationsRu: [
          'Управление отходами',
          'Транспортировка строительных отходов',
          'Транспортировка материалов',
          'Коммунальные услуги',
          'Промышленные отходы'
        ],
        materials: ['S355', 'Hardox 450', 'Hardox 500'],
        images: [
          'https://qaijzxrvdpdzjvdkxkbk.supabase.co/storage/v1/object/public/hooktipokonteineriaiirplatformos/asktipokonteineriai1.jpg',
          'https://qaijzxrvdpdzjvdkxkbk.supabase.co/storage/v1/object/public/hooktipokonteineriaiirplatformos/asktipokonteineriai2.jpg',
          'https://qaijzxrvdpdzjvdkxkbk.supabase.co/storage/v1/object/public/hooktipokonteineriaiirplatformos/asktipokonteineriai3.jpg',
          'https://qaijzxrvdpdzjvdkxkbk.supabase.co/storage/v1/object/public/hooktipokonteineriaiirplatformos/asktipokonteineriai4.jpg',
          'https://qaijzxrvdpdzjvdkxkbk.supabase.co/storage/v1/object/public/hooktipokonteineriaiirplatformos/asktipokonteineriai5.jpg',
          'https://qaijzxrvdpdzjvdkxkbk.supabase.co/storage/v1/object/public/hooktipokonteineriaiirplatformos/asktipokonteineriai6.jpg',
          'https://qaijzxrvdpdzjvdkxkbk.supabase.co/storage/v1/object/public/hooktipokonteineriaiirplatformos/asktipokonteineriai7.jpg',
          'https://qaijzxrvdpdzjvdkxkbk.supabase.co/storage/v1/object/public/hooktipokonteineriaiirplatformos/asktipokonteineriai8.jpg',
          'https://qaijzxrvdpdzjvdkxkbk.supabase.co/storage/v1/object/public/hooktipokonteineriaiirplatformos/asktipokonteineriai9.jpg'
        ]
      },
      {
        id: 'hardox-konteineris-20t',
        slug: 'hardox-konteineris-iki-20-tonu',
        nameLt: 'Hardox tipo konteineris iki 20 tonų',
        nameEn: 'Hardox Type Container up to 20 tons',
        nameRu: 'Контейнер типа Hardox до 20 тонн',
        summary: 'Ypač tvirtas Hardox konteineris sunkioms medžiagoms - iki 20 tonų keliamoji galia.',
        summaryEn: 'Extra strong Hardox container for heavy materials - up to 20 tons load capacity.',
        summaryRu: 'Особо прочный контейнер Hardox для тяжелых материалов - грузоподъемность до 20 тонн.',
        image: 'https://qaijzxrvdpdzjvdkxkbk.supabase.co/storage/v1/object/public/hooktipokonteineriaiirplatformos/hardoxtipokonteinerisiki20tonu1.jpg',
        images: [
          'https://qaijzxrvdpdzjvdkxkbk.supabase.co/storage/v1/object/public/hooktipokonteineriaiirplatformos/hardoxtipokonteinerisiki20tonu1.jpg',
          'https://qaijzxrvdpdzjvdkxkbk.supabase.co/storage/v1/object/public/hooktipokonteineriaiirplatformos/hardoxtipokonteinerisiki20tonu2.jpg',
          'https://qaijzxrvdpdzjvdkxkbk.supabase.co/storage/v1/object/public/hooktipokonteineriaiirplatformos/hardoxtipokonteinerisiki20tonu3.jpg',
          'https://qaijzxrvdpdzjvdkxkbk.supabase.co/storage/v1/object/public/hooktipokonteineriaiirplatformos/hardoxtipokonteinerisiki20tonu4.jpg',
          'https://qaijzxrvdpdzjvdkxkbk.supabase.co/storage/v1/object/public/hooktipokonteineriaiirplatformos/hardoxtipokonteinerisiki20tonu5.jpg',
          'https://qaijzxrvdpdzjvdkxkbk.supabase.co/storage/v1/object/public/hooktipokonteineriaiirplatformos/hardoxtipokonteinerisiki20tonu6.jpg',
          'https://qaijzxrvdpdzjvdkxkbk.supabase.co/storage/v1/object/public/hooktipokonteineriaiirplatformos/hardoxtipokonteinerisiki20tonu7.jpg',
          'https://qaijzxrvdpdzjvdkxkbk.supabase.co/storage/v1/object/public/hooktipokonteineriaiirplatformos/hardoxtipokonteinerisiki20tonu8.jpg',
          'https://qaijzxrvdpdzjvdkxkbk.supabase.co/storage/v1/object/public/hooktipokonteineriaiirplatformos/hardoxtipokonteinerisiki20tonu9.jpg'
        ],
        models: [
          { model: 'HD-14 Hardox', specs: [{ label: 'Modelis', labelEn: 'Model', labelRu: 'Модель', value: 'HD-14 Hardox' }, { label: 'Darbinis plotis', labelEn: 'Working width', labelRu: 'Рабочая ширина', value: '2350 mm' }, { label: 'Bendras plotis', labelEn: 'Total width', labelRu: 'Общая ширина', value: '2550 mm' }, { label: 'Aukštis', labelEn: 'Height', labelRu: 'Высота', value: '1200 mm' }, { label: 'Vidinis ilgis', labelEn: 'Internal length', labelRu: 'Внутренняя длина', value: '6000 mm' }, { label: 'Talpa', labelEn: 'Capacity', labelRu: 'Емкость', value: '14.4 m³' }] },
          { model: 'HD-16 Hardox', specs: [{ label: 'Modelis', labelEn: 'Model', labelRu: 'Модель', value: 'HD-16 Hardox' }, { label: 'Darbinis plotis', labelEn: 'Working width', labelRu: 'Рабочая ширина', value: '2350 mm' }, { label: 'Bendras plotis', labelEn: 'Total width', labelRu: 'Общая ширина', value: '2550 mm' }, { label: 'Aukštis', labelEn: 'Height', labelRu: 'Высота', value: '1315 mm' }, { label: 'Vidinis ilgis', labelEn: 'Internal length', labelRu: 'Внутренняя длина', value: '6000 mm' }, { label: 'Talpa', labelEn: 'Capacity', labelRu: 'Емкость', value: '16 m³' }] }
        ],
        specs: [
          {
            label: 'Modeliai',
            labelEn: 'Models',
            labelRu: 'Модели',
            value: 'HD-14 Hardox, HD-16 Hardox'
          },
          {
            label: 'Medžiaga',
            labelEn: 'Material',
            labelRu: 'Материал',
            value: 'Hardox 450/500'
          },
          {
            label: 'Talpa',
            labelEn: 'Capacity',
            labelRu: 'Емкость',
            value: '14.4-16 m³'
          },
          {
            label: 'Keliamoji galia',
            labelEn: 'Load capacity',
            labelRu: 'Грузоподъемность',
            value: 'iki 20 t'
          }
        ],
        features: [
          'Hardox 450/500 plienas',
          'Didelė keliamoji galia',
          'Atsparumas dilimui ir smūgiams',
          'Sustiprintas dugnas ir šonai',
          'Ilgas eksploatacijos laikas'
        ],
        featuresEn: [
          'Hardox 450/500 steel',
          'High load capacity',
          'Wear and impact resistance',
          'Reinforced bottom and sides',
          'Long service life'
        ],
        featuresRu: [
          'Сталь Hardox 450/500',
          'Высокая грузоподъемность',
          'Износостойкость и ударопрочность',
          'Усиленное дно и стенки',
          'Долгий срок службы'
        ],
        applications: [
          'Akmens ir žvyro vežimas',
          'Statybinių medžiagų transportas',
          'Laužo tvarkymas',
          'Sunkios atliekos',
          'Pramoninis transportas'
        ],
        applicationsEn: [
          'Stone and gravel transport',
          'Construction material transport',
          'Scrap handling',
          'Heavy waste',
          'Industrial transport'
        ],
        applicationsRu: [
          'Транспортировка камня и гравия',
          'Транспорт строительных материалов',
          'Обработка лома',
          'Тяжелые отходы',
          'Промышленный транспорт'
        ],
        materials: ['S355', 'Hardox 450', 'Hardox 500']
      },
      {
        id: 'platformos-technikai',
        slug: 'platformos-technikai-transportuoti',
        nameLt: 'Užtraukiama platforma technikos transportavimui',
        nameEn: 'Pull-Out Platform for Equipment Transport',
        nameRu: 'Выдвижная платформа для транспортировки техники',
        summary: 'Specializuotos platformos sunkios technikos ir įrangos transportavimui su Hook sistema.',
        summaryEn: 'Specialized platforms for heavy equipment and machinery transport with Hook system.',
        summaryRu: 'Специализированные платформы для транспортировки тяжелой техники и оборудования с системой Hook.',
        image: 'https://qaijzxrvdpdzjvdkxkbk.supabase.co/storage/v1/object/public/hooktipokonteineriaiirplatformos/uztraukiamaplatformatechnikostransportavimui1.jpg',
        images: [
          'https://qaijzxrvdpdzjvdkxkbk.supabase.co/storage/v1/object/public/hooktipokonteineriaiirplatformos/uztraukiamaplatformatechnikostransportavimui1.jpg',
          'https://qaijzxrvdpdzjvdkxkbk.supabase.co/storage/v1/object/public/hooktipokonteineriaiirplatformos/uztraukiamaplatformatechnikostransportavimui2.jpg',
          'https://qaijzxrvdpdzjvdkxkbk.supabase.co/storage/v1/object/public/hooktipokonteineriaiirplatformos/uztraukiamaplatformatechnikostransportavimui3.jpg',
          'https://qaijzxrvdpdzjvdkxkbk.supabase.co/storage/v1/object/public/hooktipokonteineriaiirplatformos/uztraukiamaplatformatechnikostransportavimui4.jpg',
          'https://qaijzxrvdpdzjvdkxkbk.supabase.co/storage/v1/object/public/hooktipokonteineriaiirplatformos/uztraukiamaplatformatechnikostransportavimui5.jpg',
          'https://qaijzxrvdpdzjvdkxkbk.supabase.co/storage/v1/object/public/hooktipokonteineriaiirplatformos/uztraukiamaplatformatechnikostransportavimui6.jpg',
          'https://qaijzxrvdpdzjvdkxkbk.supabase.co/storage/v1/object/public/hooktipokonteineriaiirplatformos/uztraukiamaplatformatechnikostransportavimui7.jpg',
          'https://qaijzxrvdpdzjvdkxkbk.supabase.co/storage/v1/object/public/hooktipokonteineriaiirplatformos/uztraukiamaplatformatechnikostransportavimui8.jpg',
          'https://qaijzxrvdpdzjvdkxkbk.supabase.co/storage/v1/object/public/hooktipokonteineriaiirplatformos/uztraukiamaplatformatechnikostransportavimui9.jpg'
        ],
        models: [
          { model: 'P-16 (6000)', specs: [{ label: 'Modelis', labelEn: 'Model', labelRu: 'Модель', value: 'P-16' }, { label: 'Bendras plotis', labelEn: 'Total width', labelRu: 'Общая ширина', value: '2550 mm' }, { label: 'Ilgis', labelEn: 'Length', labelRu: 'Длина', value: '6000 mm' }, { label: 'Keliamoji galia', labelEn: 'Load capacity', labelRu: 'Грузоподъемность', value: '16 t' }] },
          { model: 'P-16 (6300)', specs: [{ label: 'Modelis', labelEn: 'Model', labelRu: 'Модель', value: 'P-16' }, { label: 'Bendras plotis', labelEn: 'Total width', labelRu: 'Общая ширина', value: '2550 mm' }, { label: 'Ilgis', labelEn: 'Length', labelRu: 'Длина', value: '6300 mm' }, { label: 'Keliamoji galia', labelEn: 'Load capacity', labelRu: 'Грузоподъемность', value: '16 t' }] },
          { model: 'P-16 (6500)', specs: [{ label: 'Modelis', labelEn: 'Model', labelRu: 'Модель', value: 'P-16' }, { label: 'Bendras plotis', labelEn: 'Total width', labelRu: 'Общая ширина', value: '2550 mm' }, { label: 'Ilgis', labelEn: 'Length', labelRu: 'Длина', value: '6500 mm' }, { label: 'Keliamoji galia', labelEn: 'Load capacity', labelRu: 'Грузоподъемность', value: '16 t' }] },
          { model: 'P-20 (6000)', specs: [{ label: 'Modelis', labelEn: 'Model', labelRu: 'Модель', value: 'P-20' }, { label: 'Bendras plotis', labelEn: 'Total width', labelRu: 'Общая ширина', value: '2550 mm' }, { label: 'Ilgis', labelEn: 'Length', labelRu: 'Длина', value: '6000 mm' }, { label: 'Keliamoji galia', labelEn: 'Load capacity', labelRu: 'Грузоподъемность', value: '20 t' }] },
          { model: 'P-20 (6300)', specs: [{ label: 'Modelis', labelEn: 'Model', labelRu: 'Модель', value: 'P-20' }, { label: 'Bendras plotis', labelEn: 'Total width', labelRu: 'Общая ширина', value: '2550 mm' }, { label: 'Ilgis', labelEn: 'Length', labelRu: 'Длина', value: '6300 mm' }, { label: 'Keliamoji galia', labelEn: 'Load capacity', labelRu: 'Грузоподъемность', value: '20 t' }] },
          { model: 'P-20 (6500)', specs: [{ label: 'Modelis', labelEn: 'Model', labelRu: 'Модель', value: 'P-20' }, { label: 'Bendras plotis', labelEn: 'Total width', labelRu: 'Общая ширина', value: '2550 mm' }, { label: 'Ilgis', labelEn: 'Length', labelRu: 'Длина', value: '6500 mm' }, { label: 'Keliamoji galia', labelEn: 'Load capacity', labelRu: 'Грузоподъемность', value: '20 t' }] },
          { model: 'P-24 (6000)', specs: [{ label: 'Modelis', labelEn: 'Model', labelRu: 'Модель', value: 'P-24' }, { label: 'Bendras plotis', labelEn: 'Total width', labelRu: 'Общая ширина', value: '2550 mm' }, { label: 'Ilgis', labelEn: 'Length', labelRu: 'Длина', value: '6000 mm' }, { label: 'Keliamoji galia', labelEn: 'Load capacity', labelRu: 'Грузоподъемность', value: '24 t' }] },
          { model: 'P-24 (6300)', specs: [{ label: 'Modelis', labelEn: 'Model', labelRu: 'Модель', value: 'P-24' }, { label: 'Bendras plotis', labelEn: 'Total width', labelRu: 'Общая ширина', value: '2550 mm' }, { label: 'Ilgis', labelEn: 'Length', labelRu: 'Длина', value: '6300 mm' }, { label: 'Keliamoji galia', labelEn: 'Load capacity', labelRu: 'Грузоподъемность', value: '24 t' }] },
          { model: 'P-24 (6500)', specs: [{ label: 'Modelis', labelEn: 'Model', labelRu: 'Модель', value: 'P-24' }, { label: 'Bendras plotis', labelEn: 'Total width', labelRu: 'Общая ширина', value: '2550 mm' }, { label: 'Ilgis', labelEn: 'Length', labelRu: 'Длина', value: '6500 mm' }, { label: 'Keliamoji galia', labelEn: 'Load capacity', labelRu: 'Грузоподъемность', value: '24 t' }] }
        ],
        specs: [
          {
            label: 'Modeliai',
            labelEn: 'Models',
            labelRu: 'Модели',
            value: 'P-16, P-20, P-24'
          },
          {
            label: 'Keliamoji galia',
            labelEn: 'Load capacity',
            labelRu: 'Грузоподъемность',
            value: '16-24 t'
          },
          {
            label: 'Ilgis',
            labelEn: 'Length',
            labelRu: 'Длина',
            value: '6000-6500 mm'
          },
          {
            label: 'Bendras plotis',
            labelEn: 'Total width',
            labelRu: 'Общая ширина',
            value: '2550 mm'
          }
        ],
        features: [
          'Tvirta plieninė platforma',
          'Hook lift tvirtinimas',
          'Tvirtinimo kilpos technikai',
          'Rampos technikos pakrovimui',
          'Anti-slip paviršius'
        ],
        featuresEn: [
          'Robust steel platform',
          'Hook lift mounting',
          'Equipment securing loops',
          'Ramps for loading equipment',
          'Anti-slip surface'
        ],
        featuresRu: [
          'Прочная стальная платформа',
          'Крепление Hook lift',
          'Петли для крепления техники',
          'Рампы для погрузки техники',
          'Противоскользящая поверхность'
        ],
        applications: [
          'Mini ekskavatoriaus transportas',
          'Bobcat/krautuvų vežimas',
          'Generatorių transportas',
          'Sunkios įrangos vežimas',
          'Statybos technika'
        ],
        applicationsEn: [
          'Mini excavator transport',
          'Bobcat/loader transport',
          'Generator transport',
          'Heavy equipment transport',
          'Construction equipment'
        ],
        applicationsRu: [
          'Транспорт мини-экскаватора',
          'Перевозка Bobcat/погрузчиков',
          'Транспорт генераторов',
          'Перевозка тяжелого оборудования',
          'Строительная техника'
        ],
        materials: ['S355', 'Hardox 450', 'Hardox 500'],
        specsTable: {
          headers: {
            lt: ['Tipas', 'Bendras plotis, mm', 'Ilgis, mm', 'Keliamoji galia, t'],
            en: ['Type', 'Total width, mm', 'Length, mm', 'Load capacity, t'],
            ru: ['Тип', 'Общая ширина, мм', 'Длина, мм', 'Грузоподъемность, т']
          },
          rows: {
            lt: [
              ['P-16', '2550', '6000 / 6300 / 6500', '16'],
              ['P-20', '2550', '6000 / 6300 / 6500', '20'],
              ['P-24', '2550', '6000 / 6300 / 6500', '24']
            ],
            en: [
              ['P-16', '2550', '6000 / 6300 / 6500', '16'],
              ['P-20', '2550', '6000 / 6300 / 6500', '20'],
              ['P-24', '2550', '6000 / 6300 / 6500', '24']
            ],
            ru: [
              ['P-16', '2550', '6000 / 6300 / 6500', '16'],
              ['P-20', '2550', '6000 / 6300 / 6500', '20'],
              ['P-24', '2550', '6000 / 6300 / 6500', '24']
            ]
          }
        }
      },
      {
        id: 'hook-konteineriai-hk38',
        slug: 'hook-konteineriai-hk-38m3',
        nameLt: 'Hook tipo konteineriai HK 14–38 m³',
        nameEn: 'Hook Type Containers HK 14–38 m³',
        nameRu: 'Контейнеры типа Hook HK 14–38 м³',
        summary: 'Hook tipo konteineriai 10-38 m³ tūrio lengvoms ir vidutinio tankio medžiagoms.',
        summaryEn: 'Hook type containers 10-38 m³ volume for light and medium density materials.',
        summaryRu: 'Контейнеры типа Hook объемом 10-38 м³ для легких и средних по плотности материалов.',
        image: 'https://qaijzxrvdpdzjvdkxkbk.supabase.co/storage/v1/object/public/hooktipokonteineriaiirplatformos/hooktipokonteineriaihk1418m31.jpg',
        images: [
          'https://qaijzxrvdpdzjvdkxkbk.supabase.co/storage/v1/object/public/hooktipokonteineriaiirplatformos/hooktipokonteineriaihk1418m31.jpg',
          'https://qaijzxrvdpdzjvdkxkbk.supabase.co/storage/v1/object/public/hooktipokonteineriaiirplatformos/hooktipokonteineriaihk1418m32.jpg',
          'https://qaijzxrvdpdzjvdkxkbk.supabase.co/storage/v1/object/public/hooktipokonteineriaiirplatformos/hooktipokonteineriaihk1418m33.jpg',
          'https://qaijzxrvdpdzjvdkxkbk.supabase.co/storage/v1/object/public/hooktipokonteineriaiirplatformos/hooktipokonteineriaihk1418m34.jpg',
          'https://qaijzxrvdpdzjvdkxkbk.supabase.co/storage/v1/object/public/hooktipokonteineriaiirplatformos/hooktipokonteineriaihk1418m35.jpg',
          'https://qaijzxrvdpdzjvdkxkbk.supabase.co/storage/v1/object/public/hooktipokonteineriaiirplatformos/hooktipokonteineriaihk1418m36.jpg',
          'https://qaijzxrvdpdzjvdkxkbk.supabase.co/storage/v1/object/public/hooktipokonteineriaiirplatformos/hooktipokonteineriaihk1418m37.jpg',
          'https://qaijzxrvdpdzjvdkxkbk.supabase.co/storage/v1/object/public/hooktipokonteineriaiirplatformos/hooktipokonteineriaihk1418m38.jpg',
          'https://qaijzxrvdpdzjvdkxkbk.supabase.co/storage/v1/object/public/hooktipokonteineriaiirplatformos/hooktipokonteineriaihk1418m39.jpg',
          'https://qaijzxrvdpdzjvdkxkbk.supabase.co/storage/v1/object/public/hooktipokonteineriaiirplatformos/hooktipokonteineriaihk1418m310.jpg',
          'https://qaijzxrvdpdzjvdkxkbk.supabase.co/storage/v1/object/public/hooktipokonteineriaiirplatformos/hooktipokonteineriaihk1418m311.jpg',
          'https://qaijzxrvdpdzjvdkxkbk.supabase.co/storage/v1/object/public/hooktipokonteineriaiirplatformos/hooktipokonteineriaihk1418m312.jpg'
        ],
        models: [
          { model: 'IS-10', specs: [{ label: 'Modelis', labelEn: 'Model', labelRu: 'Модель', value: 'IS-10' }, { label: 'Bendras plotis', labelEn: 'Total width', labelRu: 'Общая ширина', value: '2550 mm' }, { label: 'Vidinis ilgis', labelEn: 'Internal length', labelRu: 'Внутренняя длина', value: '6000 mm' }, { label: 'Talpa', labelEn: 'Capacity', labelRu: 'Емкость', value: '10 m³' }] },
          { model: 'IS-15', specs: [{ label: 'Modelis', labelEn: 'Model', labelRu: 'Модель', value: 'IS-15' }, { label: 'Bendras plotis', labelEn: 'Total width', labelRu: 'Общая ширина', value: '2550 mm' }, { label: 'Vidinis ilgis', labelEn: 'Internal length', labelRu: 'Внутренняя длина', value: '6000 mm' }, { label: 'Talpa', labelEn: 'Capacity', labelRu: 'Емкость', value: '15 m³' }] },
          { model: 'IS-20', specs: [{ label: 'Modelis', labelEn: 'Model', labelRu: 'Модель', value: 'IS-20' }, { label: 'Bendras plotis', labelEn: 'Total width', labelRu: 'Общая ширина', value: '2550 mm' }, { label: 'Vidinis ilgis', labelEn: 'Internal length', labelRu: 'Внутренняя длина', value: '6000 mm' }, { label: 'Talpa', labelEn: 'Capacity', labelRu: 'Емкость', value: '20 m³' }] },
          { model: 'IS-22', specs: [{ label: 'Modelis', labelEn: 'Model', labelRu: 'Модель', value: 'IS-22' }, { label: 'Bendras plotis', labelEn: 'Total width', labelRu: 'Общая ширина', value: '2550 mm' }, { label: 'Vidinis ilgis', labelEn: 'Internal length', labelRu: 'Внутренняя длина', value: '6000 mm' }, { label: 'Talpa', labelEn: 'Capacity', labelRu: 'Емкость', value: '22 m³' }] },
          { model: 'IS-30', specs: [{ label: 'Modelis', labelEn: 'Model', labelRu: 'Модель', value: 'IS-30' }, { label: 'Bendras plotis', labelEn: 'Total width', labelRu: 'Общая ширина', value: '2550 mm' }, { label: 'Vidinis ilgis', labelEn: 'Internal length', labelRu: 'Внутренняя длина', value: '6000 mm' }, { label: 'Talpa', labelEn: 'Capacity', labelRu: 'Емкость', value: '30 m³' }] },
          { model: 'IS-35', specs: [{ label: 'Modelis', labelEn: 'Model', labelRu: 'Модель', value: 'IS-35' }, { label: 'Bendras plotis', labelEn: 'Total width', labelRu: 'Общая ширина', value: '2550 mm' }, { label: 'Vidinis ilgis', labelEn: 'Internal length', labelRu: 'Внутренняя длина', value: '6000 mm' }, { label: 'Talpa', labelEn: 'Capacity', labelRu: 'Емкость', value: '35 m³' }] },
          { model: 'IS-38', specs: [{ label: 'Modelis', labelEn: 'Model', labelRu: 'Модель', value: 'IS-38' }, { label: 'Bendras plotis', labelEn: 'Total width', labelRu: 'Общая ширина', value: '2550 mm' }, { label: 'Vidinis ilgis', labelEn: 'Internal length', labelRu: 'Внутренняя длина', value: '6500 mm' }, { label: 'Talpa', labelEn: 'Capacity', labelRu: 'Емкость', value: '38 m³' }] }
        ],
        specs: [
          {
            label: 'Modeliai',
            labelEn: 'Models',
            labelRu: 'Модели',
            value: 'IS-10, IS-15, IS-20, IS-22, IS-30, IS-35, IS-38'
          },
          {
            label: 'Talpa',
            labelEn: 'Capacity',
            labelRu: 'Емкость',
            value: '10-38 m³'
          },
          {
            label: 'Bendras plotis',
            labelEn: 'Total width',
            labelRu: 'Общая ширина',
            value: '2550 mm'
          },
          {
            label: 'Medžiaga',
            labelEn: 'Material',
            labelRu: 'Материал',
            value: 'S355'
          }
        ],
        features: [
          'Didelis 38 m³ tūris',
          'Standartinis HK tvirtinimas',
          'Optimizuota konstrukcija',
          'Lengvoms medžiagoms',
          'Greitas pakrovimas/iškrovimas'
        ],
        featuresEn: [
          'Large 38 m³ volume',
          'Standard HK mounting',
          'Optimized construction',
          'For light materials',
          'Fast loading/unloading'
        ],
        featuresRu: [
          'Большой объем 38 м³',
          'Стандартное крепление HK',
          'Оптимизированная конструкция',
          'Для легких материалов',
          'Быстрая загрузка/выгрузка'
        ],
        applications: [
          'Lengvų atliekų vežimas',
          'Plastikinių atliekų transportas',
          'Popieriaus ir kartono krova',
          'Pakuočių atliekos',
          'Komunalinis aptarnavimas'
        ],
        applicationsEn: [
          'Light waste transport',
          'Plastic waste transport',
          'Paper and cardboard loading',
          'Packaging waste',
          'Municipal service'
        ],
        applicationsRu: [
          'Транспорт легких отходов',
          'Транспорт пластиковых отходов',
          'Погрузка бумаги и картона',
          'Упаковочные отходы',
          'Коммунальное обслуживание'
        ],
        materials: ['S355', 'Hardox 450', 'Hardox 500']
      },
      {
        id: 'hook-konteineriai-hydraulines-durys',
        slug: 'hook-konteineriai-su-hydraulinemis-durimis',
        nameLt: 'Hook tipo konteineriai su hydraulinėmis durimis',
        nameEn: 'Hook Type Containers with Hydraulic Doors',
        nameRu: 'Контейнеры типа Hook с гидравлическими дверями',
        summary: 'Patogūs konteineriai su hidraulinėmis durimis greitam ir saugiam iškrovimui.',
        summaryEn: 'Convenient containers with hydraulic doors for fast and safe unloading.',
        summaryRu: 'Удобные контейнеры с гидравлическими дверями для быстрой и безопасной разгрузки.',
        image: 'https://qaijzxrvdpdzjvdkxkbk.supabase.co/storage/v1/object/public/hooktipokonteineriaiirplatformos/hooktipokonteineriaisuhydraulinemisdurimis1.jpg',
        images: [
          'https://qaijzxrvdpdzjvdkxkbk.supabase.co/storage/v1/object/public/hooktipokonteineriaiirplatformos/hooktipokonteineriaisuhydraulinemisdurimis1.jpg',
          'https://qaijzxrvdpdzjvdkxkbk.supabase.co/storage/v1/object/public/hooktipokonteineriaiirplatformos/hooktipokonteineriaisuhydraulinemisdurimis2.jpg',
          'https://qaijzxrvdpdzjvdkxkbk.supabase.co/storage/v1/object/public/hooktipokonteineriaiirplatformos/hooktipokonteineriaisuhydraulinemisdurimis3.jpg',
          'https://qaijzxrvdpdzjvdkxkbk.supabase.co/storage/v1/object/public/hooktipokonteineriaiirplatformos/hooktipokonteineriaisuhydraulinemisdurimis4.jpg',
          'https://qaijzxrvdpdzjvdkxkbk.supabase.co/storage/v1/object/public/hooktipokonteineriaiirplatformos/hooktipokonteineriaisuhydraulinemisdurimis5.jpg',
          'https://qaijzxrvdpdzjvdkxkbk.supabase.co/storage/v1/object/public/hooktipokonteineriaiirplatformos/hooktipokonteineriaisuhydraulinemisdurimis6.jpg',
          'https://qaijzxrvdpdzjvdkxkbk.supabase.co/storage/v1/object/public/hooktipokonteineriaiirplatformos/hooktipokonteineriaisuhydraulinemisdurimis7.jpg',
          'https://qaijzxrvdpdzjvdkxkbk.supabase.co/storage/v1/object/public/hooktipokonteineriaiirplatformos/hooktipokonteineriaisuhydraulinemisdurimis8.jpg'
        ],
        models: [
          { model: 'HS-22', specs: [{ label: 'Modelis', labelEn: 'Model', labelRu: 'Модель', value: 'HS-22' }, { label: 'Bendras plotis', labelEn: 'Total width', labelRu: 'Общая ширина', value: '2550 mm' }, { label: 'Vidinis ilgis', labelEn: 'Internal length', labelRu: 'Внутренняя длина', value: '6000 mm' }, { label: 'Talpa', labelEn: 'Capacity', labelRu: 'Емкость', value: '22 m³' }, { label: 'Cilindrai', labelEn: 'Cylinders', labelRu: 'Цилиндры', value: '2' }] },
          { model: 'HS-30', specs: [{ label: 'Modelis', labelEn: 'Model', labelRu: 'Модель', value: 'HS-30' }, { label: 'Bendras plotis', labelEn: 'Total width', labelRu: 'Общая ширина', value: '2550 mm' }, { label: 'Vidinis ilgis', labelEn: 'Internal length', labelRu: 'Внутренняя длина', value: '6000 mm' }, { label: 'Talpa', labelEn: 'Capacity', labelRu: 'Емкость', value: '30 m³' }, { label: 'Cilindrai', labelEn: 'Cylinders', labelRu: 'Цилиндры', value: '2' }] }
        ],
        specs: [
          {
            label: 'Modeliai',
            labelEn: 'Models',
            labelRu: 'Модели',
            value: 'HS-22, HS-30'
          },
          {
            label: 'Talpa',
            labelEn: 'Capacity',
            labelRu: 'Емкость',
            value: '22-30 m³'
          },
          {
            label: 'Durų tipas',
            labelEn: 'Door type',
            labelRu: 'Тип дверей',
            value: 'Hidraulinės'
          },
          {
            label: 'Cilindrai',
            labelEn: 'Cylinders',
            labelRu: 'Цилиндры',
            value: '2'
          }
        ],
        features: [
          'Hidraulinės užpakalinės durys',
          'Nuotolinis valdymas',
          'Saugus iškrovimas',
          'Greitas darbo ciklas',
          'Automatinis durų atidarymas'
        ],
        featuresEn: [
          'Hydraulic rear doors',
          'Remote control',
          'Safe unloading',
          'Fast work cycle',
          'Automatic door opening'
        ],
        featuresRu: [
          'Гидравлические задние двери',
          'Дистанционное управление',
          'Безопасная разгрузка',
          'Быстрый рабочий цикл',
          'Автоматическое открывание дверей'
        ],
        applications: [
          'Komunalinės atliekos',
          'Statybinės medžiagos',
          'Birios medžiagos',
          'Kontroliuotas iškrovimas',
          'Miestelių aptarnavimas'
        ],
        applicationsEn: [
          'Municipal waste',
          'Construction materials',
          'Bulk materials',
          'Controlled unloading',
          'Town service'
        ],
        applicationsRu: [
          'Коммунальные отходы',
          'Строительные материалы',
          'Сыпучие материалы',
          'Контролируемая разгрузка',
          'Обслуживание городов'
        ],
        materials: ['S355', 'Hardox 450', 'Hardox 500']
      },
      {
        id: 'konteineriai-sraigtas-pelenai',
        slug: 'konteineriai-su-sraigtu-pelenams',
        nameLt: 'Konteineriai su sraigtu skirti pelenams',
        nameEn: 'Containers with Screw Conveyor for Ash',
        nameRu: 'Контейнеры со шнеком для золы',
        summary: 'Specializuoti konteineriai su transportavimo sraigtu pelenų ir smulkių medžiagų tvarkymui.',
        summaryEn: 'Specialized containers with screw conveyor for ash and fine material handling.',
        summaryRu: 'Специализированные контейнеры со шнековым конвейером для обработки золы и мелких материалов.',
        image: 'https://qaijzxrvdpdzjvdkxkbk.supabase.co/storage/v1/object/public/hooktipokonteineriaiirplatformos/konteineriaisusraigtuskirtipelenams1.jpg',
        images: [
          'https://qaijzxrvdpdzjvdkxkbk.supabase.co/storage/v1/object/public/hooktipokonteineriaiirplatformos/konteineriaisusraigtuskirtipelenams1.jpg',
          'https://qaijzxrvdpdzjvdkxkbk.supabase.co/storage/v1/object/public/hooktipokonteineriaiirplatformos/konteineriaisusraigtuskirtipelenams2.jpg',
          'https://qaijzxrvdpdzjvdkxkbk.supabase.co/storage/v1/object/public/hooktipokonteineriaiirplatformos/konteineriaisusraigtuskirtipelenams3.jpg',
          'https://qaijzxrvdpdzjvdkxkbk.supabase.co/storage/v1/object/public/hooktipokonteineriaiirplatformos/konteineriaisusraigtuskirtipelenams4.jpg',
          'https://qaijzxrvdpdzjvdkxkbk.supabase.co/storage/v1/object/public/hooktipokonteineriaiirplatformos/konteineriaisusraigtuskirtipelenams5.jpg',
          'https://qaijzxrvdpdzjvdkxkbk.supabase.co/storage/v1/object/public/hooktipokonteineriaiirplatformos/konteineriaisusraigtuskirtipelenams6.jpg',
          'https://qaijzxrvdpdzjvdkxkbk.supabase.co/storage/v1/object/public/hooktipokonteineriaiirplatformos/konteineriaisusraigtuskirtipelenams7.jpg',
          'https://qaijzxrvdpdzjvdkxkbk.supabase.co/storage/v1/object/public/hooktipokonteineriaiirplatformos/konteineriaisusraigtuskirtipelenams8.jpg',
          'https://qaijzxrvdpdzjvdkxkbk.supabase.co/storage/v1/object/public/hooktipokonteineriaiirplatformos/konteineriaisusraigtuskirtipelenams9.jpg',
          'https://qaijzxrvdpdzjvdkxkbk.supabase.co/storage/v1/object/public/hooktipokonteineriaiirplatformos/konteineriaisusraigtuskirtipelenams10.jpg',
          'https://qaijzxrvdpdzjvdkxkbk.supabase.co/storage/v1/object/public/hooktipokonteineriaiirplatformos/konteineriaisusraigtuskirtipelenams11.jpg'
        ],
        models: [
          {
            model: 'ASH-15',
            specs: [
              {
                label: 'Modelis',
                labelEn: 'Model',
                labelRu: 'Модель',
                value: 'ASH-15'
              },
              {
                label: 'Bendras plotis',
                labelEn: 'Total width',
                labelRu: 'Общая ширина',
                value: '2550 mm'
              },
              {
                label: 'Vidinis ilgis',
                labelEn: 'Internal length',
                labelRu: 'Внутренняя длина',
                value: '6000 mm'
              },
              {
                label: 'Talpa',
                labelEn: 'Volume',
                labelRu: 'Объем',
                value: '15 m³'
              },
              {
                label: 'Sraigtas',
                labelEn: 'Screw conveyor',
                labelRu: 'Шнек',
                value: 'Hidraulinis'
              }
            ]
          },
          {
            model: 'ASH-20',
            specs: [
              {
                label: 'Modelis',
                labelEn: 'Model',
                labelRu: 'Модель',
                value: 'ASH-20'
              },
              {
                label: 'Bendras plotis',
                labelEn: 'Total width',
                labelRu: 'Общая ширина',
                value: '2550 mm'
              },
              {
                label: 'Vidinis ilgis',
                labelEn: 'Internal length',
                labelRu: 'Внутренняя длина',
                value: '6000 mm'
              },
              {
                label: 'Talpa',
                labelEn: 'Volume',
                labelRu: 'Объем',
                value: '20 m³'
              },
              {
                label: 'Sraigtas',
                labelEn: 'Screw conveyor',
                labelRu: 'Шнек',
                value: 'Hidraulinis'
              }
            ]
          }
        ],
        features: [
          'Integruotas sraigtas',
          'Hidraulinis variklis',
          'Automatinis iškrovimas',
          'Dulkių nelaidus',
          'Valdymas iš kabinos'
        ],
        featuresEn: [
          'Integrated screw conveyor',
          'Hydraulic motor',
          'Automatic unloading',
          'Dust-proof',
          'Cabin control'
        ],
        featuresRu: [
          'Встроенный шнек',
          'Гидравлический мотор',
          'Автоматическая разгрузка',
          'Пыленепроницаемый',
          'Управление из кабины'
        ],
        applications: [
          'Pelenų tvarkymas',
          'Biokuro pelenai',
          'Smulkių medžiagų transportas',
          'Pramoninis naudojimas',
          'Šiluminės elektrinės'
        ],
        applicationsEn: [
          'Ash handling',
          'Biofuel ash',
          'Fine material transport',
          'Industrial use',
          'Thermal power plants'
        ],
        applicationsRu: [
          'Обработка золы',
          'Зола биотоплива',
          'Транспорт мелких материалов',
          'Промышленное использование',
          'Тепловые электростанции'
        ],
        materials: ['S355', 'Hardox 450', 'Hardox 500']
      },
      {
        id: 'konteineriai-atstumiami-dangciai',
        slug: 'konteineriai-su-atstumiamais-dangciais-skystai-masei',
        nameLt: 'Konteineriai su atstumiamais dangčiais skystai masei',
        nameEn: 'Containers with Sliding Lids for Liquid Mass',
        nameRu: 'Контейнеры с выдвижными крышками для жидкой массы',
        summary: 'Hermetiški konteineriai su atstumiamais dangčiais skystų ir pusiau skystų medžiagų transportavimui.',
        summaryEn: 'Sealed containers with sliding lids for liquid and semi-liquid material transport.',
        summaryRu: 'Герметичные контейнеры с выдвижными крышками для транспортировки жидких и полужидких материалов.',
        image: 'https://qaijzxrvdpdzjvdkxkbk.supabase.co/storage/v1/object/public/hooktipokonteineriaiirplatformos/konteineriaisuatstumiamaisdangciaisskystaimasei1.jpg',
        images: [
          'https://qaijzxrvdpdzjvdkxkbk.supabase.co/storage/v1/object/public/hooktipokonteineriaiirplatformos/konteineriaisuatstumiamaisdangciaisskystaimasei1.jpg',
          'https://qaijzxrvdpdzjvdkxkbk.supabase.co/storage/v1/object/public/hooktipokonteineriaiirplatformos/konteineriaisuatstumiamaisdangciaisskystaimasei2.jpg',
          'https://qaijzxrvdpdzjvdkxkbk.supabase.co/storage/v1/object/public/hooktipokonteineriaiirplatformos/konteineriaisuatstumiamaisdangciaisskystaimasei3.jfif',
          'https://qaijzxrvdpdzjvdkxkbk.supabase.co/storage/v1/object/public/hooktipokonteineriaiirplatformos/konteineriaisuatstumiamaisdangciaisskystaimasei4.jfif',
          'https://qaijzxrvdpdzjvdkxkbk.supabase.co/storage/v1/object/public/hooktipokonteineriaiirplatformos/konteineriaisuatstumiamaisdangciaisskystaimasei5.jpg',
          'https://qaijzxrvdpdzjvdkxkbk.supabase.co/storage/v1/object/public/hooktipokonteineriaiirplatformos/konteineriaisuatstumiamaisdangciaisskystaimasei6.jpg',
          'https://qaijzxrvdpdzjvdkxkbk.supabase.co/storage/v1/object/public/hooktipokonteineriaiirplatformos/konteineriaisuatstumiamaisdangciaisskystaimasei7.jpg',
          'https://qaijzxrvdpdzjvdkxkbk.supabase.co/storage/v1/object/public/hooktipokonteineriaiirplatformos/konteineriaisuatstumiamaisdangciaisskystaimasei8.jpg'
        ],
        models: [
          {
            model: 'HS-22',
            specs: [
              {
                label: 'Modelis',
                labelEn: 'Model',
                labelRu: 'Модель',
                value: 'HS-22'
              },
              {
                label: 'Bendras plotis',
                labelEn: 'Total width',
                labelRu: 'Общая ширина',
                value: '2550 mm'
              },
              {
                label: 'Vidinis ilgis',
                labelEn: 'Internal length',
                labelRu: 'Внутренняя длина',
                value: '6000 mm'
              },
              {
                label: 'Talpa',
                labelEn: 'Volume',
                labelRu: 'Объем',
                value: '22 m³'
              },
              {
                label: 'Cilindrai',
                labelEn: 'Cylinders',
                labelRu: 'Цилиндры',
                value: '2'
              }
            ]
          },
          {
            model: 'HS-30',
            specs: [
              {
                label: 'Modelis',
                labelEn: 'Model',
                labelRu: 'Модель',
                value: 'HS-30'
              },
              {
                label: 'Bendras plotis',
                labelEn: 'Total width',
                labelRu: 'Общая ширина',
                value: '2550 mm'
              },
              {
                label: 'Vidinis ilgis',
                labelEn: 'Internal length',
                labelRu: 'Внутренняя длина',
                value: '6000 mm'
              },
              {
                label: 'Talpa',
                labelEn: 'Volume',
                labelRu: 'Объем',
                value: '30 m³'
              },
              {
                label: 'Cilindrai',
                labelEn: 'Cylinders',
                labelRu: 'Цилиндры',
                value: '2'
              }
            ]
          }
        ],
        features: [
          'Hermeziškai sandarūs dangčiai',
          'Atstumiamas dangčio mechanizmas',
          'Apsauga nuo nuotėkio',
          'Lengvas valymas',
          'Tvirtas korpusas'
        ],
        featuresEn: [
          'Hermetically sealed lids',
          'Sliding lid mechanism',
          'Leak protection',
          'Easy cleaning',
          'Robust body'
        ],
        featuresRu: [
          'Герметичные крышки',
          'Выдвижной механизм крышки',
          'Защита от утечек',
          'Легкая очистка',
          'Прочный корпус'
        ],
        applications: [
          'Nuotekų dumblas',
          'Pusiau skystos medžiagos',
          'Maisto pramonės atliekos',
          'Biomasės transportas',
          'Chemijos pramonė'
        ],
        applicationsEn: [
          'Sewage sludge',
          'Semi-liquid materials',
          'Food industry waste',
          'Biomass transport',
          'Chemical industry'
        ],
        applicationsRu: [
          'Канализационный ил',
          'Полужидкие материалы',
          'Отходы пищевой промышленности',
          'Транспорт биомассы',
          'Химическая промышленность'
        ],
        materials: ['S355', 'Hardox 450', 'Hardox 500']
      },
      {
        id: 'uztraukiamas-konteinerio-remas',
        slug: 'uztraukiamo-konteinerio-remas-su-jurinio-konteinerio-uzraktais',
        nameLt: 'Užtraukiamo konteinerio rėmas su jūrinio konteinerio užraktais',
        nameEn: 'Hook Lift Container Frame with Shipping Container Locks',
        nameRu: 'Рама контейнера с крючковым погрузчиком и замками морского контейнера',
        summary: 'Universalus rėmas su Hook lift sistema ir jūrinių konteinerių užraktais - maksimalus lankstumas transportavimui.',
        summaryEn: 'Universal frame with Hook lift system and shipping container locks - maximum flexibility for transport.',
        summaryRu: 'Универсальная рама с системой Hook lift и замками морских контейнеров - максимальная гибкость для транспортировки.',
        image: 'https://qaijzxrvdpdzjvdkxkbk.supabase.co/storage/v1/object/public/hooktipokonteineriaiirplatformos/uztraukiamokonteinerioremassujuriniokonteineriouzraktais1.jpg',
        images: [
          'https://qaijzxrvdpdzjvdkxkbk.supabase.co/storage/v1/object/public/hooktipokonteineriaiirplatformos/uztraukiamokonteinerioremassujuriniokonteineriouzraktais1.jpg',
          'https://qaijzxrvdpdzjvdkxkbk.supabase.co/storage/v1/object/public/hooktipokonteineriaiirplatformos/uztraukiamokonteinerioremassujuriniokonteineriouzraktais2.jpg',
          'https://qaijzxrvdpdzjvdkxkbk.supabase.co/storage/v1/object/public/hooktipokonteineriaiirplatformos/uztraukiamokonteinerioremassujuriniokonteineriouzraktais3.jpg',
          'https://qaijzxrvdpdzjvdkxkbk.supabase.co/storage/v1/object/public/hooktipokonteineriaiirplatformos/uztraukiamokonteinerioremassujuriniokonteineriouzraktais4.jpg',
          'https://qaijzxrvdpdzjvdkxkbk.supabase.co/storage/v1/object/public/hooktipokonteineriaiirplatformos/uztraukiamokonteinerioremassujuriniokonteineriouzraktais5.jpg'
        ],
        features: [
          'Hook lift tvirtinimas',
          'ISO jūrinių konteinerių užraktai',
          'Universalus pritaikymas',
          'Greitas konteinerio keitimas',
          'Tvirta konstrukcija',
          'Atitinka tarptautinius standartus'
        ],
        featuresEn: [
          'Hook lift mounting',
          'ISO shipping container locks',
          'Universal adaptation',
          'Quick container change',
          'Solid construction',
          'Meets international standards'
        ],
        featuresRu: [
          'Крепление Hook lift',
          'Замки ISO морских контейнеров',
          'Универсальная адаптация',
          'Быстрая смена контейнера',
          'Прочная конструкция',
          'Соответствует международным стандартам'
        ],
        applications: [
          'Jūrinių konteinerių transportas',
          'Intermodalinis transportas',
          'Krovinių vežimas',
          'Sandėliavimas',
          'Logistika'
        ],
        applicationsEn: [
          'Shipping container transport',
          'Intermodal transport',
          'Cargo shipping',
          'Storage',
          'Logistics'
        ],
        applicationsRu: [
          'Транспорт морских контейнеров',
          'Интермодальные перевозки',
          'Перевозка грузов',
          'Складирование',
          'Логистика'
        ],
        materials: ['S355', 'Hardox 450', 'Hardox 500'],
        specsTable: {
          headers: {
            lt: ['Tipas', 'Atstumas tarp twistlock centrų, mm', 'Atstumas tarp twistlock centrų, mm (ilgis)', 'Bendras ilgis, mm'],
            en: ['Type', 'Distance between twistlock centers, mm', 'Distance between twistlock centers, mm (length)', 'Total length, mm'],
            ru: ['Тип', 'Расстояние между центрами твистлоков, мм', 'Расстояние между центрами твистлоков, мм (длина)', 'Общая длина, мм']
          },
          rows: {
            lt: [
              ['SHP - 20 frame', '2259', '5853', '6341']
            ],
            en: [
              ['SHP - 20 frame', '2259', '5853', '6341']
            ],
            ru: [
              ['SHP - 20 frame', '2259', '5853', '6341']
            ]
          }
        }
      }
    ]
  },
  {
    id: 'forklift',
    slug: 'sakiniu-krautuvu-priedai',
    titleLt: 'Šakinių krautuvų priedai',
    titleEn: 'Forklift Attachments',
    titleRu: 'Навесное оборудование для вилочных погрузчиков',
    description: 'Sniego peiliai, kaušai ir kiti priedai šakiniams krautuvams',
    products: [
      {
        id: 'sniego-stumdytuvas-forklift',
        slug: 'sniego-stumdytuvas',
        nameLt: 'Sniego stumdytuvas',
        nameEn: 'Snow Pusher',
        nameRu: 'Снегоочиститель',
        summary: 'Efektyvus sniego stumdytuvas šakiniams krautuvams - greitas sniego valymas didelėse teritorijose.',
        summaryEn: 'Efficient snow pusher for forklifts - fast snow clearing in large areas.',
        summaryRu: 'Эффективный снегоочиститель для вилочных погрузчиков - быстрая уборка снега на больших территориях.',
        image: 'https://qaijzxrvdpdzjvdkxkbk.supabase.co/storage/v1/object/public/sakiniukrautuvupriedai/sniegostumdytuvas1.jpg',
        images: [
          'https://qaijzxrvdpdzjvdkxkbk.supabase.co/storage/v1/object/public/sakiniukrautuvupriedai/sniegostumdytuvas1.jpg',
          'https://qaijzxrvdpdzjvdkxkbk.supabase.co/storage/v1/object/public/sakiniukrautuvupriedai/sniegostumdytuvas2.jpg',
          'https://qaijzxrvdpdzjvdkxkbk.supabase.co/storage/v1/object/public/sakiniukrautuvupriedai/sniegostumdytuvas3.jpg'
        ],
        models: [
          {
            model: 'SB-200',
            specs: [
              {
                label: 'Modelis',
                labelEn: 'Model',
                labelRu: 'Модель',
                value: 'SB-200'
              },
              {
                label: 'Darbinis plotis',
                labelEn: 'Working width',
                labelRu: 'Рабочая ширина',
                value: '2000 mm'
              },
              {
                label: 'Peilio aukštis',
                labelEn: 'Blade height',
                labelRu: 'Высота лезвия',
                value: '525 mm'
              },
              {
                label: 'Svoris',
                labelEn: 'Weight',
                labelRu: 'Вес',
                value: '185 kg'
              },
              {
                label: 'Šoniniai sparnai',
                labelEn: 'Side wings',
                labelRu: 'Боковые крылья',
                value: 'Neįtraukti'
              },
              {
                label: 'Krautuvo masė',
                labelEn: 'Forklift weight',
                labelRu: 'Масса погрузчика',
                value: 'Iki 6 t'
              },
              {
                label: 'Sparnų kampas',
                labelEn: 'Wing angle',
                labelRu: 'Угол крыльев',
                value: '-'
              }
            ]
          },
          {
            model: 'SB-250',
            specs: [
              {
                label: 'Modelis',
                labelEn: 'Model',
                labelRu: 'Модель',
                value: 'SB-250'
              },
              {
                label: 'Darbinis plotis',
                labelEn: 'Working width',
                labelRu: 'Рабочая ширина',
                value: '2500 mm'
              },
              {
                label: 'Peilio aukštis',
                labelEn: 'Blade height',
                labelRu: 'Высота лезвия',
                value: '525 mm'
              },
              {
                label: 'Svoris',
                labelEn: 'Weight',
                labelRu: 'Вес',
                value: '205 kg'
              },
              {
                label: 'Šoniniai sparnai',
                labelEn: 'Side wings',
                labelRu: 'Боковые крылья',
                value: 'Įtraukti'
              },
              {
                label: 'Krautuvo masė',
                labelEn: 'Forklift weight',
                labelRu: 'Масса погрузчика',
                value: 'Iki 6 t'
              },
              {
                label: 'Sparnų kampas',
                labelEn: 'Wing angle',
                labelRu: 'Угол крыльев',
                value: '0–20°'
              }
            ]
          }
        ],
        specsTable: {
          headers: {
            lt: ['Modelis', 'Darbinis plotis', 'Peilio aukštis', 'Svoris', 'Šoniniai sparnai', 'Krautuvo masė', 'Sparnų kampas'],
            en: ['Model', 'Working width', 'Blade height', 'Weight', 'Side wings', 'Forklift weight', 'Wing angle'],
            ru: ['Модель', 'Рабочая ширина', 'Высота лезвия', 'Вес', 'Боковые крылья', 'Масса погрузчика', 'Угол крыльев']
          },
          rows: [
            ['SB-200', '2000 mm', '525 mm', '185 kg', 'Neįtraukti', 'Iki 6 t', '-'],
            ['SB-250', '2500 mm', '525 mm', '205 kg', 'Įtraukti', 'Iki 6 t', '0-20°']
          ]
        },
        specs: [
          {
            label: 'Modelis',
            labelEn: 'Model',
            labelRu: 'Модель',
            value: 'SB-200, SB-250'
          },
          {
            label: 'Darbinis plotis',
            labelEn: 'Working width',
            labelRu: 'Рабочая ширина',
            value: '2000-2500 mm'
          },
          {
            label: 'Peilio aukštis',
            labelEn: 'Blade height',
            labelRu: 'Высота лезвия',
            value: '525 mm'
          },
          {
            label: 'Svoris',
            labelEn: 'Weight',
            labelRu: 'Вес',
            value: '185-205 kg'
          },
          {
            label: 'Krautuvo masė',
            labelEn: 'Forklift weight',
            labelRu: 'Масса погрузчика',
            value: 'Iki 6 t'
          }
        ],
        features: [
          'Didelis valymo plotis',
          'Guminė briaunų apsauga',
          'Lengvai tvirtinamas',
          'Universalus pritaikymas',
          'Tvirta konstrukcija',
          'Greitai keičiamas'
        ],
        featuresEn: [
          'Wide clearing width',
          'Rubber edge protection',
          'Easy mounting',
          'Universal adaptation',
          'Solid construction',
          'Quick change'
        ],
        featuresRu: [
          'Большая ширина уборки',
          'Резиновая защита краев',
          'Легкий монтаж',
          'Универсальная адаптация',
          'Прочная конструкция',
          'Быстрая замена'
        ],
        applications: [
          'Sniego valymas',
          'Prekybos centrų aikštelės',
          'Pramoninės teritorijos',
          'Sandėlių kiemų valymas',
          'Žiemos priežiūra'
        ],
        applicationsEn: [
          'Snow clearing',
          'Shopping center parking lots',
          'Industrial areas',
          'Warehouse yard cleaning',
          'Winter maintenance'
        ],
        applicationsRu: [
          'Уборка снега',
          'Парковки торговых центров',
          'Промышленные территории',
          'Уборка складских дворов',
          'Зимнее обслуживание'
        ],
        materials: ['S355', 'Hardox 450', 'Hardox 500']
      },
      {
        id: 'sakemis-isverciarmas-konteineris',
        slug: 'isverciarmas-konteineris',
        nameLt: 'Išverčiamas konteineris',
        nameEn: 'Tipping Container',
        nameRu: 'Контейнер с опрокидыванием',
        summary: 'Savaiminis išverčiamas konteineris šakiniams krautuvams - automatinis išpylimas be papildomo darbo.',
        summaryEn: 'Self-tipping container for forklifts - automatic discharge without additional work.',
        summaryRu: 'Самоопрокидывающийся контейнер для вилочных погрузчиков - автоматическая разгрузка без дополнительной работы.',
        image: 'https://qaijzxrvdpdzjvdkxkbk.supabase.co/storage/v1/object/public/sakiniukrautuvupriedai/isverciamaskonteineris1.jpg',
        images: [
          'https://qaijzxrvdpdzjvdkxkbk.supabase.co/storage/v1/object/public/sakiniukrautuvupriedai/isverciamaskonteineris1.jpg',
          'https://qaijzxrvdpdzjvdkxkbk.supabase.co/storage/v1/object/public/sakiniukrautuvupriedai/isverciamaskonteineris2.jpg',
          'https://qaijzxrvdpdzjvdkxkbk.supabase.co/storage/v1/object/public/sakiniukrautuvupriedai/isverciamaskonteineris3.jpg'
        ],
        models: [
          {
            model: 'SK-1',
            specs: [
              {
                label: 'Modelis',
                labelEn: 'Model',
                labelRu: 'Модель',
                value: 'SK-1'
              },
              {
                label: 'Plotis',
                labelEn: 'Width',
                labelRu: 'Ширина',
                value: '1550 mm'
              },
              {
                label: 'Aukštis',
                labelEn: 'Height',
                labelRu: 'Высота',
                value: '917 mm'
              },
              {
                label: 'Ilgis',
                labelEn: 'Length',
                labelRu: 'Длина',
                value: '1700 mm'
              },
              {
                label: 'Tūris',
                labelEn: 'Volume',
                labelRu: 'Объем',
                value: '1 m³'
              }
            ]
          },
          {
            model: 'SK-1,5',
            specs: [
              {
                label: 'Modelis',
                labelEn: 'Model',
                labelRu: 'Модель',
                value: 'SK-1,5'
              },
              {
                label: 'Plotis',
                labelEn: 'Width',
                labelRu: 'Ширина',
                value: '1620 mm'
              },
              {
                label: 'Aukštis',
                labelEn: 'Height',
                labelRu: 'Высота',
                value: '1000 mm'
              },
              {
                label: 'Ilgis',
                labelEn: 'Length',
                labelRu: 'Длина',
                value: '1950 mm'
              },
              {
                label: 'Tūris',
                labelEn: 'Volume',
                labelRu: 'Объем',
                value: '1,5 m³'
              }
            ]
          },
          {
            model: 'SK-2',
            specs: [
              {
                label: 'Modelis',
                labelEn: 'Model',
                labelRu: 'Модель',
                value: 'SK-2'
              },
              {
                label: 'Plotis',
                labelEn: 'Width',
                labelRu: 'Ширина',
                value: '1650 mm'
              },
              {
                label: 'Aukštis',
                labelEn: 'Height',
                labelRu: 'Высота',
                value: '1200 mm'
              },
              {
                label: 'Ilgis',
                labelEn: 'Length',
                labelRu: 'Длина',
                value: '1950 mm'
              },
              {
                label: 'Tūris',
                labelEn: 'Volume',
                labelRu: 'Объем',
                value: '2 m³'
              }
            ]
          }
        ],
        features: [
          'Automatinis išvertimas',
          'Saugos užraktas',
          'Lengva tuštinimo sistema',
          'Tvirtinama ant šakių',
          'Kompaktiška konstrukcija',
          'Greitas iškrovimas'
        ],
        featuresEn: [
          'Automatic tipping',
          'Safety lock',
          'Easy emptying system',
          'Fork mounted',
          'Compact design',
          'Quick unloading'
        ],
        featuresRu: [
          'Автоматическое опрокидывание',
          'Предохранительный замок',
          'Легкая система опорожнения',
          'Монтаж на вилы',
          'Компактная конструкция',
          'Быстрая разгрузка'
        ],
        applications: [
          'Atliekų tvarkymas',
          'Gamybos atliekų vežimas',
          'Sandėlių aptarnavimas',
          'Perdirbimo įmonės',
          'Pramoniniai procesai'
        ],
        applicationsEn: [
          'Waste management',
          'Production waste transport',
          'Warehouse service',
          'Recycling facilities',
          'Industrial processes'
        ],
        applicationsRu: [
          'Управление отходами',
          'Транспорт производственных отходов',
          'Обслуживание складов',
          'Перерабатывающие предприятия',
          'Промышленные процессы'
        ],
        materials: ['S355', 'Hardox 450', 'Hardox 500']
      },
      {
        id: 'kausai-sniegui-forklift',
        slug: 'kausai-skirti-lengvoms-medziagoms-sniegui',
        nameLt: 'Kaušai skirti lengvoms medžiagoms - sniegui',
        nameEn: 'Buckets for Light Materials - Snow',
        nameRu: 'Ковши для легких материалов - снега',
        summary: 'Didelio tūrio kaušai šakiniams krautuvams sniegui ir kitoms lengvoms medžiagoms.',
        summaryEn: 'Large volume buckets for forklifts for snow and other light materials.',
        summaryRu: 'Ковши большого объема для вилочных погрузчиков для снега и других легких материалов.',
        image: 'https://qaijzxrvdpdzjvdkxkbk.supabase.co/storage/v1/object/public/sakiniukrautuvupriedai/kausaiskirtilengvomsmedziagoms1.jpg',
        images: [
          'https://qaijzxrvdpdzjvdkxkbk.supabase.co/storage/v1/object/public/sakiniukrautuvupriedai/kausaiskirtilengvomsmedziagoms1.jpg',
          'https://qaijzxrvdpdzjvdkxkbk.supabase.co/storage/v1/object/public/sakiniukrautuvupriedai/kausaiskirtilengvomsmedziagoms2.jpg',
          'https://qaijzxrvdpdzjvdkxkbk.supabase.co/storage/v1/object/public/sakiniukrautuvupriedai/kausaiskirtilengvomsmedziagoms3.jpg'
        ],
        models: [
          {
            model: 'FB-150',
            specs: [
              {
                label: 'Modelis',
                labelEn: 'Model',
                labelRu: 'Модель',
                value: 'FB-150'
              },
              {
                label: 'Plotis',
                labelEn: 'Width',
                labelRu: 'Ширина',
                value: '1500 mm'
              },
              {
                label: 'Aukštis',
                labelEn: 'Height',
                labelRu: 'Высота',
                value: '750 mm'
              },
              {
                label: 'Gylis',
                labelEn: 'Depth',
                labelRu: 'Глубина',
                value: '1500 mm'
              },
              {
                label: 'Tipas',
                labelEn: 'Type',
                labelRu: 'Тип',
                value: 'Mechaninis'
              },
              {
                label: 'Tūris',
                labelEn: 'Volume',
                labelRu: 'Объем',
                value: '1100 ltr'
              },
              {
                label: 'Svoris',
                labelEn: 'Weight',
                labelRu: 'Вес',
                value: '294 kg'
              }
            ]
          },
          {
            model: 'FB-200',
            specs: [
              {
                label: 'Modelis',
                labelEn: 'Model',
                labelRu: 'Модель',
                value: 'FB-200'
              },
              {
                label: 'Plotis',
                labelEn: 'Width',
                labelRu: 'Ширина',
                value: '2000 mm'
              },
              {
                label: 'Aukštis',
                labelEn: 'Height',
                labelRu: 'Высота',
                value: '750 mm'
              },
              {
                label: 'Gylis',
                labelEn: 'Depth',
                labelRu: 'Глубина',
                value: '1500 mm'
              },
              {
                label: 'Tipas',
                labelEn: 'Type',
                labelRu: 'Тип',
                value: 'Mechaninis'
              },
              {
                label: 'Tūris',
                labelEn: 'Volume',
                labelRu: 'Объем',
                value: '1500 ltr'
              },
              {
                label: 'Svoris',
                labelEn: 'Weight',
                labelRu: 'Вес',
                value: '322 kg'
              }
            ]
          }
        ],
        features: [
          'Didelis tūris',
          'Lengva konstrukcija',
          'Optimizuotas sniegui',
          'Tvirtinimas ant šakių',
          'Greitas išpylimas',
          'Sustiprintos briaunos'
        ],
        featuresEn: [
          'Large volume',
          'Lightweight construction',
          'Optimized for snow',
          'Fork mounting',
          'Quick discharge',
          'Reinforced edges'
        ],
        featuresRu: [
          'Большой объем',
          'Легкая конструкция',
          'Оптимизирован для снега',
          'Монтаж на вилы',
          'Быстрая выгрузка',
          'Усиленные края'
        ],
        applications: [
          'Sniego krova',
          'Pašarų krova',
          'Pjuvenų transportavimas',
          'Lengvų medžiagų krova',
          'Žiemos darbai'
        ],
        applicationsEn: [
          'Snow loading',
          'Feed loading',
          'Sawdust transport',
          'Light material handling',
          'Winter work'
        ],
        applicationsRu: [
          'Загрузка снега',
          'Загрузка кормов',
          'Транспорт опилок',
          'Работа с легкими материалами',
          'Зимние работы'
        ],
        materials: ['S355', 'Hardox 450', 'Hardox 500']
      },
      {
        id: 'sakiu-prailgintuvai',
        slug: 'sakiu-prailgintuvai',
        nameLt: 'Šakių prailgintuvai',
        nameEn: 'Fork Extensions',
        nameRu: 'Удлинители вил',
        summary: 'Šakių prailgintuvai padidina šakinio krautuvo šakių ilgį, leidžia gabenti ilgesnes ir sunkesnes krovinius.',
        summaryEn: 'Fork extensions increase the fork length of forklifts, allowing transport of longer and heavier loads.',
        summaryRu: 'Удлинители вил увеличивают длину вил погрузчика, позволяя транспортировать более длинные и тяжелые грузы.',
        image: 'https://qaijzxrvdpdzjvdkxkbk.supabase.co/storage/v1/object/public/sakiniukrautuvupriedai/sakiuprailgintuvai1.jpg',
        images: [
          'https://qaijzxrvdpdzjvdkxkbk.supabase.co/storage/v1/object/public/sakiniukrautuvupriedai/sakiuprailgintuvai1.jpg',
          'https://qaijzxrvdpdzjvdkxkbk.supabase.co/storage/v1/object/public/sakiniukrautuvupriedai/sakiuprailgintuvai2.jpg',
          'https://qaijzxrvdpdzjvdkxkbk.supabase.co/storage/v1/object/public/sakiniukrautuvupriedai/sakiuprailgintuvai3.jpg',
          'https://qaijzxrvdpdzjvdkxkbk.supabase.co/storage/v1/object/public/sakiniukrautuvupriedai/sakiuprailgintuvai4.jpg'
        ],
        models: [
          {
            model: 'FE-1600',
            specs: [
              { label: 'Modelis', labelEn: 'Model', labelRu: 'Модель', value: 'FE-1600' },
              { label: 'Ilgis', labelEn: 'Length', labelRu: 'Длина', value: '1600 mm' },
              { label: 'Plotis', labelEn: 'Width', labelRu: 'Ширина', value: '110 mm' },
              { label: 'Aukštis', labelEn: 'Height', labelRu: 'Высота', value: '45 mm' },
              { label: 'Svoris', labelEn: 'Weight', labelRu: 'Вес', value: '42 kg' }
            ]
          },
          {
            model: 'FE-1800',
            specs: [
              { label: 'Modelis', labelEn: 'Model', labelRu: 'Модель', value: 'FE-1800' },
              { label: 'Ilgis', labelEn: 'Length', labelRu: 'Длина', value: '1800 mm' },
              { label: 'Plotis', labelEn: 'Width', labelRu: 'Ширина', value: '110 mm' },
              { label: 'Aukštis', labelEn: 'Height', labelRu: 'Высота', value: '45 mm' },
              { label: 'Svoris', labelEn: 'Weight', labelRu: 'Вес', value: '48 kg' }
            ]
          },
          {
            model: 'FE-2000',
            specs: [
              { label: 'Modelis', labelEn: 'Model', labelRu: 'Модель', value: 'FE-2000' },
              { label: 'Ilgis', labelEn: 'Length', labelRu: 'Длина', value: '2000 mm' },
              { label: 'Plotis', labelEn: 'Width', labelRu: 'Ширина', value: '110 mm' },
              { label: 'Aukštis', labelEn: 'Height', labelRu: 'Высота', value: '45 mm' },
              { label: 'Svoris', labelEn: 'Weight', labelRu: 'Вес', value: '53 kg' }
            ]
          },
          {
            model: 'FE-2400',
            specs: [
              { label: 'Modelis', labelEn: 'Model', labelRu: 'Модель', value: 'FE-2400' },
              { label: 'Ilgis', labelEn: 'Length', labelRu: 'Длина', value: '2400 mm' },
              { label: 'Plotis', labelEn: 'Width', labelRu: 'Ширина', value: '145 mm' },
              { label: 'Aukštis', labelEn: 'Height', labelRu: 'Высота', value: '65 mm' },
              { label: 'Svoris', labelEn: 'Weight', labelRu: 'Вес', value: '62 kg' }
            ]
          }
        ],
        specs: [
          {
            label: 'Modeliai',
            labelEn: 'Models',
            labelRu: 'Модели',
            value: 'FE-1600, FE-1800, FE-2000, FE-2400'
          },
          {
            label: 'Ilgis',
            labelEn: 'Length',
            labelRu: 'Длина',
            value: '1600-2400 mm'
          },
          {
            label: 'Svoris',
            labelEn: 'Weight',
            labelRu: 'Вес',
            value: '42-62 kg'
          }
        ],
        specsTable: {
          headers: {
            lt: ['Ilgis, mm', 'Plotis, mm', 'Aukštis, mm', 'Svoris, kg'],
            en: ['Length, mm', 'Width, mm', 'Height, mm', 'Weight, kg'],
            ru: ['Длина, мм', 'Ширина, мм', 'Высота, мм', 'Вес, кг']
          },
          rows: {
            lt: [
              ['1600', '110', '45', '42'],
              ['1800', '110', '45', '48'],
              ['2000', '110', '45', '53'],
              ['2400', '145', '65', '62']
            ],
            en: [
              ['1600', '110', '45', '42'],
              ['1800', '110', '45', '48'],
              ['2000', '110', '45', '53'],
              ['2400', '145', '65', '62']
            ],
            ru: [
              ['1600', '110', '45', '42'],
              ['1800', '110', '45', '48'],
              ['2000', '110', '45', '53'],
              ['2400', '145', '65', '62']
            ]
          }
        },
        features: [
          'Padidina šakių ilgį',
          'Stipri plieninė konstrukcija',
          'Lengvas montavimas',
          'Universalus tinkamumas',
          'Saugus fiksavimas',
          'Ilgaamžė konstrukcija'
        ],
        featuresEn: [
          'Increases fork length',
          'Strong steel construction',
          'Easy installation',
          'Universal compatibility',
          'Safe locking',
          'Durable construction'
        ],
        featuresRu: [
          'Увеличивает длину вил',
          'Прочная стальная конструкция',
          'Легкий монтаж',
          'Универсальная совместимость',
          'Безопасная фиксация',
          'Долговечная конструкция'
        ],
        applications: [
          'Ilgų krovinių gabenimas',
          'Padėklų transportavimas',
          'Statybinių medžiagų krova',
          'Sandėlių operacijos',
          'Logistikos darbai'
        ],
        applicationsEn: [
          'Long load transport',
          'Pallet transportation',
          'Construction material handling',
          'Warehouse operations',
          'Logistics work'
        ],
        applicationsRu: [
          'Транспортировка длинных грузов',
          'Транспортировка поддонов',
          'Работа со строительными материалами',
          'Складские операции',
          'Логистические работы'
        ],
        materials: ['S355', 'Hardox 450']
      }
    ]
  },
  {
    id: 'atv-accessories',
    slug: 'atv-priedai',
    titleLt: 'ATV/UTV priedai',
    titleEn: 'ATV/UTV Accessories',
    titleRu: 'Аксессуары для ATV/UTV',
    description: 'Priekabos, barstytuvas ir sniego peiliai ATV/UTV',
    products: [
      {
        id: 'keturacio-priekabele',
        slug: 'keturacio-priekabele-atv',
        nameLt: 'Keturačio priekabėlė (ATV)',
        nameEn: 'ATV Trailer',
        nameRu: 'Прицеп для квадроцикла',
        summary: 'Kompaktiška ir patogi priekabėlė keturačiui. Tvirta konstrukcija ir didelė keliamoji galia įvairiems transportavimo darbams.',
        summaryEn: 'Compact and convenient ATV trailer. Strong construction and high load capacity for various transport tasks.',
        summaryRu: 'Компактный и удобный прицеп для квадроцикла. Прочная конструкция и высокая грузоподъемность для различных транспортных задач.',
        image: 'https://qaijzxrvdpdzjvdkxkbk.supabase.co/storage/v1/object/public/atvpriedai/atvutvketuraciopriekabele.jpg',
        images: [
          'https://qaijzxrvdpdzjvdkxkbk.supabase.co/storage/v1/object/public/atvpriedai/atvutvketuraciopriekabele.jpg',
          'https://qaijzxrvdpdzjvdkxkbk.supabase.co/storage/v1/object/public/atvpriedai/atvutvketuraciopriekabele2.jpg',
          'https://qaijzxrvdpdzjvdkxkbk.supabase.co/storage/v1/object/public/atvpriedai/atvutvketuraciopriekabele3.jpg',
          'https://qaijzxrvdpdzjvdkxkbk.supabase.co/storage/v1/object/public/atvpriedai/atvutvketuraciopriekabele4.jpg',
          'https://qaijzxrvdpdzjvdkxkbk.supabase.co/storage/v1/object/public/atvpriedai/atvutvketuraciopriekabele5.jpg'
        ],
        models: [
          {
            model: 'D-2',
            specs: [
              { label: 'Modelis', labelEn: 'Model', labelRu: 'Модель', value: 'D-2' },
              { label: 'Nominali keliamoji galia', labelEn: 'Nominal capacity', labelRu: 'Номинальная грузоподъемность', value: '750 kg' },
              { label: 'Techninė keliamoji galia', labelEn: 'Technical capacity', labelRu: 'Техническая грузоподъемность', value: '900 kg' },
              { label: 'Savaiminis svoris', labelEn: 'Empty weight', labelRu: 'Собственный вес', value: '210 kg' },
              { label: 'Techninis svoris su ašimi', labelEn: 'Technical weight with axle', labelRu: 'Технический вес с осью', value: '1000 kg' },
              { label: 'Bendroji masė', labelEn: 'Total mass', labelRu: 'Общая масса', value: '900 kg' },
              { label: 'Vertimo kampas', labelEn: 'Dump angle', labelRu: 'Угол опрокидывания', value: '56°' },
              { label: 'Talpa', labelEn: 'Volume', labelRu: 'Объем', value: '0,6 m³' },
              { label: 'Kėbulo ilgis', labelEn: 'Body length', labelRu: 'Длина кузова', value: '1500 mm' },
              { label: 'Kėbulo plotis', labelEn: 'Body width', labelRu: 'Ширина кузова', value: '1000 mm' },
              { label: 'Borto aukštis', labelEn: 'Side height', labelRu: 'Высота борта', value: '400 mm' },
              { label: 'Bendras ilgis', labelEn: 'Total length', labelRu: 'Общая длина', value: '2300 mm' },
              { label: 'Ašių skaičius', labelEn: 'Number of axles', labelRu: 'Количество осей', value: '2' },
              { label: 'Stabdžiai', labelEn: 'Brakes', labelRu: 'Тормоза', value: 'nėra' },
              { label: 'Važiavimo greitis', labelEn: 'Driving speed', labelRu: 'Скорость движения', value: '25 km/h' }
            ]
          },
          {
            model: 'D-3',
            specs: [
              { label: 'Modelis', labelEn: 'Model', labelRu: 'Модель', value: 'D-3' },
              { label: 'Nominali keliamoji galia', labelEn: 'Nominal capacity', labelRu: 'Номинальная грузоподъемность', value: '750 kg' },
              { label: 'Techninė keliamoji galia', labelEn: 'Technical capacity', labelRu: 'Техническая грузоподъемность', value: '900 kg' },
              { label: 'Savaiminis svoris', labelEn: 'Empty weight', labelRu: 'Собственный вес', value: '250 kg' },
              { label: 'Techninis svoris su ašimi', labelEn: 'Technical weight with axle', labelRu: 'Технический вес с осью', value: '1000 kg' },
              { label: 'Bendroji masė', labelEn: 'Total mass', labelRu: 'Общая масса', value: '960 kg' },
              { label: 'Vertimo kampas', labelEn: 'Dump angle', labelRu: 'Угол опрокидывания', value: '48°' },
              { label: 'Talpa', labelEn: 'Volume', labelRu: 'Объем', value: '0,82 m³' },
              { label: 'Kėbulo ilgis', labelEn: 'Body length', labelRu: 'Длина кузова', value: '1800 mm' },
              { label: 'Kėbulo plotis', labelEn: 'Body width', labelRu: 'Ширина кузова', value: '1200 mm' },
              { label: 'Borto aukštis', labelEn: 'Side height', labelRu: 'Высота борта', value: '400 mm' },
              { label: 'Bendras ilgis', labelEn: 'Total length', labelRu: 'Общая длина', value: '2800 mm' },
              { label: 'Ašių skaičius', labelEn: 'Number of axles', labelRu: 'Количество осей', value: '2' },
              { label: 'Stabdžiai', labelEn: 'Brakes', labelRu: 'Тормоза', value: 'nėra' },
              { label: 'Važiavimo greitis', labelEn: 'Driving speed', labelRu: 'Скорость движения', value: '25 km/h' }
            ]
          }
        ],
        features: [
          'Kompaktiškas dizainas',
          'Didelė keliamoji galia',
          'Lengvai valdomas',
          'Tvirta konstrukcija',
          'Universalus tvirtinimas'
        ],
        featuresEn: [
          'Compact design',
          'High load capacity',
          'Easy to handle',
          'Strong construction',
          'Universal mounting'
        ],
        featuresRu: [
          'Компактный дизайн',
          'Высокая грузоподъемность',
          'Легкость в управлении',
          'Прочная конструкция',
          'Универсальное крепление'
        ],
        applications: [
          'Miško darbai',
          'Žemės ūkio darbai',
          'Krovinių transportavimas',
          'Žvyro ir smėlio vežimas'
        ],
        applicationsEn: [
          'Forestry work',
          'Agricultural work',
          'Cargo transport',
          'Gravel and sand hauling'
        ],
        applicationsRu: [
          'Лесные работы',
          'Сельскохозяйственные работы',
          'Транспортировка грузов',
          'Перевозка гравия и песка'
        ],
        materials: ['S355', 'Hardox 450', 'Hardox 500']
      },
      {
        id: 'atv-utv-miskovezis-2in1',
        slug: 'atv-utv-priekabele-miskovezis-2-in-1',
        nameLt: 'ATV/UTV priekabėlė - miškovežis 2 in 1',
        nameEn: 'ATV/UTV Trailer - Forestry 2 in 1',
        nameRu: 'Прицеп ATV/UTV - лесовоз 2 в 1',
        summary: 'Daugiafunkcė priekabėlė su miškovežio funkcija. 2 in 1 sprendimas: tinka tiek rąstų, tiek kitų krovinių transportavimui.',
        summaryEn: 'Multifunctional trailer with forestry function. 2 in 1 solution: suitable for both log and other cargo transport.',
        summaryRu: 'Многофункциональный прицеп с функцией лесовоза. Решение 2 в 1: подходит как для транспортировки бревен, так и других грузов.',
        image: 'https://qaijzxrvdpdzjvdkxkbk.supabase.co/storage/v1/object/public/atvpriedai/atvutvpriekabelemiskovezis2in1.jpg',
        images: [
          'https://qaijzxrvdpdzjvdkxkbk.supabase.co/storage/v1/object/public/atvpriedai/atvutvpriekabelemiskovezis2in1.jpg',
          'https://qaijzxrvdpdzjvdkxkbk.supabase.co/storage/v1/object/public/atvpriedai/atvutvpriekabelemiskovezis2in12.jpg',
          'https://qaijzxrvdpdzjvdkxkbk.supabase.co/storage/v1/object/public/atvpriedai/atvutvpriekabelemiskovezis2in13.jpg',
          'https://qaijzxrvdpdzjvdkxkbk.supabase.co/storage/v1/object/public/atvpriedai/atvutvpriekabelemiskovezis2in14.jpg',
          'https://qaijzxrvdpdzjvdkxkbk.supabase.co/storage/v1/object/public/atvpriedai/atvutvpriekabelemiskovezis2in15.jpg',
          'https://qaijzxrvdpdzjvdkxkbk.supabase.co/storage/v1/object/public/atvpriedai/atvutvpriekabelemiskovezis2in16.jpg'
        ],
        models: [
          {
            model: 'MT-2B',
            specs: [
              { label: 'Modelis', labelEn: 'Model', labelRu: 'Модель', value: 'MT-2B' },
              { label: 'Techninė keliamoji galia', labelEn: 'Technical capacity', labelRu: 'Техническая грузоподъемность', value: '900 kg' },
              { label: 'Priekabos svoris su kėbulu', labelEn: 'Trailer weight with body', labelRu: 'Вес прицепа с кузовом', value: '320 kg' },
              { label: 'Bendroji masė', labelEn: 'Total mass', labelRu: 'Общая масса', value: '900 kg' },
              { label: 'Vertimo kampas', labelEn: 'Dump angle', labelRu: 'Угол опрокидывания', value: '37°' },
              { label: 'Talpa', labelEn: 'Volume', labelRu: 'Объем', value: '0,72 m³' },
              { label: 'Kėbulo ilgis', labelEn: 'Body length', labelRu: 'Длина кузова', value: '2037 mm' },
              { label: 'Kėbulo plotis', labelEn: 'Body width', labelRu: 'Ширина кузова', value: '1070 mm' },
              { label: 'Borto aukštis', labelEn: 'Side height', labelRu: 'Высота борта', value: '458 mm' },
              { label: 'Bendras ilgis', labelEn: 'Total length', labelRu: 'Общая длина', value: '2850 mm' },
              { label: 'Ašių skaičius', labelEn: 'Number of axles', labelRu: 'Количество осей', value: '2' },
              { label: 'Stabdžiai', labelEn: 'Brakes', labelRu: 'Тормоза', value: 'nėra' },
              { label: 'Važiavimo greitis', labelEn: 'Driving speed', labelRu: 'Скорость движения', value: '25 km/h' }
            ]
          }
        ],
        features: [
          '2 in 1 funkcionalumas',
          'Miškovežio kranai',
          'Sustiprintos stovos',
          'Didelė keliamoji galia',
          'Universalus pritaikymas'
        ],
        featuresEn: [
          '2 in 1 functionality',
          'Forestry cranes',
          'Reinforced posts',
          'High load capacity',
          'Universal application'
        ],
        featuresRu: [
          'Функциональность 2 в 1',
          'Лесовозные краны',
          'Усиленные стойки',
          'Высокая грузоподъемность',
          'Универсальное применение'
        ],
        applications: [
          'Rąstų transportavimas',
          'Malkų vežimas',
          'Miško darbai',
          'Universalus transportavimas'
        ],
        applicationsEn: [
          'Log transport',
          'Firewood hauling',
          'Forestry work',
          'Universal transport'
        ],
        applicationsRu: [
          'Транспортировка бревен',
          'Перевозка дров',
          'Лесные работы',
          'Универсальная транспортировка'
        ],
        materials: ['S355', 'Hardox 450', 'Hardox 500']
      },
      {
        id: 'atv-utv-tempiamas-barstytuvas',
        slug: 'atv-utv-tempiamas-barstytuvas',
        nameLt: 'ATV/UTV tempiamas barstytuvas',
        nameEn: 'ATV/UTV Towed Spreader',
        nameRu: 'Буксируемый разбрасыватель для ATV/UTV',
        summary: 'Efektyvus tempiamas barstytuvas žvyrui, smėliui ir druskos mišiniui. Idealus žiemos kelių priežiūrai ir įvažiavimų valymui.',
        summaryEn: 'Efficient towed spreader for gravel, sand and salt mixture. Ideal for winter road maintenance and driveway clearing.',
        summaryRu: 'Эффективный буксируемый разбрасыватель для гравия, песка и соляной смеси. Идеально подходит для зимнего обслуживания дорог и очистки подъездных путей.',
        image: 'https://qaijzxrvdpdzjvdkxkbk.supabase.co/storage/v1/object/public/atvpriedai/atvutvtempiamasbarstytuvas.jpg',
        images: [
          'https://qaijzxrvdpdzjvdkxkbk.supabase.co/storage/v1/object/public/atvpriedai/atvutvtempiamasbarstytuvas.jpg',
          'https://qaijzxrvdpdzjvdkxkbk.supabase.co/storage/v1/object/public/atvpriedai/atvutvtempiamasbarstytuvas2.jpg',
          'https://qaijzxrvdpdzjvdkxkbk.supabase.co/storage/v1/object/public/atvpriedai/atvutvtempiamasbarstytuvas3.jpg',
          'https://qaijzxrvdpdzjvdkxkbk.supabase.co/storage/v1/object/public/atvpriedai/atvutvtempiamasbarstytuvas4.jpg',
          'https://qaijzxrvdpdzjvdkxkbk.supabase.co/storage/v1/object/public/atvpriedai/atvutvtempiamasbarstytuvas5.jpg',
          'https://qaijzxrvdpdzjvdkxkbk.supabase.co/storage/v1/object/public/atvpriedai/atvutvtempiamasbarstytuvas6.jpg'
        ],
        models: [
          {
            model: 'SP-100',
            specs: [
              { label: 'Modelis', labelEn: 'Model', labelRu: 'Модель', value: 'SP-100' },
              { label: 'Darbinis plotis', labelEn: 'Working width', labelRu: 'Рабочая ширина', value: '1000 mm' },
              { label: 'Aukštis', labelEn: 'Height', labelRu: 'Высота', value: '730 mm' },
              { label: 'Plotis', labelEn: 'Width', labelRu: 'Ширина', value: '1390 mm' },
              { label: 'Tūris', labelEn: 'Volume', labelRu: 'Объем', value: '290 l' },
              { label: 'Svoris', labelEn: 'Weight', labelRu: 'Вес', value: '90 kg' },
              { label: 'Ratai', labelEn: 'Wheels', labelRu: 'Колеса', value: "4.00-8''" }
            ]
          }
        ],
        features: [
          'Tempiamas dizainas',
          'Reguliuojamas srautas',
          'Didelė talpa',
          'Patogus pripildymas',
          'Tvirta konstrukcija'
        ],
        featuresEn: [
          'Towed design',
          'Adjustable flow',
          'Large capacity',
          'Easy filling',
          'Strong construction'
        ],
        featuresRu: [
          'Буксируемая конструкция',
          'Регулируемый поток',
          'Большая вместимость',
          'Удобное наполнение',
          'Прочная конструкция'
        ],
        applications: [
          'Žiemos kelių priežiūra',
          'Smėlio barstymas',
          'Druskos barstymas',
          'Įvažiavimų valymas',
          'Privažiavimų priežiūra'
        ],
        applicationsEn: [
          'Winter road maintenance',
          'Sand spreading',
          'Salt spreading',
          'Driveway clearing',
          'Access road maintenance'
        ],
        applicationsRu: [
          'Зимнее обслуживание дорог',
          'Разбрасывание песка',
          'Разбрасывание соли',
          'Очистка подъездных путей',
          'Обслуживание подъездных дорог'
        ],
        materials: ['S355', 'Hardox 450', 'Hardox 500']
      }
    ]
  },
  {
    id: 'peat',
    slug: 'durpyno-technika',
    titleLt: 'Durpyno technika ir priedai',
    titleEn: 'Peat Equipment and Accessories',
    titleRu: 'Торфяное оборудование и аксессуары',
    description: 'Specializuotos priekabos durpių ir lengvų medžiagų transportavimui',
    products: [
      {
        id: 'greiferiniai-kausai',
        slug: 'greiferiniai-kausai',
        nameLt: 'Greiferinis kaušas - sietinis',
        nameEn: 'Clamshell Bucket - Screening',
        nameRu: 'Грейферный ковш - просеивающий',
        summary: 'Patvarūs greiferiniai kaušai efektyviam medžiagų krovimui. Idealūs durpėms, kompostui ir kitioms birioms medžiagoms.',
        summaryEn: 'Durable clamshell buckets for efficient material handling. Ideal for peat, compost and other loose materials.',
        summaryRu: 'Прочные грейферные ковши для эффективной работы с материалами. Идеально подходят для торфа, компоста и других сыпучих материалов.',
        image: 'https://qaijzxrvdpdzjvdkxkbk.supabase.co/storage/v1/object/public/durpynotechnikairpriedai/greiferiniskausassietinis1.jpg',
        images: [
          'https://qaijzxrvdpdzjvdkxkbk.supabase.co/storage/v1/object/public/durpynotechnikairpriedai/greiferiniskausassietinis1.jpg',
          'https://qaijzxrvdpdzjvdkxkbk.supabase.co/storage/v1/object/public/durpynotechnikairpriedai/greiferiniskausassietinis2.jpg',
          'https://qaijzxrvdpdzjvdkxkbk.supabase.co/storage/v1/object/public/durpynotechnikairpriedai/greiferiniskausassietinis3.jpg',
          'https://qaijzxrvdpdzjvdkxkbk.supabase.co/storage/v1/object/public/durpynotechnikairpriedai/greiferiniskausassietinis4.jpg',
          'https://qaijzxrvdpdzjvdkxkbk.supabase.co/storage/v1/object/public/durpynotechnikairpriedai/greiferiniskausassietinis5.jpg',
          'https://qaijzxrvdpdzjvdkxkbk.supabase.co/storage/v1/object/public/durpynotechnikairpriedai/greiferiniskausassietinis6.jpg'
        ],
        models: [
          { model: 'CBS-180', specs: [{ label: 'Modelis', labelEn: 'Model', labelRu: 'Модель', value: 'CBS-180' }, { label: 'Talpa, l', labelEn: 'Volume, l', labelRu: 'Объем, л', value: '1500' }, { label: 'Gylis, mm', labelEn: 'Depth, mm', labelRu: 'Глубина, мм', value: '1100' }, { label: 'Plotis, mm', labelEn: 'Width, mm', labelRu: 'Ширина, мм', value: '1800' }, { label: 'Aukštis, mm', labelEn: 'Height, mm', labelRu: 'Высота, мм', value: '1200' }, { label: 'Aukštis iki plokštės viršaus, mm', labelEn: 'Height to plate top, mm', labelRu: 'Высота до верха пластины, мм', value: '2020' }] },
          { model: 'CBS-200', specs: [{ label: 'Modelis', labelEn: 'Model', labelRu: 'Модель', value: 'CBS-200' }, { label: 'Talpa, l', labelEn: 'Volume, l', labelRu: 'Объем, л', value: '1700' }, { label: 'Gylis, mm', labelEn: 'Depth, mm', labelRu: 'Глубина, мм', value: '1100' }, { label: 'Plotis, mm', labelEn: 'Width, mm', labelRu: 'Ширина, мм', value: '2000' }, { label: 'Aukštis, mm', labelEn: 'Height, mm', labelRu: 'Высота, мм', value: '1200' }, { label: 'Aukštis iki plokštės viršaus, mm', labelEn: 'Height to plate top, mm', labelRu: 'Высота до верха пластины, мм', value: '2020' }] },
          { model: 'CBS-180C', specs: [{ label: 'Modelis', labelEn: 'Model', labelRu: 'Модель', value: 'CBS-180C' }, { label: 'Talpa, l', labelEn: 'Volume, l', labelRu: 'Объем, л', value: '1200' }, { label: 'Gylis, mm', labelEn: 'Depth, mm', labelRu: 'Глубина, мм', value: '800' }, { label: 'Plotis, mm', labelEn: 'Width, mm', labelRu: 'Ширина, мм', value: '1800' }, { label: 'Aukštis, mm', labelEn: 'Height, mm', labelRu: 'Высота, мм', value: '1100' }, { label: 'Aukštis iki plokštės viršaus, mm', labelEn: 'Height to plate top, mm', labelRu: 'Высота до верха пластины, мм', value: '2600' }] }
        ],
        features: [
          'Hidraulinis valdymas',
          'Didelė talpa',
          'Hardox plienas',
          'Universalus tvirtinimas'
        ],
        featuresEn: [
          'Hydraulic control',
          'Large capacity',
          'Hardox steel',
          'Universal mounting'
        ],
        featuresRu: [
          'Гидравлическое управление',
          'Большая вместимость',
          'Сталь Hardox',
          'Универсальное крепление'
        ],
        materials: ['S355', 'Hardox 450', 'Hardox 500']
      },
      {
        id: 'eskavatoriaus-greblys',
        slug: 'eskavatoriaus-greblys',
        nameLt: 'Ekskavatoriaus grėblys',
        nameEn: 'Excavator rake',
        nameRu: 'Грабли для экскаватора',
        summary: 'Universalus grėblys žemės valymo ir rūšiavimo darbams. Efektyvus akmenų, šaknų ir šiukšlių šalinimas.',
        summaryEn: 'Universal rake for land clearing and sorting work. Efficient removal of stones, roots and debris.',
        summaryRu: 'Универсальные грабли для расчистки и сортировки земли. Эффективное удаление камней, корней и мусора.',
        image: 'https://qaijzxrvdpdzjvdkxkbk.supabase.co/storage/v1/object/public/durpynotechnikairpriedai/ekskavatoriausgreblys1.jpg',
        images: [
          'https://qaijzxrvdpdzjvdkxkbk.supabase.co/storage/v1/object/public/durpynotechnikairpriedai/ekskavatoriausgreblys1.jpg',
          'https://qaijzxrvdpdzjvdkxkbk.supabase.co/storage/v1/object/public/durpynotechnikairpriedai/ekskavatoriausgreblys2.jpg',
          'https://qaijzxrvdpdzjvdkxkbk.supabase.co/storage/v1/object/public/durpynotechnikairpriedai/ekskavatoriausgreblys3.jpg',
          'https://qaijzxrvdpdzjvdkxkbk.supabase.co/storage/v1/object/public/durpynotechnikairpriedai/ekskavatoriausgreblys4.jpg',
          'https://qaijzxrvdpdzjvdkxkbk.supabase.co/storage/v1/object/public/durpynotechnikairpriedai/ekskavatoriausgreblys5.jpg',
          'https://qaijzxrvdpdzjvdkxkbk.supabase.co/storage/v1/object/public/durpynotechnikairpriedai/ekskavatoriausgreblys6.jpg'
        ],
        models: [
          {
            model: 'R-300',
            specs: [
              { label: 'Modelis', labelEn: 'Model', labelRu: 'Модель', value: 'R-300' },
              { label: 'Plotis, mm', labelEn: 'Width, mm', labelRu: 'Ширина, мм', value: '3000' },
              { label: 'Gylis, mm', labelEn: 'Depth, mm', labelRu: 'Глубина, мм', value: '878' },
              { label: 'Aukštis, mm', labelEn: 'Height, mm', labelRu: 'Высота, мм', value: '460' },
              { label: 'Svoris, kg', labelEn: 'Weight, kg', labelRu: 'Масса, кг', value: '420' },
              { label: 'Nagai / dantys, vnt.', labelEn: 'Claws / teeth, pcs', labelRu: 'Когти / зубья, шт.', value: '11' },
              { label: 'Tinkama mašinos masė, t', labelEn: 'Suitable machine weight, t', labelRu: 'Подходящая масса машины, т', value: '16–20' }
            ]
          },
          {
            model: 'R-2000',
            specs: [
              { label: 'Modelis', labelEn: 'Model', labelRu: 'Модель', value: 'R-2000' },
              { label: 'Plotis, mm', labelEn: 'Width, mm', labelRu: 'Ширина, мм', value: '2000' },
              { label: 'Gylis, mm', labelEn: 'Depth, mm', labelRu: 'Глубина, мм', value: '1107' },
              { label: 'Aukštis, mm', labelEn: 'Height, mm', labelRu: 'Высота, мм', value: '520' },
              { label: 'Svoris, kg', labelEn: 'Weight, kg', labelRu: 'Масса, кг', value: '640' },
              { label: 'Nagai / dantys, vnt.', labelEn: 'Claws / teeth, pcs', labelRu: 'Когти / зубья, шт.', value: '6' },
              { label: 'Tinkama mašinos masė, t', labelEn: 'Suitable machine weight, t', labelRu: 'Подходящая масса машины, т', value: '16–22' }
            ]
          }
        ],
        features: [
          'Pralaidus dizainas',
          'Tvirtos dantys',
          'Universalus tvirtinimas',
          'Ilgaamžė konstrukcija'
        ],
        featuresEn: [
          'Open design',
          'Strong teeth',
          'Universal mounting',
          'Durable construction'
        ],
        featuresRu: [
          'Открытый дизайн',
          'Прочные зубья',
          'Универсальное крепление',
          'Долговечная конструкция'
        ],
        materials: ['S355', 'Hardox 450', 'Hardox 500']
      },
      {
        id: 'universalus-griebtuvas',
        slug: 'universalus-griebtuvas-eskavatoriams',
        nameLt: 'Universalus Hardox griebtuvas ekskavatoriams',
        nameEn: 'Universal Hardox Grab for Excavators',
        nameRu: 'Универсальный Hardox грейфер для экскаваторов',
        summary: 'Daugiafunkcinis griebtuvas įvairiems medžiagų krovimo darbams. Patikima hidraulinė sistema ir ilgas tarnavimo laikas.',
        summaryEn: 'Multifunctional grab for various material handling tasks. Reliable hydraulic system and long service life.',
        summaryRu: 'Многофункциональный грейфер для различных работ с материалами. Надежная гидравлическая система и длительный срок службы.',
        image: 'https://qaijzxrvdpdzjvdkxkbk.supabase.co/storage/v1/object/public/durpynotechnikairpriedai/universalushardoxgriebtuvasekskavatoriams1.jpg',
        images: [
          'https://qaijzxrvdpdzjvdkxkbk.supabase.co/storage/v1/object/public/durpynotechnikairpriedai/universalushardoxgriebtuvasekskavatoriams1.jpg',
          'https://qaijzxrvdpdzjvdkxkbk.supabase.co/storage/v1/object/public/durpynotechnikairpriedai/universalushardoxgriebtuvasekskavatoriams2.jpg',
          'https://qaijzxrvdpdzjvdkxkbk.supabase.co/storage/v1/object/public/durpynotechnikairpriedai/universalushardoxgriebtuvasekskavatoriams3.jpg',
          'https://qaijzxrvdpdzjvdkxkbk.supabase.co/storage/v1/object/public/durpynotechnikairpriedai/universalushardoxgriebtuvasekskavatoriams4.jpg',
          'https://qaijzxrvdpdzjvdkxkbk.supabase.co/storage/v1/object/public/durpynotechnikairpriedai/universalushardoxgriebtuvasekskavatoriams5.jpg'
        ],
        models: [
          {
            model: 'G 22-660/5',
            specs: [
              { label: 'Modelis', labelEn: 'Model', labelRu: 'Модель', value: 'G 22-660/5' },
              { label: 'Bar', labelEn: 'Bar', labelRu: 'Бар', value: '250' },
              { label: 'Atviro kaušo plotis', labelEn: 'Open bucket width', labelRu: 'Ширина открытого ковша', value: '1020 mm' },
              { label: 'Aukštis', labelEn: 'Height', labelRu: 'Высота', value: '870 mm' },
              { label: 'Plotis', labelEn: 'Width', labelRu: 'Ширина', value: '620 mm' },
              { label: 'Svoris', labelEn: 'Weight', labelRu: 'Вес', value: '420 kg' },
              { label: 'Ekskavatoriaus svoris', labelEn: 'Excavator weight', labelRu: 'Вес экскаватора', value: '6–10 t' }
            ]
          },
          {
            model: 'G 28-660/5',
            specs: [
              { label: 'Modelis', labelEn: 'Model', labelRu: 'Модель', value: 'G 28-660/5' },
              { label: 'Bar', labelEn: 'Bar', labelRu: 'Бар', value: '250' },
              { label: 'Atviro kaušo plotis', labelEn: 'Open bucket width', labelRu: 'Ширина открытого ковша', value: '1020 mm' },
              { label: 'Aukštis', labelEn: 'Height', labelRu: 'Высота', value: '870 mm' },
              { label: 'Plotis', labelEn: 'Width', labelRu: 'Ширина', value: '620 mm' },
              { label: 'Svoris', labelEn: 'Weight', labelRu: 'Вес', value: '450 kg' },
              { label: 'Ekskavatoriaus svoris', labelEn: 'Excavator weight', labelRu: 'Вес экскаватора', value: '7–12 t' }
            ]
          },
          {
            model: 'G 28-630/5',
            specs: [
              { label: 'Modelis', labelEn: 'Model', labelRu: 'Модель', value: 'G 28-630/5' },
              { label: 'Bar', labelEn: 'Bar', labelRu: 'Бар', value: '300' },
              { label: 'Atviro kaušo plotis', labelEn: 'Open bucket width', labelRu: 'Ширина открытого ковша', value: '1450 mm' },
              { label: 'Aukštis', labelEn: 'Height', labelRu: 'Высота', value: '783 mm' },
              { label: 'Plotis', labelEn: 'Width', labelRu: 'Ширина', value: '622 mm' },
              { label: 'Svoris', labelEn: 'Weight', labelRu: 'Вес', value: '490 kg' },
              { label: 'Ekskavatoriaus svoris', labelEn: 'Excavator weight', labelRu: 'Вес экскаватора', value: '12–18 t' }
            ]
          },
          {
            model: 'G 28-750/7',
            specs: [
              { label: 'Modelis', labelEn: 'Model', labelRu: 'Модель', value: 'G 28-750/7' },
              { label: 'Bar', labelEn: 'Bar', labelRu: 'Бар', value: '300' },
              { label: 'Atviro kaušo plotis', labelEn: 'Open bucket width', labelRu: 'Ширина открытого ковша', value: '1524 mm' },
              { label: 'Aukštis', labelEn: 'Height', labelRu: 'Высота', value: '805 mm' },
              { label: 'Plotis', labelEn: 'Width', labelRu: 'Ширина', value: '750 mm' },
              { label: 'Svoris', labelEn: 'Weight', labelRu: 'Вес', value: '570 kg' },
              { label: 'Ekskavatoriaus svoris', labelEn: 'Excavator weight', labelRu: 'Вес экскаватора', value: '16–24 t' }
            ]
          },
          {
            model: 'G 28-1000/9',
            specs: [
              { label: 'Modelis', labelEn: 'Model', labelRu: 'Модель', value: 'G 28-1000/9' },
              { label: 'Bar', labelEn: 'Bar', labelRu: 'Бар', value: '300' },
              { label: 'Atviro kaušo plotis', labelEn: 'Open bucket width', labelRu: 'Ширина открытого ковша', value: '1524 mm' },
              { label: 'Aukštis', labelEn: 'Height', labelRu: 'Высота', value: '805 mm' },
              { label: 'Plotis', labelEn: 'Width', labelRu: 'Ширина', value: '1024 mm' },
              { label: 'Svoris', labelEn: 'Weight', labelRu: 'Вес', value: '650 kg' },
              { label: 'Ekskavatoriaus svoris', labelEn: 'Excavator weight', labelRu: 'Вес экскаватора', value: '16–24 t' }
            ]
          }
        ],
        features: [
          'Hidraulinis valdymas',
          'Didelė griebimo jėga',
          'Universalus pritaikymas',
          'Hardox plieno konstrukcija'
        ],
        featuresEn: [
          'Hydraulic control',
          'High gripping force',
          'Universal application',
          'Hardox steel construction'
        ],
        featuresRu: [
          'Гидравлическое управление',
          'Высокая сила захвата',
          'Универсальное применение',
          'Конструкция из стали Hardox'
        ],
        materials: ['S355', 'Hardox 450', 'Hardox 500']
      },
      {
        id: 'trapeciniai-kausai',
        slug: 'trapeciniai-kausai',
        nameLt: 'Trapecinis Kaušas',
        nameEn: 'Trapezoidal Bucket',
        nameRu: 'Трапециевидный ковш',
        summary: 'Specialios formos kaušai optimaliam medžiagų pasiskirstymui. Puikiai tinka durpių ir lengvų medžiagų transportavimui.',
        summaryEn: 'Specially shaped buckets for optimal material distribution. Perfect for peat and light material transport.',
        summaryRu: 'Ковши специальной формы для оптимального распределения материалов. Идеально подходят для транспортировки торфа и легких материалов.',
        image: 'https://qaijzxrvdpdzjvdkxkbk.supabase.co/storage/v1/object/public/durpynotechnikairpriedai/trapeciniskausas1.jpg',
        images: [
          'https://qaijzxrvdpdzjvdkxkbk.supabase.co/storage/v1/object/public/durpynotechnikairpriedai/trapeciniskausas1.jpg',
          'https://qaijzxrvdpdzjvdkxkbk.supabase.co/storage/v1/object/public/durpynotechnikairpriedai/trapeciniskausas2.jpg',
          'https://qaijzxrvdpdzjvdkxkbk.supabase.co/storage/v1/object/public/durpynotechnikairpriedai/trapeciniskausas3.jpg',
          'https://qaijzxrvdpdzjvdkxkbk.supabase.co/storage/v1/object/public/durpynotechnikairpriedai/trapeciniskausas4.jpg',
          'https://qaijzxrvdpdzjvdkxkbk.supabase.co/storage/v1/object/public/durpynotechnikairpriedai/trapeciniskausas5.jpg'
        ],
        models: [
          {
            model: 'SV-14',
            specs: [
              { label: 'Modelis', labelEn: 'Model', labelRu: 'Модель', value: 'SV-14' },
              { label: 'Plotis viršuje / apačioje', labelEn: 'Width top / bottom', labelRu: 'Ширина верх / низ', value: '1400 / 300 mm' },
              { label: 'Talpa', labelEn: 'Capacity', labelRu: 'Вместимость', value: '240 l' },
              { label: 'Svoris', labelEn: 'Weight', labelRu: 'Вес', value: '210 kg' },
              { label: 'Tinkama mašinos masė', labelEn: 'Suitable machine mass', labelRu: 'Подходящая масса машины', value: '2–6 t' }
            ]
          },
          {
            model: 'SV-13',
            specs: [
              { label: 'Modelis', labelEn: 'Model', labelRu: 'Модель', value: 'SV-13' },
              { label: 'Plotis viršuje / apačioje', labelEn: 'Width top / bottom', labelRu: 'Ширина верх / низ', value: '1300 / 300 mm' },
              { label: 'Talpa', labelEn: 'Capacity', labelRu: 'Вместимость', value: '370 l' },
              { label: 'Svoris', labelEn: 'Weight', labelRu: 'Вес', value: '300 kg' },
              { label: 'Tinkama mašinos masė', labelEn: 'Suitable machine mass', labelRu: 'Подходящая масса машины', value: '5–12 t' }
            ]
          },
          {
            model: 'SV-17',
            specs: [
              { label: 'Modelis', labelEn: 'Model', labelRu: 'Модель', value: 'SV-17' },
              { label: 'Plotis viršuje / apačioje', labelEn: 'Width top / bottom', labelRu: 'Ширина верх / низ', value: '1700 / 300 mm' },
              { label: 'Talpa', labelEn: 'Capacity', labelRu: 'Вместимость', value: '400 l' },
              { label: 'Svoris', labelEn: 'Weight', labelRu: 'Вес', value: '340 kg' },
              { label: 'Tinkama mašinos masė', labelEn: 'Suitable machine mass', labelRu: 'Подходящая масса машины', value: '5–12 t' }
            ]
          },
          {
            model: 'SV-175',
            specs: [
              { label: 'Modelis', labelEn: 'Model', labelRu: 'Модель', value: 'SV-175' },
              { label: 'Plotis viršuje / apačioje', labelEn: 'Width top / bottom', labelRu: 'Ширина верх / низ', value: '1750 / 300 mm' },
              { label: 'Talpa', labelEn: 'Capacity', labelRu: 'Вместимость', value: '500 l' },
              { label: 'Svoris', labelEn: 'Weight', labelRu: 'Вес', value: '400 kg' },
              { label: 'Tinkama mašinos masė', labelEn: 'Suitable machine mass', labelRu: 'Подходящая масса машины', value: '13–18 t' }
            ]
          },
          {
            model: 'SV-13H',
            specs: [
              { label: 'Modelis', labelEn: 'Model', labelRu: 'Модель', value: 'SV-13H' },
              { label: 'Plotis viršuje / apačioje', labelEn: 'Width top / bottom', labelRu: 'Ширина верх / низ', value: '1300 / 300H mm' },
              { label: 'Talpa', labelEn: 'Capacity', labelRu: 'Вместимость', value: '370 l' },
              { label: 'Svoris', labelEn: 'Weight', labelRu: 'Вес', value: '450 kg' },
              { label: 'Tinkama mašinos masė', labelEn: 'Suitable machine mass', labelRu: 'Подходящая масса машины', value: '13–18 t' }
            ]
          }
        ],
        features: [
          'Trapecinio profilio forma',
          'Optimali talpa',
          'Stipri konstrukcija',
          'Lengvas tuštinimas'
        ],
        featuresEn: [
          'Trapezoidal profile shape',
          'Optimal capacity',
          'Strong construction',
          'Easy emptying'
        ],
        featuresRu: [
          'Трапециевидная форма профиля',
          'Оптимальная вместимость',
          'Прочная конструкция',
          'Легкое опорожнение'
        ],
        materials: ['S355', 'Hardox 450', 'Hardox 500']
      },
      {
        id: 'kasimo-kausai',
        slug: 'kasimo-kausai',
        nameLt: 'Kasimo kaušas',
        nameEn: 'Digging Bucket',
        nameRu: 'Копающий ковш',
        summary: 'Profesionalūs kasimo kaušai įvairiems žemės darbams. Tvirti dantys ir sustiprintos briaunos didesniam efektyvumui.',
        summaryEn: 'Professional digging buckets for various earthworks. Strong teeth and reinforced edges for greater efficiency.',
        summaryRu: 'Профессиональные копающие ковши для различных земляных работ. Прочные зубья и усиленные края для большей эффективности.',
        image: 'https://qaijzxrvdpdzjvdkxkbk.supabase.co/storage/v1/object/public/durpynotechnikairpriedai/kasimokausas1.jpg',
        images: [
          'https://qaijzxrvdpdzjvdkxkbk.supabase.co/storage/v1/object/public/durpynotechnikairpriedai/kasimokausas1.jpg',
          'https://qaijzxrvdpdzjvdkxkbk.supabase.co/storage/v1/object/public/durpynotechnikairpriedai/kasimokausas2.jpg',
          'https://qaijzxrvdpdzjvdkxkbk.supabase.co/storage/v1/object/public/durpynotechnikairpriedai/kasimokausas3.jpg',
          'https://qaijzxrvdpdzjvdkxkbk.supabase.co/storage/v1/object/public/durpynotechnikairpriedai/kasimokausas4.jpg',
          'https://qaijzxrvdpdzjvdkxkbk.supabase.co/storage/v1/object/public/durpynotechnikairpriedai/kasimokausas5.jpg',
          'https://qaijzxrvdpdzjvdkxkbk.supabase.co/storage/v1/object/public/durpynotechnikairpriedai/kasimokausas6.jpg'
        ],
        models: [
          {
            model: 'DB-80',
            specs: [
              { label: 'Modelis', labelEn: 'Model', labelRu: 'Модель', value: 'DB-80' },
              { label: 'Plotis', labelEn: 'Width', labelRu: 'Ширина', value: '500 mm' },
              { label: 'Tūris', labelEn: 'Volume', labelRu: 'Объем', value: '80 l' },
              { label: 'Svoris', labelEn: 'Weight', labelRu: 'Вес', value: '60 kg' },
              { label: 'Mašinos svoris', labelEn: 'Machine weight', labelRu: 'Вес машины', value: '2 t' }
            ]
          },
          {
            model: 'DB-180',
            specs: [
              { label: 'Modelis', labelEn: 'Model', labelRu: 'Модель', value: 'DB-180' },
              { label: 'Plotis', labelEn: 'Width', labelRu: 'Ширина', value: '600 mm' },
              { label: 'Tūris', labelEn: 'Volume', labelRu: 'Объем', value: '180 l' },
              { label: 'Svoris', labelEn: 'Weight', labelRu: 'Вес', value: '110 kg' },
              { label: 'Mašinos svoris', labelEn: 'Machine weight', labelRu: 'Вес машины', value: '3-4 t' }
            ]
          },
          {
            model: 'DB-300',
            specs: [
              { label: 'Modelis', labelEn: 'Model', labelRu: 'Модель', value: 'DB-300' },
              { label: 'Plotis', labelEn: 'Width', labelRu: 'Ширина', value: '600 mm' },
              { label: 'Tūris', labelEn: 'Volume', labelRu: 'Объем', value: '300 l' },
              { label: 'Svoris', labelEn: 'Weight', labelRu: 'Вес', value: '170 kg' },
              { label: 'Mašinos svoris', labelEn: 'Machine weight', labelRu: 'Вес машины', value: '5-7 t' }
            ]
          },
          {
            model: 'DB-400',
            specs: [
              { label: 'Modelis', labelEn: 'Model', labelRu: 'Модель', value: 'DB-400' },
              { label: 'Plotis', labelEn: 'Width', labelRu: 'Ширина', value: '800 mm' },
              { label: 'Tūris', labelEn: 'Volume', labelRu: 'Объем', value: '400 l' },
              { label: 'Svoris', labelEn: 'Weight', labelRu: 'Вес', value: '240 kg' },
              { label: 'Mašinos svoris', labelEn: 'Machine weight', labelRu: 'Вес машины', value: '7-8 t' }
            ]
          },
          {
            model: 'DB-650',
            specs: [
              { label: 'Modelis', labelEn: 'Model', labelRu: 'Модель', value: 'DB-650' },
              { label: 'Plotis', labelEn: 'Width', labelRu: 'Ширина', value: '900 mm' },
              { label: 'Tūris', labelEn: 'Volume', labelRu: 'Объем', value: '650 l' },
              { label: 'Svoris', labelEn: 'Weight', labelRu: 'Вес', value: '500 kg' },
              { label: 'Mašinos svoris', labelEn: 'Machine weight', labelRu: 'Вес машины', value: '13-16 t' }
            ]
          },
          {
            model: 'DB-850',
            specs: [
              { label: 'Modelis', labelEn: 'Model', labelRu: 'Модель', value: 'DB-850' },
              { label: 'Plotis', labelEn: 'Width', labelRu: 'Ширина', value: '950 mm' },
              { label: 'Tūris', labelEn: 'Volume', labelRu: 'Объем', value: '850 l' },
              { label: 'Svoris', labelEn: 'Weight', labelRu: 'Вес', value: '550 kg' },
              { label: 'Mašinos svoris', labelEn: 'Machine weight', labelRu: 'Вес машины', value: '16-18 t' }
            ]
          },
          {
            model: 'DB-1000',
            specs: [
              { label: 'Modelis', labelEn: 'Model', labelRu: 'Модель', value: 'DB-1000' },
              { label: 'Plotis', labelEn: 'Width', labelRu: 'Ширина', value: '1000 mm' },
              { label: 'Tūris', labelEn: 'Volume', labelRu: 'Объем', value: '1000 l' },
              { label: 'Svoris', labelEn: 'Weight', labelRu: 'Вес', value: '810 kg' },
              { label: 'Mašinos svoris', labelEn: 'Machine weight', labelRu: 'Вес машины', value: '18-20 t' }
            ]
          },
          {
            model: 'DB-1500',
            specs: [
              { label: 'Modelis', labelEn: 'Model', labelRu: 'Модель', value: 'DB-1500' },
              { label: 'Plotis', labelEn: 'Width', labelRu: 'Ширина', value: '1200 mm' },
              { label: 'Tūris', labelEn: 'Volume', labelRu: 'Объем', value: '1500 l' },
              { label: 'Svoris', labelEn: 'Weight', labelRu: 'Вес', value: '1430 kg' },
              { label: 'Mašinos svoris', labelEn: 'Machine weight', labelRu: 'Вес машины', value: '22-24 t' }
            ]
          }
        ],
        features: [
          'Sustiprinti dantys',
          'Optimali forma kasimui',
          'Ilgas tarnavimo laikas',
          'Universalus tvirtinimas'
        ],
        featuresEn: [
          'Reinforced teeth',
          'Optimal digging shape',
          'Long service life',
          'Universal mounting'
        ],
        featuresRu: [
          'Усиленные зубья',
          'Оптимальная форма для копания',
          'Долгий срок службы',
          'Универсальное крепление'
        ],
        materials: ['S355', 'Hardox 450', 'Hardox 500']
      },
      {
        id: 'auksto-vertimo-kausai',
        slug: 'auksto-vertimo-kausai',
        nameLt: 'Aukšto vertimo kaušai',
        nameEn: 'High Dump Buckets',
        nameRu: 'Ковши высокой разгрузки',
        summary: 'Specialūs kaušai su padidintu vertimo aukščiu. Idealūs krovimui į aukštus konteinerius ir sunkvežimius.',
        summaryEn: 'Special buckets with increased dump height. Ideal for loading into high containers and trucks.',
        summaryRu: 'Специальные ковши с увеличенной высотой разгрузки. Идеально подходят для загрузки в высокие контейнеры и грузовики.',
        image: 'https://qaijzxrvdpdzjvdkxkbk.supabase.co/storage/v1/object/public/durpynotechnikairpriedai/aukstovertimokausas1.jpg',
        images: [
          'https://qaijzxrvdpdzjvdkxkbk.supabase.co/storage/v1/object/public/durpynotechnikairpriedai/aukstovertimokausas1.jpg',
          'https://qaijzxrvdpdzjvdkxkbk.supabase.co/storage/v1/object/public/durpynotechnikairpriedai/aukstovertimokausas2.jpg',
          'https://qaijzxrvdpdzjvdkxkbk.supabase.co/storage/v1/object/public/durpynotechnikairpriedai/aukstovertimokausas3.jpg',
          'https://qaijzxrvdpdzjvdkxkbk.supabase.co/storage/v1/object/public/durpynotechnikairpriedai/aukstovertimokausas4.jpg',
          'https://qaijzxrvdpdzjvdkxkbk.supabase.co/storage/v1/object/public/durpynotechnikairpriedai/aukstovertimokausas5.jpg',
          'https://qaijzxrvdpdzjvdkxkbk.supabase.co/storage/v1/object/public/durpynotechnikairpriedai/aukstovertimokausas6.jpg'
        ],
        models: [
          {
            model: 'HTB-4',
            specs: [
              { label: 'Modelis', labelEn: 'Model', labelRu: 'Модель', value: 'HTB-4' },
              { label: 'Plotis', labelEn: 'Width', labelRu: 'Ширина', value: '2500 mm' },
              { label: 'Aukštis', labelEn: 'Height', labelRu: 'Высота', value: '1350 mm' },
              { label: 'Gylis', labelEn: 'Depth', labelRu: 'Глубина', value: '1500 mm' },
              { label: 'Tūris', labelEn: 'Volume', labelRu: 'Объем', value: '4000 l' },
              { label: 'Svoris', labelEn: 'Weight', labelRu: 'Вес', value: '1300 kg' }
            ]
          },
          {
            model: 'HTB-5',
            specs: [
              { label: 'Modelis', labelEn: 'Model', labelRu: 'Модель', value: 'HTB-5' },
              { label: 'Plotis', labelEn: 'Width', labelRu: 'Ширина', value: '2500 mm' },
              { label: 'Aukštis', labelEn: 'Height', labelRu: 'Высота', value: '1650 mm' },
              { label: 'Gylis', labelEn: 'Depth', labelRu: 'Глубина', value: '1500 mm' },
              { label: 'Tūris', labelEn: 'Volume', labelRu: 'Объем', value: '5000 l' },
              { label: 'Svoris', labelEn: 'Weight', labelRu: 'Вес', value: '1520 kg' }
            ]
          },
          {
            model: 'HTB-6',
            specs: [
              { label: 'Modelis', labelEn: 'Model', labelRu: 'Модель', value: 'HTB-6' },
              { label: 'Plotis', labelEn: 'Width', labelRu: 'Ширина', value: '2800 mm' },
              { label: 'Aukštis', labelEn: 'Height', labelRu: 'Высота', value: '1650 mm' },
              { label: 'Gylis', labelEn: 'Depth', labelRu: 'Глубина', value: '1550 mm' },
              { label: 'Tūris', labelEn: 'Volume', labelRu: 'Объем', value: '6000 l' },
              { label: 'Svoris', labelEn: 'Weight', labelRu: 'Вес', value: '1800 kg' }
            ]
          },
          {
            model: 'HTB-7',
            specs: [
              { label: 'Modelis', labelEn: 'Model', labelRu: 'Модель', value: 'HTB-7' },
              { label: 'Plotis', labelEn: 'Width', labelRu: 'Ширина', value: '3000 mm' },
              { label: 'Aukštis', labelEn: 'Height', labelRu: 'Высота', value: '1780 mm' },
              { label: 'Gylis', labelEn: 'Depth', labelRu: 'Глубина', value: '1820 mm' },
              { label: 'Tūris', labelEn: 'Volume', labelRu: 'Объем', value: '7000 l' },
              { label: 'Svoris', labelEn: 'Weight', labelRu: 'Вес', value: '2100 kg' }
            ]
          },
          {
            model: 'HTB-8',
            specs: [
              { label: 'Modelis', labelEn: 'Model', labelRu: 'Модель', value: 'HTB-8' },
              { label: 'Plotis', labelEn: 'Width', labelRu: 'Ширина', value: '3000 mm' },
              { label: 'Aukštis', labelEn: 'Height', labelRu: 'Высота', value: '1960 mm' },
              { label: 'Gylis', labelEn: 'Depth', labelRu: 'Глубина', value: '1950 mm' },
              { label: 'Tūris', labelEn: 'Volume', labelRu: 'Объем', value: '8000 l' },
              { label: 'Svoris', labelEn: 'Weight', labelRu: 'Вес', value: '2400 kg' }
            ]
          }
        ],
        features: [
          'Padidintas vertimo aukštis',
          'Hidraulinis vertimas',
          'Didelė talpa',
          'Stipri konstrukcija'
        ],
        featuresEn: [
          'Increased dump height',
          'Hydraulic dump',
          'Large capacity',
          'Strong construction'
        ],
        featuresRu: [
          'Увеличенная высота разгрузки',
          'Гидравлическая разгрузка',
          'Большая вместимость',
          'Прочная конструкция'
        ],
        materials: ['S355', 'Hardox 450', 'Hardox 500']
      },
      {
        id: 'daugiafunkcinis-4in1',
        slug: 'daugiafunkcinis-4-in-1-kausas',
        nameLt: 'Daugiafunkcinis 4 in 1 kaušas',
        nameEn: 'Multifunctional 4 in 1 Bucket',
        nameRu: 'Многофункциональный ковш 4 в 1',
        summary: 'Universalus kaušas su keturiomis funkcijomis: kasimas, krovimas, griebimas ir lyginavimas. Maksimalus funkcionalumas viename įrankiu.',
        summaryEn: 'Universal bucket with four functions: digging, loading, grabbing and leveling. Maximum functionality in one tool.',
        summaryRu: 'Универсальный ковш с четырьмя функциями: копание, загрузка, захват и выравнивание. Максимальная функциональность в одном инструменте.',
        image: 'https://qaijzxrvdpdzjvdkxkbk.supabase.co/storage/v1/object/public/durpynotechnikairpriedai/daugiafunkcinis4in1kausas1.jpg',
        images: [
          'https://qaijzxrvdpdzjvdkxkbk.supabase.co/storage/v1/object/public/durpynotechnikairpriedai/daugiafunkcinis4in1kausas1.jpg',
          'https://qaijzxrvdpdzjvdkxkbk.supabase.co/storage/v1/object/public/durpynotechnikairpriedai/daugiafunkcinis4in1kausas2.jpg',
          'https://qaijzxrvdpdzjvdkxkbk.supabase.co/storage/v1/object/public/durpynotechnikairpriedai/daugiafunkcinis4in1kausas3.jpg',
          'https://qaijzxrvdpdzjvdkxkbk.supabase.co/storage/v1/object/public/durpynotechnikairpriedai/daugiafunkcinis4in1kausas4.jpg',
          'https://qaijzxrvdpdzjvdkxkbk.supabase.co/storage/v1/object/public/durpynotechnikairpriedai/daugiafunkcinis4in1kausas5.jpg',
          'https://qaijzxrvdpdzjvdkxkbk.supabase.co/storage/v1/object/public/durpynotechnikairpriedai/daugiafunkcinis4in1kausas6.jpg'
        ],
        models: [
          {
            model: 'CBM-200',
            specs: [
              { label: 'Modelis', labelEn: 'Model', labelRu: 'Модель', value: 'CBM-200' },
              { label: 'Plotis', labelEn: 'Width', labelRu: 'Ширина', value: '2000 mm' },
              { label: 'Gylis', labelEn: 'Depth', labelRu: 'Глубина', value: '1130 mm' },
              { label: 'Aukštis', labelEn: 'Height', labelRu: 'Высота', value: '1090 mm' },
              { label: 'Tūris', labelEn: 'Volume', labelRu: 'Объем', value: '1200 ltr' },
              { label: 'Svoris', labelEn: 'Weight', labelRu: 'Вес', value: '680 kg' }
            ]
          },
          {
            model: 'CBM-230',
            specs: [
              { label: 'Modelis', labelEn: 'Model', labelRu: 'Модель', value: 'CBM-230' },
              { label: 'Plotis', labelEn: 'Width', labelRu: 'Ширина', value: '2300 mm' },
              { label: 'Gylis', labelEn: 'Depth', labelRu: 'Глубина', value: '1130 mm' },
              { label: 'Aukštis', labelEn: 'Height', labelRu: 'Высота', value: '1090 mm' },
              { label: 'Tūris', labelEn: 'Volume', labelRu: 'Объем', value: '1500 ltr' },
              { label: 'Svoris', labelEn: 'Weight', labelRu: 'Вес', value: '740 kg' }
            ]
          },
          {
            model: 'CBM-250',
            specs: [
              { label: 'Modelis', labelEn: 'Model', labelRu: 'Модель', value: 'CBM-250' },
              { label: 'Plotis', labelEn: 'Width', labelRu: 'Ширина', value: '2500 mm' },
              { label: 'Gylis', labelEn: 'Depth', labelRu: 'Глубина', value: '1500 mm' },
              { label: 'Aukštis', labelEn: 'Height', labelRu: 'Высота', value: '1200 mm' },
              { label: 'Tūris', labelEn: 'Volume', labelRu: 'Объем', value: '2200 ltr' },
              { label: 'Svoris', labelEn: 'Weight', labelRu: 'Вес', value: '830 kg' }
            ]
          },
          {
            model: 'CBM-280',
            specs: [
              { label: 'Modelis', labelEn: 'Model', labelRu: 'Модель', value: 'CBM-280' },
              { label: 'Plotis', labelEn: 'Width', labelRu: 'Ширина', value: '2800 mm' },
              { label: 'Gylis', labelEn: 'Depth', labelRu: 'Глубина', value: '1300 mm' },
              { label: 'Aukštis', labelEn: 'Height', labelRu: 'Высота', value: '1260 mm' },
              { label: 'Tūris', labelEn: 'Volume', labelRu: 'Объем', value: '3800 ltr' },
              { label: 'Svoris', labelEn: 'Weight', labelRu: 'Вес', value: '1100 kg' }
            ]
          }
        ],
        features: [
          '4 funkcijos viename įrankyje',
          'Hidraulinis valdymas',
          'Universalus pritaikymas',
          'Patikima konstrukcija'
        ],
        featuresEn: [
          '4 functions in one tool',
          'Hydraulic control',
          'Universal application',
          'Reliable construction'
        ],
        featuresRu: [
          '4 функции в одном инструменте',
          'Гидравлическое управление',
          'Универсальное применение',
          'Надежная конструкция'
        ],
        materials: ['S355', 'Hardox 450', 'Hardox 500']
      },
      {
        id: 'durpiu-puspriekabe-paaukstinami',
        slug: 'durpiu-transportavimo-puspriekabe-paaukstinami-bortai',
        nameLt: 'Durpių transportavimo puspriekabė - paaukštinamaisiais bortais',
        nameEn: 'Peat Transport Semi-trailer - with Raising Sides',
        nameRu: 'Полуприцеп для транспортировки торфа - с поднимающимися бортами',
        summary: 'Speciali puspriekabė durpių transportavimui su paaukštinamaisiais bortais. Padidinta talpa ir patogu tuštinimas.',
        summaryEn: 'Special semi-trailer for peat transport with raising sides. Increased capacity and convenient unloading.',
        summaryRu: 'Специальный полуприцеп для транспортировки торфа с поднимающимися бортами. Увеличенная вместимость и удобная разгрузка.',
        image: 'https://qaijzxrvdpdzjvdkxkbk.supabase.co/storage/v1/object/public/durpynotechnikairpriedai/durpiutransportavimopuspriekabesupaaukstinamaisiaisbortais1.jpg',
        images: [
          'https://qaijzxrvdpdzjvdkxkbk.supabase.co/storage/v1/object/public/durpynotechnikairpriedai/durpiutransportavimopuspriekabesupaaukstinamaisiaisbortais1.jpg',
          'https://qaijzxrvdpdzjvdkxkbk.supabase.co/storage/v1/object/public/durpynotechnikairpriedai/durpiutransportavimopuspriekabesupaaukstinamaisiaisbortais2.jpg',
          'https://qaijzxrvdpdzjvdkxkbk.supabase.co/storage/v1/object/public/durpynotechnikairpriedai/durpiutransportavimopuspriekabesupaaukstinamaisiaisbortais3.jpg',
          'https://qaijzxrvdpdzjvdkxkbk.supabase.co/storage/v1/object/public/durpynotechnikairpriedai/durpiutransportavimopuspriekabesupaaukstinamaisiaisbortais4.jpg',
          'https://qaijzxrvdpdzjvdkxkbk.supabase.co/storage/v1/object/public/durpynotechnikairpriedai/durpiutransportavimopuspriekabesupaaukstinamaisiaisbortais5.jpg',
          'https://qaijzxrvdpdzjvdkxkbk.supabase.co/storage/v1/object/public/durpynotechnikairpriedai/durpiutransportavimopuspriekabesupaaukstinamaisiaisbortais6.jpg'
        ],
        imagePositions: ['object-center', 'object-[center_20%]', 'object-center', 'object-center', 'object-center', 'object-center'],
        specsTable: {
          headers: {
            lt: ['Specifikacija', 'Reikšmė'],
            en: ['Specification', 'Value'],
            ru: ['Спецификация', 'Значение']
          },
          rows: {
            lt: [
              ['Talpa su papildomais bortais (tinklu)', '26 m³'],
              ['Keliamoji galia', '150 t'],
              ['Ilgis', '4348 mm'],
              ['Plotis', '3500 mm'],
              ['Aukštis (be papildomų bortų)', '1600 mm'],
              ['Papildomi bortai iš tinklo', '400 mm'],
              ['Bendras aukštis', '3341 mm'],
              ['Bendras plotis', '3607 mm'],
              ['Bendras ilgis', '6277 mm'],
              ['Puspriekabės svoris (apytiksliai)', '5900 kg'],
              ['Apvertimo kampas', '79 laipsniai'],
              ['Cilindro keliamoji galia', '27 tonos'],
              ['Ašių skaičius', '6 vnt.'],
              ['Ratų skaičius', '12 vnt.']
            ],
            en: [
              ['Capacity with additional sides (mesh)', '26 m³'],
              ['Lifting capacity', '150 t'],
              ['Length', '4348 mm'],
              ['Width', '3500 mm'],
              ['Height (without additional sides)', '1600 mm'],
              ['Additional mesh sides', '400 mm'],
              ['Total height', '3341 mm'],
              ['Total width', '3607 mm'],
              ['Total length', '6277 mm'],
              ['Semi-trailer weight (approx.)', '5900 kg'],
              ['Tipping angle', '79 degrees'],
              ['Cylinder lifting capacity', '27 tons'],
              ['Number of axles', '6 pcs'],
              ['Number of wheels', '12 pcs']
            ],
            ru: [
              ['Емкость с дополнительными бортами (сетка)', '26 m³'],
              ['Грузоподъемность', '150 t'],
              ['Длина', '4348 mm'],
              ['Ширина', '3500 mm'],
              ['Высота (без дополнительных бортов)', '1600 mm'],
              ['Дополнительные борта из сетки', '400 mm'],
              ['Общая высота', '3341 mm'],
              ['Общая ширина', '3607 mm'],
              ['Общая длина', '6277 mm'],
              ['Вес полуприцепа (приблиз.)', '5900 kg'],
              ['Угол опрокидывания', '79 градусов'],
              ['Грузоподъемность цилиндра', '27 тонн'],
              ['Количество осей', '6 шт.'],
              ['Количество колес', '12 шт.']
            ]
          }
        },
        features: [
          'Paaukštinami bortai',
          'Padidinta talpa',
          'Lengvas tuštinimas',
          'Tvirta konstrukcija'
        ],
        featuresEn: [
          'Raising sides',
          'Increased capacity',
          'Easy unloading',
          'Solid construction'
        ],
        featuresRu: [
          'Поднимающиеся борта',
          'Увеличенная вместимость',
          'Легкая разгрузка',
          'Прочная конструкция'
        ],
        materials: ['S355', 'Hardox 450', 'Hardox 500']
      },
      {
        id: 'durpiu-puspriekabe-monolitiniai',
        slug: 'durpiu-transportavimo-puspriekabe-monolitiniai-bortai',
        nameLt: 'Durpių transportavimo puspriekabė - monolitiniais bortais',
        nameEn: 'Peat Transport Semi-trailer - with Solid Sides',
        nameRu: 'Полуприцеп для транспортировки торфа - с монолитными бортами',
        summary: 'Patikima puspriekabė su monolitiniais bortais maksimaliai apsaugai ir ilgaamžiškumui. Idealūs ilgiems atstumams.',
        summaryEn: 'Reliable semi-trailer with solid sides for maximum protection and durability. Ideal for long distances.',
        summaryRu: 'Надежный полуприцеп с монолитными бортами для максимальной защиты и долговечности. Идеально подходит для дальних расстояний.',
        image: 'https://qaijzxrvdpdzjvdkxkbk.supabase.co/storage/v1/object/public/durpynotechnikairpriedai/durpiutransportavimopuspriekabe1.jpg',
        images: [
          'https://qaijzxrvdpdzjvdkxkbk.supabase.co/storage/v1/object/public/durpynotechnikairpriedai/durpiutransportavimopuspriekabe1.jpg',
          'https://qaijzxrvdpdzjvdkxkbk.supabase.co/storage/v1/object/public/durpynotechnikairpriedai/durpiutransportavimopuspriekabe2.jpg',
          'https://qaijzxrvdpdzjvdkxkbk.supabase.co/storage/v1/object/public/durpynotechnikairpriedai/durpiutransportavimopuspriekabe3.jpg',
          'https://qaijzxrvdpdzjvdkxkbk.supabase.co/storage/v1/object/public/durpynotechnikairpriedai/durpiutransportavimopuspriekabe4.jpg',
          'https://qaijzxrvdpdzjvdkxkbk.supabase.co/storage/v1/object/public/durpynotechnikairpriedai/durpiutransportavimopuspriekabe5.jpg',
          'https://qaijzxrvdpdzjvdkxkbk.supabase.co/storage/v1/object/public/durpynotechnikairpriedai/durpiutransportavimopuspriekabe6.jpg'
        ],
        specsTable: {
          headers: {
            lt: ['Specifikacija', 'Reikšmė'],
            en: ['Specification', 'Value'],
            ru: ['Спецификация', 'Значение']
          },
          rows: {
            lt: [
              ['Talpa su papildomais bortais (tinklu)', '26 m³'],
              ['Keliamoji galia', '150 t'],
              ['Ilgis', '4348 mm'],
              ['Plotis', '3500 mm'],
              ['Bendras aukštis', '3341 mm'],
              ['Bendras plotis', '3607 mm'],
              ['Bendras ilgis', '6277 mm'],
              ['Puspriekabės svoris (apytiksliai)', '6400 kg'],
              ['Apvertimo kampas', '79 laipsniai'],
              ['Cilindro keliamoji galia', '27 tonos'],
              ['Ašių skaičius', '6 vnt.'],
              ['Ratų skaičius', '12 vnt.']
            ],
            en: [
              ['Capacity with additional sides (mesh)', '26 m³'],
              ['Lifting capacity', '150 t'],
              ['Length', '4348 mm'],
              ['Width', '3500 mm'],
              ['Total height', '3341 mm'],
              ['Total width', '3607 mm'],
              ['Total length', '6277 mm'],
              ['Semi-trailer weight (approx.)', '6400 kg'],
              ['Tipping angle', '79 degrees'],
              ['Cylinder lifting capacity', '27 tons'],
              ['Number of axles', '6 pcs'],
              ['Number of wheels', '12 pcs']
            ],
            ru: [
              ['Емкость с дополнительными бортами (сетка)', '26 m³'],
              ['Грузоподъемность', '150 t'],
              ['Длина', '4348 mm'],
              ['Ширина', '3500 mm'],
              ['Общая высота', '3341 mm'],
              ['Общая ширина', '3607 mm'],
              ['Общая длина', '6277 mm'],
              ['Вес полуприцепа (приблиз.)', '6400 kg'],
              ['Угол опрокидывания', '79 градусов'],
              ['Грузоподъемность цилиндра', '27 тонн'],
              ['Количество осей', '6 шт.'],
              ['Количество колес', '12 шт.']
            ]
          }
        },
        features: [
          'Monolitiniai bortai',
          'Maksimali apsauga',
          'Ilgaamžė konstrukcija',
          'Stabilumas kelyje'
        ],
        featuresEn: [
          'Solid sides',
          'Maximum protection',
          'Durable construction',
          'Road stability'
        ],
        featuresRu: [
          'Монолитные борта',
          'Максимальная защита',
          'Долговечная конструкция',
          'Стабильность на дороге'
        ],
        materials: ['S355', 'Hardox 450', 'Hardox 500']
      }
    ]
  },
  {
    id: 'ramps',
    slug: 'mobilios-ir-stacionarios-rampos',
    titleLt: 'Rampos',
    titleEn: 'Ramps',
    titleRu: 'Рампы',
    description: 'Rampos sunkiajai technikai',
    products: [
      {
        id: 'mobilios-rampos-7-20t',
        slug: 'mobilios-rampos-7-20t',
        nameLt: 'Mobili pakrovimo rampa',
        nameEn: 'Mobile Loading Ramp',
        nameRu: 'Мобильная погрузочная рампа',
        summary: 'Patogios mobilios rampos sunkiajai technikai nuo 7 iki 20 tonų. Lengvai perkeliamos ir pritaikomos įvairiems darbams.',
        summaryEn: 'Convenient mobile ramps for heavy equipment from 7 to 20 tons. Easily movable and adaptable for various jobs.',
        summaryRu: 'Удобные мобильные рампы для тяжелой техники от 7 до 20 тонн. Легко перемещаются и адаптируются для различных работ.',
        image: 'https://qaijzxrvdpdzjvdkxkbk.supabase.co/storage/v1/object/public/rampos/mobilipakrovimorampa1.jpg',
        images: [
          'https://qaijzxrvdpdzjvdkxkbk.supabase.co/storage/v1/object/public/rampos/mobilipakrovimorampa1.jpg',
          'https://qaijzxrvdpdzjvdkxkbk.supabase.co/storage/v1/object/public/rampos/mobilipakrovimorampa22.jpg',
          'https://qaijzxrvdpdzjvdkxkbk.supabase.co/storage/v1/object/public/rampos/mobilipakrovimorampa3.jpg',
          'https://qaijzxrvdpdzjvdkxkbk.supabase.co/storage/v1/object/public/rampos/mobilipakrovimorampa4.jpg',
          'https://qaijzxrvdpdzjvdkxkbk.supabase.co/storage/v1/object/public/rampos/mobilipakrovimorampa5.jpg',
          'https://qaijzxrvdpdzjvdkxkbk.supabase.co/storage/v1/object/public/rampos/mobilipakrovimorampa6.jpg',
          'https://qaijzxrvdpdzjvdkxkbk.supabase.co/storage/v1/object/public/rampos/mobilipakrovimorampa7.jfif',
          'https://qaijzxrvdpdzjvdkxkbk.supabase.co/storage/v1/object/public/rampos/mobilipakrovimorampa8.jpeg'
        ],
        models: [
          {
            model: 'MR-7 (7 t)',
            specs: [
              {
                label: 'Modelis',
                labelEn: 'Model',
                labelRu: 'Модель',
                value: 'MR-7 (7 t)'
              },
              {
                label: 'Vidinis plotis',
                labelEn: 'Internal width',
                labelRu: 'Внутренняя ширина',
                value: '2250 (2500) mm'
              },
              {
                label: 'Ilgis',
                labelEn: 'Length',
                labelRu: 'Длина',
                value: '11500 mm'
              },
              {
                label: 'Bendras plotis',
                labelEn: 'Total width',
                labelRu: 'Общая ширина',
                value: '2500 mm'
              },
              {
                label: 'Svoris',
                labelEn: 'Weight',
                labelRu: 'Вес',
                value: '3700 kg'
              }
            ]
          },
          {
            model: 'MR-10 (10 t)',
            specs: [
              {
                label: 'Modelis',
                labelEn: 'Model',
                labelRu: 'Модель',
                value: 'MR-10 (10 t)'
              },
              {
                label: 'Vidinis plotis',
                labelEn: 'Internal width',
                labelRu: 'Внутренняя ширина',
                value: '2250 (2500) mm'
              },
              {
                label: 'Ilgis',
                labelEn: 'Length',
                labelRu: 'Длина',
                value: '11500 mm'
              },
              {
                label: 'Bendras plotis',
                labelEn: 'Total width',
                labelRu: 'Общая ширина',
                value: '2500 mm'
              },
              {
                label: 'Svoris',
                labelEn: 'Weight',
                labelRu: 'Вес',
                value: '4200 kg'
              }
            ]
          },
          {
            model: 'MR-15 (15 t)',
            specs: [
              {
                label: 'Modelis',
                labelEn: 'Model',
                labelRu: 'Модель',
                value: 'MR-15 (15 t)'
              },
              {
                label: 'Vidinis plotis',
                labelEn: 'Internal width',
                labelRu: 'Внутренняя ширина',
                value: '2250 (2500) mm'
              },
              {
                label: 'Ilgis',
                labelEn: 'Length',
                labelRu: 'Длина',
                value: '11500 mm'
              },
              {
                label: 'Bendras plotis',
                labelEn: 'Total width',
                labelRu: 'Общая ширина',
                value: '2500 mm'
              },
              {
                label: 'Svoris',
                labelEn: 'Weight',
                labelRu: 'Вес',
                value: '5000 kg'
              }
            ]
          },
          {
            model: 'MR-20 (20 t)',
            specs: [
              {
                label: 'Modelis',
                labelEn: 'Model',
                labelRu: 'Модель',
                value: 'MR-20 (20 t)'
              },
              {
                label: 'Vidinis plotis',
                labelEn: 'Internal width',
                labelRu: 'Внутренняя ширина',
                value: '2250 (2500) mm'
              },
              {
                label: 'Ilgis',
                labelEn: 'Length',
                labelRu: 'Длина',
                value: '11500 mm'
              },
              {
                label: 'Bendras plotis',
                labelEn: 'Total width',
                labelRu: 'Общая ширина',
                value: '2500 mm'
              },
              {
                label: 'Svoris',
                labelEn: 'Weight',
                labelRu: 'Вес',
                value: '5400 kg'
              }
            ]
          }
        ],
        features: [
          'Lengvai perkeliama',
          'Tvirta konstrukcija',
          'Universali pritaikomumas',
          'Saugi eksploatacija'
        ],
        featuresEn: [
          'Easy to move',
          'Solid construction',
          'Universal adaptability',
          'Safe operation'
        ],
        featuresRu: [
          'Легко перемещается',
          'Прочная конструкция',
          'Универсальная адаптация',
          'Безопасная эксплуатация'
        ],
        materials: ['S355', 'Hardox 450', 'Hardox 500']
      },
      {
        id: 'stacionarios-rampos-7-20t',
        slug: 'stacionarios-rampos-7-20t',
        nameLt: 'Stacionari rampa',
        nameEn: 'Stationary Ramp',
        nameRu: 'Стационарная рампа',
        summary: 'Stabilios stacionarios rampos sunkiajai technikai. Idealios nuolatiniam naudojimui sandėliuose ir gamybos teritorijose.',
        summaryEn: 'Stable stationary ramps for heavy equipment. Ideal for permanent use in warehouses and production areas.',
        summaryRu: 'Стабильные стационарные рампы для тяжелой техники. Идеальны для постоянного использования на складах и производственных площадках.',
        image: 'https://qaijzxrvdpdzjvdkxkbk.supabase.co/storage/v1/object/public/rampos/stacionarirampa1.jpg',
        images: [
          'https://qaijzxrvdpdzjvdkxkbk.supabase.co/storage/v1/object/public/rampos/stacionarirampa1.jpg',
          'https://qaijzxrvdpdzjvdkxkbk.supabase.co/storage/v1/object/public/rampos/stacionarirampa2.jpg',
          'https://qaijzxrvdpdzjvdkxkbk.supabase.co/storage/v1/object/public/rampos/stacionarirampa3.jpeg',
          'https://qaijzxrvdpdzjvdkxkbk.supabase.co/storage/v1/object/public/rampos/stacionarirampa4.jpg',
          'https://qaijzxrvdpdzjvdkxkbk.supabase.co/storage/v1/object/public/rampos/stacionarirampa5.jpg',
          'https://qaijzxrvdpdzjvdkxkbk.supabase.co/storage/v1/object/public/rampos/stacionarirampa6.jpg',
          'https://qaijzxrvdpdzjvdkxkbk.supabase.co/storage/v1/object/public/rampos/stacionarirampa7.jpg',
          'https://qaijzxrvdpdzjvdkxkbk.supabase.co/storage/v1/object/public/rampos/stacionarirampa8.jpg',
          'https://qaijzxrvdpdzjvdkxkbk.supabase.co/storage/v1/object/public/rampos/stacionarirampa9.jpeg'
        ],
        models: [
          {
            model: 'MR-7 (7 t)',
            specs: [
              {
                label: 'Modelis',
                labelEn: 'Model',
                labelRu: 'Модель',
                value: 'MR-7 (7 t)'
              },
              {
                label: 'Vidinis plotis',
                labelEn: 'Internal width',
                labelRu: 'Внутренняя ширина',
                value: '2250 (2500) mm'
              },
              {
                label: 'Ilgis',
                labelEn: 'Length',
                labelRu: 'Длина',
                value: '11500 mm'
              },
              {
                label: 'Bendras plotis',
                labelEn: 'Total width',
                labelRu: 'Общая ширина',
                value: '2500 mm'
              },
              {
                label: 'Svoris',
                labelEn: 'Weight',
                labelRu: 'Вес',
                value: '3900 kg'
              }
            ]
          },
          {
            model: 'MR-10 (10 t)',
            specs: [
              {
                label: 'Modelis',
                labelEn: 'Model',
                labelRu: 'Модель',
                value: 'MR-10 (10 t)'
              },
              {
                label: 'Vidinis plotis',
                labelEn: 'Internal width',
                labelRu: 'Внутренняя ширина',
                value: '2250 (2500) mm'
              },
              {
                label: 'Ilgis',
                labelEn: 'Length',
                labelRu: 'Длина',
                value: '11500 mm'
              },
              {
                label: 'Bendras plotis',
                labelEn: 'Total width',
                labelRu: 'Общая ширина',
                value: '2500 mm'
              },
              {
                label: 'Svoris',
                labelEn: 'Weight',
                labelRu: 'Вес',
                value: '4400 kg'
              }
            ]
          },
          {
            model: 'MR-15 (15 t)',
            specs: [
              {
                label: 'Modelis',
                labelEn: 'Model',
                labelRu: 'Модель',
                value: 'MR-15 (15 t)'
              },
              {
                label: 'Vidinis plotis',
                labelEn: 'Internal width',
                labelRu: 'Внутренняя ширина',
                value: '2250 (2500) mm'
              },
              {
                label: 'Ilgis',
                labelEn: 'Length',
                labelRu: 'Длина',
                value: '11500 mm'
              },
              {
                label: 'Bendras plotis',
                labelEn: 'Total width',
                labelRu: 'Общая ширина',
                value: '2500 mm'
              },
              {
                label: 'Svoris',
                labelEn: 'Weight',
                labelRu: 'Вес',
                value: '5300 kg'
              }
            ]
          },
          {
            model: 'MR-20 (20 t)',
            specs: [
              {
                label: 'Modelis',
                labelEn: 'Model',
                labelRu: 'Модель',
                value: 'MR-20 (20 t)'
              },
              {
                label: 'Vidinis plotis',
                labelEn: 'Internal width',
                labelRu: 'Внутренняя ширина',
                value: '2250 (2500) mm'
              },
              {
                label: 'Ilgis',
                labelEn: 'Length',
                labelRu: 'Длина',
                value: '11500 mm'
              },
              {
                label: 'Bendras plotis',
                labelEn: 'Total width',
                labelRu: 'Общая ширина',
                value: '2500 mm'
              },
              {
                label: 'Svoris',
                labelEn: 'Weight',
                labelRu: 'Вес',
                value: '5800 kg'
              }
            ]
          }
        ],
        features: [
          'Maksimalus stabilumas',
          'Ilgaamžė konstrukcija',
          'Nuolatinis naudojimas',
          'Aukšta apkrova'
        ],
        featuresEn: [
          'Maximum stability',
          'Durable construction',
          'Permanent use',
          'High load capacity'
        ],
        featuresRu: [
          'Максимальная стабильность',
          'Долговечная конструкция',
          'Постоянное использование',
          'Высокая нагрузка'
        ],
        materials: ['S355', 'Hardox 450', 'Hardox 500']
      },
      {
        id: 'konteinerine-rampa',
        slug: 'konteinerine-rampa',
        nameLt: 'Konteinerinė rampa',
        nameEn: 'Container Ramp',
        nameRu: 'Контейнерная рампа',
        summary: 'Speciali rampa konteineriams krauti ir iškrauti. Patvari ir saugi konструkcija ilgalaikiam naudojimui.',
        summaryEn: 'Special ramp for loading and unloading containers. Durable and safe construction for long-term use.',
        summaryRu: 'Специальная рампа для загрузки и разгрузки контейнеров. Прочная и безопасная конструкция для длительного использования.',
        image: 'https://qaijzxrvdpdzjvdkxkbk.supabase.co/storage/v1/object/public/rampos/konteinerinerampa1.jpg',
        images: [
          'https://qaijzxrvdpdzjvdkxkbk.supabase.co/storage/v1/object/public/rampos/konteinerinerampa1.jpg',
          'https://qaijzxrvdpdzjvdkxkbk.supabase.co/storage/v1/object/public/rampos/konteinerinerampa2.jpg',
          'https://qaijzxrvdpdzjvdkxkbk.supabase.co/storage/v1/object/public/rampos/konteinerinerampa3.jpg',
          'https://qaijzxrvdpdzjvdkxkbk.supabase.co/storage/v1/object/public/rampos/konteinerinerampa4.jpg',
          'https://qaijzxrvdpdzjvdkxkbk.supabase.co/storage/v1/object/public/rampos/konteinerinerampa5.jpg'
        ],
        models: [
          {
            model: 'SCR-5 (5 t)',
            specs: [
              {
                label: 'Modelis',
                labelEn: 'Model',
                labelRu: 'Модель',
                value: 'SCR-5 (5 t)'
              },
              {
                label: 'Vidinis plotis',
                labelEn: 'Internal width',
                labelRu: 'Внутренняя ширина',
                value: '2100 mm'
              },
              {
                label: 'Ilgis',
                labelEn: 'Length',
                labelRu: 'Длина',
                value: '1250 mm'
              },
              {
                label: 'Bendras plotis',
                labelEn: 'Total width',
                labelRu: 'Общая ширина',
                value: '2100 mm'
              },
              {
                label: 'Svoris',
                labelEn: 'Weight',
                labelRu: 'Вес',
                value: '190 kg'
              }
            ]
          },
          {
            model: 'SCR-7 (7 t)',
            specs: [
              {
                label: 'Modelis',
                labelEn: 'Model',
                labelRu: 'Модель',
                value: 'SCR-7 (7 t)'
              },
              {
                label: 'Vidinis plotis',
                labelEn: 'Internal width',
                labelRu: 'Внутренняя ширина',
                value: '2100 mm'
              },
              {
                label: 'Ilgis',
                labelEn: 'Length',
                labelRu: 'Длина',
                value: '1250 mm'
              },
              {
                label: 'Bendras plotis',
                labelEn: 'Total width',
                labelRu: 'Общая ширина',
                value: '2100 mm'
              },
              {
                label: 'Svoris',
                labelEn: 'Weight',
                labelRu: 'Вес',
                value: '320 kg'
              }
            ]
          },
          {
            model: 'SCR-12 (12 t)',
            specs: [
              {
                label: 'Modelis',
                labelEn: 'Model',
                labelRu: 'Модель',
                value: 'SCR-12 (12 t)'
              },
              {
                label: 'Vidinis plotis',
                labelEn: 'Internal width',
                labelRu: 'Внутренняя ширина',
                value: '2150 mm'
              },
              {
                label: 'Ilgis',
                labelEn: 'Length',
                labelRu: 'Длина',
                value: '2150 mm'
              },
              {
                label: 'Bendras plotis',
                labelEn: 'Total width',
                labelRu: 'Общая ширина',
                value: '2270 mm'
              },
              {
                label: 'Svoris',
                labelEn: 'Weight',
                labelRu: 'Вес',
                value: '740 kg'
              }
            ]
          }
        ],
        features: [
          'Konteinerių krovai',
          'Greitas pristatymas',
          'Universali konstrukcija',
          'Patikimas eksploatavimas'
        ],
        featuresEn: [
          'Container loading',
          'Fast delivery',
          'Universal construction',
          'Reliable operation'
        ],
        featuresRu: [
          'Загрузка контейнеров',
          'Быстрая доставка',
          'Универсальная конструкция',
          'Надежная эксплуатация'
        ],
        materials: ['S355', 'Hardox 450', 'Hardox 500']
      }
    ]
  }
];
