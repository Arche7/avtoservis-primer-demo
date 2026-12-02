export interface ServiceItem {
  slug: string;
  name: string;
  shortName: string;
  priceFrom: number;
  durationMin: number;
  summary: string;
  includes: string[];
  symptomHint: string;
  works: { title: string; priceFrom: number; duration: string }[];
}

export interface PriceRow {
  id: string;
  category: string;
  title: string;
  priceFrom: number;
  duration: string;
  serviceSlug: string;
}

export interface CarClassOption {
  id: "sedan" | "crossover" | "suv";
  label: string;
  examples: string;
  multiplier: number;
}

export interface DemoDaySchedule {
  id: string;
  label: string;
  dateLabel: string;
  slots: {
    time: string;
    bay: string;
    available: boolean;
  }[];
}

export interface ReviewItem {
  id: string;
  author: string;
  car: string;
  source: "Яндекс Карты" | "2ГИС";
  rating: number;
  dateLabel: string;
  text: string;
}

export interface PromoItem {
  id: string;
  badge: string;
  title: string;
  benefit: string;
  details: string;
  validLabel: string;
  serviceSlug: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const SITE_INFO = {
  brandName: "Автосервис Пример",
  district: "Люберцы",
  tagline: "Честный ремонт и ТО в Люберцах с записью к точному времени",
  address: "г. Люберцы, ул. Примерная, д. 12",
  routeHint: "Заезд с Октябрьского проспекта, 300 м от развязки, свободная парковка у боксов",
  phoneDisplay: "+7 (495) 000-00-00",
  phoneHref: "tel:+74950000000",
  hours: "Ежедневно 08:00–21:00",
  demoLabel: "Демо-версия сайта",
  requisites: {
    legalName: "ООО «Автосервис Пример» (демо-реквизиты)",
    inn: "0000000000 (демо)",
    ogrn: "0000000000000 (демо)",
    warranty: "Гарантия до 12 месяцев или 20 000 км по заказ-наряду (пример условий)",
  },
  channels: {
    telegram: "https://t.me/example_autoservice_demo",
    max: "https://max.ru/example_autoservice_demo",
    vk: "https://vk.com/example_autoservice_demo",
  },
  coordinates: {
    lat: 55.6789,
    lng: 37.8936,
  },
} as const;

export const CAR_CLASSES: CarClassOption[] = [
  {
    id: "sedan",
    label: "Седан / хэтчбек",
    examples: "Kia Rio, Hyundai Solaris, VW Polo, Lada Vesta",
    multiplier: 1.0,
  },
  {
    id: "crossover",
    label: "Кроссовер / универсал",
    examples: "VW Tiguan, Toyota RAV4, Hyundai Creta, Chery Tiggo",
    multiplier: 1.2,
  },
  {
    id: "suv",
    label: "Внедорожник / коммерческий",
    examples: "Toyota Prado, Mitsubishi Pajero, Ford Transit",
    multiplier: 1.4,
  },
];

export const POPULAR_BRANDS = [
  "Kia",
  "Hyundai",
  "Volkswagen",
  "Toyota",
  "Skoda",
  "Chery",
  "Geely",
  "Lada",
];

export const SERVICES: ServiceItem[] = [
  {
    slug: "to",
    name: "Плановое техническое обслуживание",
    shortName: "Плановое ТО",
    priceFrom: 2400,
    durationMin: 60,
    summary:
      "Замена масла, фильтров и проверка ключевых узлов по регламенту пробега без навязанных допработ.",
    includes: [
      "Замена моторного масла и масляного фильтра",
      "Проверка воздушного и салонного фильтров",
      "Осмотр ремней, уровней жидкостей и течей",
      "Сброс сервисного интервала",
    ],
    symptomHint: "Каждые 8 000–10 000 км пробега или раз в год",
    works: [
      { title: "Замена масла ДВС и фильтра", priceFrom: 1200, duration: "40 мин" },
      { title: "Комплексное ТО (масло + 3 фильтра + осмотр)", priceFrom: 2400, duration: "60 мин" },
      { title: "Замена свечей зажигания (4 цилиндра)", priceFrom: 1400, duration: "45 мин" },
      { title: "Частичная замена масла в АКПП", priceFrom: 2900, duration: "60 мин" },
    ],
  },
  {
    slug: "diagnostics",
    name: "Компьютерная и комплексная диагностика",
    shortName: "Диагностика",
    priceFrom: 1200,
    durationMin: 40,
    summary:
      "Чтение ошибок блоков управления, проверка электрики и осмотр перед дальней поездкой или покупкой авто.",
    includes: [
      "Сканирование ЭБУ двигателя, АКПП, ABS и подушек",
      "Проверка параметров работы датчиков в реальном времени",
      "Тест аккумулятора и цепи зарядки под нагрузкой",
      "Письменная карта неисправностей с приоритетами ремонта",
    ],
    symptomHint: "Загорелся Check Engine, вырос расход, плавают обороты",
    works: [
      { title: "Компьютерная диагностика систем авто", priceFrom: 1200, duration: "30 мин" },
      { title: "Диагностика ходовой части на подъёмнике", priceFrom: 900, duration: "30 мин" },
      { title: "Комплексная проверка перед покупкой", priceFrom: 3500, duration: "90 мин" },
      { title: "Поиск утечек впуском дымогенератором", priceFrom: 1600, duration: "45 мин" },
    ],
  },
  {
    slug: "suspension",
    name: "Ремонт ходовой и рулевой части",
    shortName: "Ходовая и рулевая",
    priceFrom: 1800,
    durationMin: 90,
    summary:
      "Устранение стуков, люфтов и увода автомобиля в сторону с контролем геометрии на стенде.",
    includes: [
      "Дефектовка рычагов, шаровых, сайлентблоков и стоек",
      "Замена амортизаторов, ступичных подшипников и ШРУС",
      "Проверка рулевых наконечников и тяг",
      "Контрольная протяжка крепежа динамометрическим ключом",
    ],
    symptomHint: "Стук на кочках, вибрация на скорости, увод руля",
    works: [
      { title: "Замена передних амортизаторов (пара)", priceFrom: 3600, duration: "120 мин" },
      { title: "Замена стойки стабилизатора (1 шт.)", priceFrom: 900, duration: "30 мин" },
      { title: "Замена ступичного подшипника", priceFrom: 2200, duration: "90 мин" },
      { title: "Замена рулевого наконечника (1 шт.)", priceFrom: 1100, duration: "40 мин" },
    ],
  },
  {
    slug: "brakes",
    name: "Обслуживание тормозной системы",
    shortName: "Тормозная система",
    priceFrom: 1500,
    durationMin: 60,
    summary:
      "Замена колодок и дисков с очисткой направляющих суппортов и прокачкой тормозной жидкости.",
    includes: [
      "Замер остаточной толщины дисков и колодок",
      "Очистка и смазка направляющих суппортов термостойкой смазкой",
      "Замена тормозных колодок и дисков",
      "Проверка герметичности шлангов и прокачка контура",
    ],
    symptomHint: "Скрип при торможении, биение в педаль, длинный ход",
    works: [
      { title: "Замена передних тормозных колодок", priceFrom: 1500, duration: "45 мин" },
      { title: "Замена дисков и колодок на одной оси", priceFrom: 2900, duration: "75 мин" },
      { title: "Профилактика и разработка суппорта", priceFrom: 1200, duration: "40 мин" },
      { title: "Аппаратная замена тормозной жидкости", priceFrom: 1700, duration: "45 мин" },
    ],
  },
  {
    slug: "ac",
    name: "Обслуживание и заправка кондиционеров",
    shortName: "Кондиционеры",
    priceFrom: 2200,
    durationMin: 50,
    summary:
      "Вакуумирование контура, проверка герметичности и заправка хладагентом R134a по весам для вашей модели.",
    includes: [
      "Откачка остатков старого хладагента и масла",
      "Вакуумный тест герметичности системы",
      "Добавление свежего компрессорного масла и УФ-красителя",
      "Точная заправка по заводской норме",
    ],
    symptomHint: "Воздух еле прохладный, появился запах сырости в салоне",
    works: [
      { title: "Диагностика + дозаправка кондиционера", priceFrom: 2200, duration: "45 мин" },
      { title: "Полная перезаправка R134a с маслом", priceFrom: 2800, duration: "60 мин" },
      { title: "Антибактериальная обработка испарителя", priceFrom: 1600, duration: "40 мин" },
      { title: "Замена радиатора кондиционера", priceFrom: 4200, duration: "150 мин" },
    ],
  },
  {
    slug: "tires",
    name: "Шиномонтаж и балансировка",
    shortName: "Шиномонтаж",
    priceFrom: 1800,
    durationMin: 40,
    summary:
      "Сезонная переобувка R13–R21 без очередей к выбранному времени, балансировка и ремонт проколов.",
    includes: [
      "Бережный демонтаж/монтаж без царапин на дисках",
      "Компьютерная балансировка колёс на стенде",
      "Проверка вентилей и давления по табличке авто",
      "Упаковка снятых колёс в чистые пакеты",
    ],
    symptomHint: "Смена сезона, вибрация руля после ямы, падение давления",
    works: [
      { title: "Комплексный шиномонтаж 4 колёс R14–R16", priceFrom: 1800, duration: "40 мин" },
      { title: "Комплексный шиномонтаж 4 колёс R17–R19", priceFrom: 2400, duration: "45 мин" },
      { title: "Балансировка 4 колёс", priceFrom: 1100, duration: "25 мин" },
      { title: "Ремонт прокола жгутом / грибком", priceFrom: 650, duration: "20 мин" },
    ],
  },
];

export const MAIN_PRICE_HIGHLIGHTS: PriceRow[] = [
  { id: "p1", category: "ТО", title: "Замена масла ДВС и фильтра", priceFrom: 1200, duration: "40 мин", serviceSlug: "to" },
  { id: "p2", category: "ТО", title: "Комплексное ТО (масло + 3 фильтра)", priceFrom: 2400, duration: "60 мин", serviceSlug: "to" },
  { id: "p3", category: "Диагностика", title: "Компьютерная диагностика ЭБУ", priceFrom: 1200, duration: "30 мин", serviceSlug: "diagnostics" },
  { id: "p4", category: "Ходовая", title: "Осмотр ходовой на подъёмнике", priceFrom: 900, duration: "30 мин", serviceSlug: "diagnostics" },
  { id: "p5", category: "Тормоза", title: "Замена передних тормозных колодок", priceFrom: 1500, duration: "45 мин", serviceSlug: "brakes" },
  { id: "p6", category: "Ходовая", title: "Замена стойки стабилизатора", priceFrom: 900, duration: "30 мин", serviceSlug: "suspension" },
  { id: "p7", category: "Кондиционер", title: "Заправка автокондиционера R134a", priceFrom: 2200, duration: "45 мин", serviceSlug: "ac" },
  { id: "p8", category: "Шиномонтаж", title: "Сезонная переобувка R14–R16 (4 колеса)", priceFrom: 1800, duration: "40 мин", serviceSlug: "tires" },
];

export const FULL_PRICE_LIST: PriceRow[] = SERVICES.flatMap((service) =>
  service.works.map((work, index) => ({
    id: `${service.slug}-${index + 1}`,
    category: service.shortName,
    title: work.title,
    priceFrom: work.priceFrom,
    duration: work.duration,
    serviceSlug: service.slug,
  })),
);

export const DEMO_SCHEDULE: DemoDaySchedule[] = [
  {
    id: "today",
    label: "Сегодня",
    dateLabel: "3 дек, чт",
    slots: [
      { time: "10:30", bay: "Пост №1", available: false },
      { time: "12:00", bay: "Пост №2", available: true },
      { time: "13:30", bay: "Пост №1", available: true },
      { time: "15:00", bay: "Пост №3", available: false },
      { time: "16:30", bay: "Пост №2", available: true },
      { time: "18:00", bay: "Пост №1", available: true },
      { time: "19:30", bay: "Пост №3", available: true },
    ],
  },
  {
    id: "tomorrow",
    label: "Завтра",
    dateLabel: "4 дек, пт",
    slots: [
      { time: "09:00", bay: "Пост №1", available: true },
      { time: "10:30", bay: "Пост №2", available: true },
      { time: "12:00", bay: "Пост №1", available: false },
      { time: "14:00", bay: "Пост №3", available: true },
      { time: "15:30", bay: "Пост №2", available: true },
      { time: "17:00", bay: "Пост №1", available: true },
      { time: "19:00", bay: "Пост №2", available: true },
    ],
  },
  {
    id: "day3",
    label: "Суббота",
    dateLabel: "5 дек, сб",
    slots: [
      { time: "09:30", bay: "Пост №1", available: true },
      { time: "11:00", bay: "Пост №2", available: false },
      { time: "12:30", bay: "Пост №3", available: true },
      { time: "14:30", bay: "Пост №1", available: true },
      { time: "16:00", bay: "Пост №2", available: true },
      { time: "18:00", bay: "Пост №3", available: false },
    ],
  },
  {
    id: "day4",
    label: "Воскресенье",
    dateLabel: "6 дек, вс",
    slots: [
      { time: "10:00", bay: "Пост №1", available: true },
      { time: "11:30", bay: "Пост №2", available: true },
      { time: "13:00", bay: "Пост №1", available: true },
      { time: "15:00", bay: "Пост №3", available: true },
      { time: "17:30", bay: "Пост №2", available: true },
    ],
  },
];

export const REVIEWS: ReviewItem[] = [
  {
    id: "r1",
    author: "Дмитрий К. (демо-отзыв)",
    car: "Kia Sportage, 2019",
    source: "Яндекс Карты",
    rating: 5,
    dateLabel: "Пример карточки отзыва",
    text: "Удобно, что сразу на сайте выбрал окно на 16:30 и увидел стоимость замены передних колодок. Приехал к назначенному часу — заехал в бокс без ожидания.",
  },
  {
    id: "r2",
    author: "Марина С. (демо-отзыв)",
    car: "VW Polo, 2021",
    source: "2ГИС",
    rating: 5,
    dateLabel: "Пример карточки отзыва",
    text: "Делала плановое ТО и диагностику перед дальней дорогой. Мастер показал старый фильтр и объяснил, что нужно сделать сейчас, а что спокойно доживёт до весны.",
  },
  {
    id: "r3",
    author: "Игорь П. (демо-отзыв)",
    car: "Hyundai Creta, 2020",
    source: "Яндекс Карты",
    rating: 5,
    dateLabel: "Пример карточки отзыва",
    text: "Без регистрации и лишних звонков записался в Telegram-подтверждение на шиномонтаж. За 40 минут переобули и проверили давление.",
  },
];

export const PROMOS: PromoItem[] = [
  {
    id: "promo-1",
    badge: "Для первого визита · Демо",
    title: "Осмотр ходовой на подъёмнике при прохождении планового ТО",
    benefit: "Включено (0 ₽ вместо 900 ₽)",
    details:
      "При записи через онлайн-форму на замену масла и фильтров мастер бесплатно проверит подвеску, рулевые тяги и тормозные колодки.",
    validLabel: "Пример бессрочной акции для новых клиентов",
    serviceSlug: "to",
  },
  {
    id: "promo-2",
    badge: "Сезонное предложение · Демо",
    title: "Комплексная проверка перед трассой или зимой",
    benefit: "1 490 ₽ фиксированно",
    details:
      "Проверка АКБ нагрузочной вилкой, плотности антифриза, состояния ремней, тормозной системы и чтение ошибок ЭБУ.",
    validLabel: "Пример сезонной акции",
    serviceSlug: "diagnostics",
  },
  {
    id: "promo-3",
    badge: "Климат · Демо",
    title: "Заправка кондиционера + антибактериальная чистка салона",
    benefit: "Скидка 15% на комплект",
    details:
      "Вакуумирование, тест герметичности, точная заправка R134a и устранение запахов в воздуховодах за один визит.",
    validLabel: "Пример пакетного предложения",
    serviceSlug: "ac",
  },
];

export const FAQS: FaqItem[] = [
  {
    id: "faq-1",
    question: "Сколько времени занимает запись на сайте?",
    answer:
      "Около 30 секунд: выбираете услугу, марку и модель автомобиля, свободное время в графике постов и оставляете имя с телефоном. Регистрация и пароль не требуются.",
  },
  {
    id: "faq-2",
    question: "Точная ли цена указана на сайте и в калькуляторе?",
    answer:
      "На сайте указаны ориентиры «от N ₽» за базовые работы. Итоговая стоимость согласовывается мастером до начала ремонта после осмотра на подъёмнике.",
  },
  {
    id: "faq-3",
    question: "Что если я приеду к выбранному времени?",
    answer:
      "Выбранное окно бронирует конкретный пост на это время, поэтому вам не нужно стоять в живой очереди.",
  },
  {
    id: "faq-4",
    question: "Как получить подтверждение и задать вопрос мастеру?",
    answer:
      "После выбора слота можно получить подтверждение по звонку, в Telegram или в отечественном мессенджере MAX — без привязки к WhatsApp.",
  },
  {
    id: "faq-5",
    question: "Можно ли приехать со своими запчастями?",
    answer:
      "Да, вы можете привезти свои расходники и детали либо заказать их через наш склад с гарантией подбора по VIN.",
  },
  {
    id: "faq-6",
    question: "Это реальный автосервис или демонстрационный проект?",
    answer:
      "Это демонстрационный сайт на вымышленном бренде «Автосервис Пример» (Люберцы). Все реквизиты, отзывы и расписание в демо — тестовые данные, формы не передают реальные персональные данные.",
  },
];
