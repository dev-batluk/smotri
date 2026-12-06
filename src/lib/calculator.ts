import type {
  CalculatorResult,
  CalculatorState,
  ModelItem,
  ReceiptLine,
} from "@/data/types";

export const DEFAULT_CALCULATOR_STATE: CalculatorState = {
  mode: "sku",
  service: "catalog",
  skuCount: 5,
  photoVariant: "standard",
  garmentCategory: "standard",
  selectedModelId: "anastasia",
  complexComposition: false,
  secondLook: false,
  outsideStudio: false,
  allRawSources: false,
  wbReviewCount: 0,
  infographicSlides: 0,
  addProductVideoWithPhoto: false,
  productVideoComplex: false,
  productVideoProCam: false,
  packageKind: "content-factory",
  packageProCam: false,
  packageNeedModel: true,
  packageComment: "",
};

export function formatRub(amount: number): string {
  return `${new Intl.NumberFormat("ru-RU").format(amount)} ₽`;
}

export function calculateOrder(
  state: CalculatorState,
  selectedModel: ModelItem | null
): CalculatorResult {
  const lines: ReceiptLine[] = [];
  const notices: string[] = [];
  let isFromTotal = false;

  if (state.mode === "packages") {
    const isFactory = state.packageKind === "content-factory";
    const basePrice = isFactory ? 20000 : 15000;
    isFromTotal = true;

    lines.push({
      label: isFactory
        ? "Контент-завод для брендов (пакет видео)"
        : "Видео / Reels для бизнеса (пакет видео)",
      amount: basePrice,
      isFromPrefix: true,
      note: isFactory
        ? "Тренды, сценарии, мобильная съёмка, модель, образы, монтаж"
        : "Идеи и сценарии под нишу, съёмка, координация, монтаж",
    });

    if (!isFactory && state.packageProCam) {
      notices.push("Запрошена профессиональная камера — точную смету уточнит менеджер.");
    }
    if (!isFactory && state.packageNeedModel) {
      notices.push("В пакет включён подбор модели под задачу.");
    }
    if (state.infographicSlides > 0) {
      lines.push({
        label: `Инфографика (${state.infographicSlides} сл. × 300 ₽)`,
        amount: state.infographicSlides * 300,
      });
    }
    if (state.wbReviewCount > 0) {
      lines.push({
        label: `Фото-видео отзыв на WB (${state.wbReviewCount} шт. × 1 000 ₽)`,
        amount: state.wbReviewCount * 1000,
      });
    }

    lines.push({
      label: "AI-генерация 1-го фото",
      amount: 0,
      isFree: true,
      note: "В подарок при заказе",
    });

    const total = lines.reduce((sum, l) => sum + l.amount, 0);
    return { total, isFromTotal, lines, notices, perSkuEffective: null };
  }

  const sku = Math.max(1, Math.min(100, Math.round(state.skuCount)));
  const isPhotoService =
    state.service === "catalog" ||
    state.service === "lifestyle" ||
    state.service === "predmetka";

  if (state.service === "catalog") {
    if (state.photoVariant === "mini") {
      lines.push({
        label: `Каталог — мини-пакет 5 кадров (${sku} арт × 3 000 ₽)`,
        amount: sku * 3000,
      });
    } else {
      const unit = sku >= 5 ? 4800 : 5300;
      lines.push({
        label: `Каталог (${sku} арт × ${formatRub(unit)})`,
        amount: sku * unit,
        note: sku >= 5 ? "Скидка от 5 арт на 1 модель" : "Тариф 1–4 арт",
      });
    }
  } else if (state.service === "lifestyle") {
    if (state.photoVariant === "mini") {
      lines.push({
        label: `Lifestyle + UGC — 5 кадров под сезон (${sku} арт × 3 500 ₽)`,
        amount: sku * 3500,
      });
    } else {
      const unit = sku >= 5 ? 5000 : 5500;
      lines.push({
        label: `Lifestyle + UGC (${sku} арт × ${formatRub(unit)})`,
        amount: sku * unit,
        note: sku >= 5 ? "Скидка от 5 арт на 1 модель" : "Тариф 1–4 арт",
      });
    }
  } else if (state.service === "predmetka") {
    if (state.photoVariant === "withModel") {
      lines.push({
        label: `Предметка с моделью, 5–6 кадров (${sku} арт × 3 000 ₽)`,
        amount: sku * 3000,
      });
    } else {
      const unit = sku >= 5 ? 2000 : 2500;
      lines.push({
        label: `Предметка (${sku} арт × ${formatRub(unit)})`,
        amount: sku * unit,
        note: sku >= 5 ? "Скидка от 5 арт" : "Тариф 1–4 арт",
      });
    }

    if (state.complexComposition) {
      isFromTotal = true;
      lines.push({
        label: `Сложные композиции / составной товар (${sku} арт × от 500 ₽)`,
        amount: sku * 500,
        isFromPrefix: true,
      });
    }

    if (sku >= 15) {
      notices.push(
        "От 15 артикулов в Предметке действуют индивидуальные условия — менеджер подготовит персональную скидку."
      );
    }
  } else if (state.service === "video-marketplace") {
    lines.push({
      label: `Видео для маркетплейсов отдельно (${sku} арт × 1 500 ₽)`,
      amount: sku * 1500,
      note: "3×4 или 16×9, 13–17 сек, без музыки",
    });
  } else if (state.service === "video-product") {
    lines.push({
      label: `Товарные / обзорные видео отдельно (${sku} арт × 3 000 ₽)`,
      amount: sku * 3000,
      note: sku >= 5 ? "От 5 арт действует скидка по объёму" : "До 60 сек, сценарий, озвучка/музыка",
    });
    if (sku >= 5) {
      notices.push("От 5 артикулов на товарные видео действует скидка за объём — точную сумму назовёт менеджер.");
    }
    if (state.productVideoComplex) {
      isFromTotal = true;
      lines.push({
        label: `Сложный товар (${sku} арт × от 500 ₽)`,
        amount: sku * 500,
        isFromPrefix: true,
      });
    }
    if (state.productVideoProCam) {
      lines.push({
        label: `Профессиональная камера (${sku} арт × 1 000 ₽)`,
        amount: sku * 1000,
      });
    }
  }

  // Add-ons applicable to photo & general SKU mode
  if (isPhotoService) {
    if (state.garmentCategory === "lingerie") {
      lines.push({
        label: `Категория: нижнее бельё (${sku} арт × 1 000 ₽)`,
        amount: sku * 1000,
      });
    } else if (state.garmentCategory === "swimwear") {
      lines.push({
        label: `Категория: купальники (${sku} арт × 500 ₽)`,
        amount: sku * 500,
      });
    }

    if (state.secondLook) {
      lines.push({
        label: `Второй образ на артикул (${sku} арт × 1 500 ₽)`,
        amount: sku * 1500,
      });
    }

    if (state.outsideStudio) {
      lines.push({
        label: `Съёмка вне студии: кафе / спортзал / улица (${sku} арт × 1 500 ₽)`,
        amount: sku * 1500,
      });
    }

    if (state.allRawSources) {
      lines.push({
        label: `Все исходники (${sku} арт × 500 ₽)`,
        amount: sku * 500,
      });
    }

    if (state.addProductVideoWithPhoto) {
      lines.push({
        label: `Товарное / обзорное видео при фотосъёмке (${sku} арт × 2 500 ₽)`,
        amount: sku * 2500,
      });
      if (state.productVideoComplex) {
        isFromTotal = true;
        lines.push({
          label: `Сложный товар в видео (${sku} арт × от 500 ₽)`,
          amount: sku * 500,
          isFromPrefix: true,
        });
      }
      if (state.productVideoProCam) {
        lines.push({
          label: `Профессиональная камера для видео (${sku} арт × 1 000 ₽)`,
          amount: sku * 1000,
        });
      }
    }
  }

  if (state.wbReviewCount > 0) {
    lines.push({
      label: `Фото-видео отзыв на WB (${state.wbReviewCount} шт. × 1 000 ₽)`,
      amount: state.wbReviewCount * 1000,
      note: "Выкуп + 3 фото + видео",
    });
  }

  if (state.infographicSlides > 0) {
    lines.push({
      label: `Инфографика (${state.infographicSlides} сл. × 300 ₽)`,
      amount: state.infographicSlides * 300,
    });
  }

  // Free bonus always included on order
  lines.push({
    label: "AI-генерация 1-го фото",
    amount: 0,
    isFree: true,
    note: "Бесплатно при заказе съёмки",
  });

  // Model soft notice
  if (selectedModel && !selectedModel.isFromOneSku && sku < 5 && isPhotoService) {
    notices.push(
      `Модель ${selectedModel.name}: для части моделей действует минимальный объём артикулов — доступность на ${sku} арт подтвердит менеджер (Анастасия снимает от 1 арт).`
    );
  }

  if (
    selectedModel &&
    !selectedModel.shootsLingerie &&
    (state.garmentCategory === "lingerie" || state.garmentCategory === "swimwear")
  ) {
    notices.push(
      `Модель ${selectedModel.name} не снимает бельё/купальники — менеджер предложит подходящую модель или выберите модель с пометкой «бельё/купальники».`
    );
  }

  const total = lines.reduce((sum, line) => sum + line.amount, 0);
  const perSkuEffective = Math.round(total / sku);

  return {
    total,
    isFromTotal,
    lines,
    notices,
    perSkuEffective,
  };
}

export function buildOrderText(
  state: CalculatorState,
  result: CalculatorResult,
  selectedModel: ModelItem | null
): string {
  const header = "Здравствуйте! Хочу рассчитать и забронировать съёмку в SMOTRI.";
  const modeLine =
    state.mode === "packages"
      ? "Режим: Пакеты видео для брендов и бизнеса"
      : `Режим: По артикулам (${state.skuCount} арт.)`;

  const modelLine =
    state.mode === "sku"
      ? `Модель: ${
          selectedModel
            ? `${selectedModel.name} (${selectedModel.size}, рост ${selectedModel.heightCm} см)`
            : "Подбор модели / не выбрана"
        }`
      : state.packageKind === "business-reels"
        ? `Модель: ${state.packageNeedModel ? "Нужна модель" : "Без модели (сотрудники / продукт)"}`
        : "Модель: Включена в пакет контент-завода";

  const breakdown = result.lines
    .map((line) => {
      if (line.isFree) return `— ${line.label}: бесплатно`;
      const prefix = line.isFromPrefix ? "от " : "";
      return `— ${line.label}: ${prefix}${formatRub(line.amount)}`;
    })
    .join("\n");

  const totalStr = `${result.isFromTotal ? "от " : ""}${formatRub(result.total)}`;
  const notesStr =
    result.notices.length > 0
      ? `\n\nПримечания:\n${result.notices.map((n) => `• ${n}`).join("\n")}`
      : "";
  const commentStr = state.packageComment.trim()
    ? `\n\nКомментарий: ${state.packageComment.trim()}`
    : "";

  return `${header}\n\n${modeLine}\n${modelLine}\n\nСостав расчёта:\n${breakdown}\n\nИтого ориентировочно: ${totalStr}${notesStr}${commentStr}\n\nПодскажите, пожалуйста, ближайшие доступные даты съёмки.`;
}

export function buildTelegramUrl(orderText: string): string {
  return `https://t.me/smotri_manager?text=${encodeURIComponent(orderText)}`;
}
