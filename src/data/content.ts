import type { PortfolioFilter } from "./types";

export interface IncludedItem {
  index: string;
  title: string;
  detail: string;
}

export interface WhyUsItem {
  index: string;
  title: string;
  detail: string;
}

export interface WorkStep {
  step: string;
  title: string;
  description: string;
  meta: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const STUDIO_CONTACTS = {
  brand: "SMOTRI",
  city: "Нижний Новгород",
  deliveryLine: "Нижний Новгород • Доставка товара через WB, СДЭК, Яндекс, курьером • Готовность до 4 рабочих дней",
  telegramManagerHandle: "@smotri_manager",
  telegramManagerUrl: "https://t.me/smotri_manager",
  telegramChannelHandle: "@smotri_prod",
  telegramChannelUrl: "https://t.me/smotri_prod",
  instagramHandle: "@smotri.prod",
  instagramUrl: "https://instagram.com/smotri.prod",
} as const;

export const HERO_TRIGGERS: readonly string[] = [
  "Всё включено в цену тарифа",
  "Готовность до 4 рабочих дней",
  "AI-генерация 1-го фото бесплатно",
];

export const DIRECTIONS_BAND = [
  {
    id: "catalog" as const,
    title: "Каталог",
    price: "от 4 800 ₽/арт",
    format: "12–15 фото + видео",
    image: "/media/tariffs/catalog-1.webp",
    targetService: "catalog" as const,
  },
  {
    id: "lifestyle" as const,
    title: "Lifestyle + UGC",
    price: "от 5 000 ₽/арт",
    format: "Интерьер / улица",
    image: "/media/tariffs/lifestyle-1.webp",
    targetService: "lifestyle" as const,
  },
  {
    id: "predmetka" as const,
    title: "Предметка",
    price: "от 2 000 ₽/арт",
    format: "5 фото + видео",
    image: "/media/tariffs/predmetka-1.webp",
    targetService: "predmetka" as const,
  },
  {
    id: "video" as const,
    title: "Видео и Reels",
    price: "от 1 500 ₽/арт",
    format: "3×4 и 16×9",
    image: "/media/hero/dir-sport-1.webp",
    targetService: "video-marketplace" as const,
  },
] as const;

export const INCLUDED_ITEMS: readonly IncludedItem[] = [
  { index: "01", title: "Фотограф", detail: "Постановка света и контроль посадки товара" },
  { index: "02", title: "Студия", detail: "Подбор циклорамы или интерьерного зала под бренд" },
  { index: "03", title: "Модель с макияжем и укладкой", detail: "Полная подготовка образа к съёмке" },
  { index: "04", title: "Приём и отпаривание товара", detail: "Проверяем и приводим изделия в идеальный вид" },
  { index: "05", title: "Работа по ТЗ или помощь с идеей", detail: "Соберём референсы, если ТЗ ещё нет" },
  { index: "06", title: "Стилизация образов", detail: "Обувь, аксессуары и сочетания из гардероба студии" },
  { index: "07", title: "Полная ретушь и цветокоррекция", detail: "Точная передача оттенка и фактуры ткани" },
  { index: "08", title: "Обзорное видео", detail: "Динамичный ролик 3×4 или 16×9 входит в фото-тариф" },
];

export const WHY_US_ITEMS: readonly WhyUsItem[] = [
  {
    index: "01",
    title: "Съёмка с воронкой продаж",
    detail: "Продумываем кадры под обложку, раскрытие преимуществ и допродажные слайды карточки.",
  },
  {
    index: "02",
    title: "От 1 артикула",
    detail: "Не нужно ждать крупную партию — запускаем съёмку даже на один тестовый товар.",
  },
  {
    index: "03",
    title: "Фиксированные цены",
    detail: "Прозрачный прайс без скрытых доплат за студию, визажиста или отпаривание.",
  },
  {
    index: "04",
    title: "Скидки и бонусы за объём",
    detail: "Снижение цены уже от 5 артикулов, а AI-генерация 1-го фото — бесплатно к заказу.",
  },
  {
    index: "05",
    title: "Успешные кейсы",
    detail: "Сотни отснятых карточек одежды, белья, спорта, обуви, аксессуаров и товаров для дома.",
  },
  {
    index: "06",
    title: "Готовность до 4 рабочих дней",
    detail: "Быстрая отдача готовых материалов в ретуши без затяжных очередей.",
  },
];

export const WORK_STEPS: readonly WorkStep[] = [
  {
    step: "01",
    title: "Заявка и ТЗ",
    description:
      "Выбираете тариф и модель в калькуляторе, отправляете расчёт менеджеру в @smotri_manager. Если чёткого ТЗ нет — помогаем собрать идею и референсы.",
    meta: "Фиксация формата и даты",
  },
  {
    step: "02",
    title: "Доставка товара в Нижний Новгород",
    description:
      "Отправляете товар любым удобным способом: на ПВЗ Wildberries, СДЭК, Яндекс Доставкой или курьером по городу. Мы принимаем, проверяем и отпариваем изделия.",
    meta: "WB • СДЭК • Яндекс • Курьер",
  },
  {
    step: "03",
    title: "Съёмка под ключ",
    description:
      "В назначенный день снимаем фото и видео с профессиональной стилизацией, светом и контролем деталей по вашему ТЗ и воронке продаж карточки.",
    meta: "Фото + видео + стилизация",
  },
  {
    step: "04",
    title: "Готовые материалы до 4 рабочих дней",
    description:
      "Получаете ссылку на отборные кадры с полной ретушью, цветокоррекцией и смонтированным видео. При необходимости — добавляем инфографику и отправляем товар обратно.",
    meta: "Срок отдачи <= 4 рабочих дня",
  },
];

export const PORTFOLIO_FILTERS: readonly { id: PortfolioFilter; label: string }[] = [
  { id: "all", label: "Все" },
  { id: "catalog", label: "Каталог" },
  { id: "lifestyle", label: "Lifestyle" },
  { id: "lingerie-sport", label: "Бельё и спорт" },
  { id: "predmetka", label: "Предметка" },
  { id: "video", label: "Видео" },
];

export const FAQ_ITEMS: readonly FaqItem[] = [
  {
    id: "delivery",
    question: "Как передать товар на съёмку, если мы из другого города?",
    answer:
      "Студия работает в Нижнем Новгороде, и мы регулярно снимаем для брендов со всей России. Вы можете отправить товар через ПВЗ Wildberries, СДЭК, Яндекс Доставку или курьером. После съёмки аккуратно упакуем и отправим изделия обратно.",
  },
  {
    id: "turnaround",
    question: "За какой срок я получу готовые фото и видео?",
    answer:
      "Готовые материалы в полной ретуши, цветокоррекции и с обзорным видео отдаём в срок до 4 рабочих дней после съёмки.",
  },
  {
    id: "min-sku",
    question: "Можно ли заказать съёмку всего от 1 артикула?",
    answer:
      "Да, мы берём заказы от 1 артикула. При этом модель Анастасия (ТОП, основатель) стабильно снимает от 1 артикула, а для части моделей из базы действует минимальный объём артикулов — точную доступность под вашу дату подтвердит менеджер.",
  },
  {
    id: "models-rare",
    question: "Что делать, если нужен редкий типаж или модель +SIZE?",
    answer:
      "Помимо основной базы, мы бесплатно подбираем редкие типажи и моделей +SIZE под ваш запрос и категорию товара. Просто укажите пожелания при отправке расчёта.",
  },
  {
    id: "included-all",
    question: "Что именно входит в стоимость фото-тарифа? Нужно ли доплачивать за студию и визаж?",
    answer:
      "Доплачивать отдельно не нужно: в цену уже включены работа фотографа, аренда студии (для выездных кафе/улицы/спортзала +1 500 ₽/арт), модель с макияжем и укладкой, приём и отпаривание товара, стилизация образов, ретушь и обзорное видео.",
  },
  {
    id: "ai-bonus",
    question: "Как работает бесплатная AI-генерация 1-го фото?",
    answer:
      "При заказе любой съёмки вы получаете AI-генерацию 1-го фото бесплатно — например, для теста альтернативного фона на главную обложку карточки.",
  },
];
