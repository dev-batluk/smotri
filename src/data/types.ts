import { z } from "zod";

export const GenderCategorySchema = z.enum(["female", "male"]);
export type GenderCategory = z.infer<typeof GenderCategorySchema>;

export const ModelTabSchema = z.enum(["all", "female", "male", "kids", "paired"]);
export type ModelTab = z.infer<typeof ModelTabSchema>;

export const ModelItemSchema = z.object({
  id: z.string().min(1),
  name: z.string().min(1),
  category: GenderCategorySchema,
  badge: z.string().min(1).optional(),
  minSkuNote: z.string().min(1),
  isFromOneSku: z.boolean(),
  shootsLingerie: z.boolean(),
  size: z.string().min(1),
  heightCm: z.number().int().positive(),
  shoeSize: z.number().int().positive(),
  measurements: z.string().min(1),
  measurementLabel: z.string().min(1),
  isCutout: z.boolean(),
  image: z.string().min(1),
  gallery: z.array(z.string().min(1)).min(1),
});
export type ModelItem = z.infer<typeof ModelItemSchema>;

export const KidsProfileSchema = z.object({
  id: z.string().min(1),
  title: z.string().min(1),
  ageRange: z.string().min(1),
  heightRange: z.string().min(1),
  note: z.string().min(1),
  isCutout: z.boolean(),
  image: z.string().min(1),
});
export type KidsProfile = z.infer<typeof KidsProfileSchema>;

export const PairedScenarioSchema = z.object({
  id: z.string().min(1),
  title: z.string().min(1),
  subtitle: z.string().min(1),
  note: z.string().min(1),
  isCutout: z.boolean(),
  image: z.string().min(1),
});
export type PairedScenario = z.infer<typeof PairedScenarioSchema>;

export const PhotoTariffIdSchema = z.enum(["catalog", "lifestyle", "predmetka"]);
export type PhotoTariffId = z.infer<typeof PhotoTariffIdSchema>;

export const PhotoFormatVariantSchema = z.enum(["standard", "mini", "withModel"]);
export type PhotoFormatVariant = z.infer<typeof PhotoFormatVariantSchema>;

export const PhotoTariffSchema = z.object({
  id: PhotoTariffIdSchema,
  index: z.string().min(1),
  title: z.string().min(1),
  minPriceLabel: z.string().min(1),
  summary: z.string().min(1),
  includedLabel: z.string().min(1),
  backgroundsLabel: z.string().min(1),
  benefitsLabel: z.string().min(1),
  pricingLines: z.array(z.string().min(1)).min(1),
  images: z.array(z.string().min(1)).min(1),
  heroDirectionImages: z.array(z.string().min(1)).min(1),
});
export type PhotoTariff = z.infer<typeof PhotoTariffSchema>;

export const VideoTariffIdSchema = z.enum([
  "marketplace",
  "product-review",
  "content-factory",
  "business-reels",
]);
export type VideoTariffId = z.infer<typeof VideoTariffIdSchema>;

export const VideoTariffSchema = z.object({
  id: VideoTariffIdSchema,
  index: z.string().min(1),
  title: z.string().min(1),
  mode: z.enum(["per-sku", "package"]),
  priceHeadline: z.string().min(1),
  pricingLines: z.array(z.string().min(1)).min(1),
  formats: z.string().min(1),
  details: z.string().min(1),
});
export type VideoTariff = z.infer<typeof VideoTariffSchema>;

export const AddonIdSchema = z.enum([
  "aiFirstPhoto",
  "wbReview",
  "secondLook",
  "outsideStudio",
  "allRawSources",
  "infographics",
  "lingerie",
  "swimwear",
  "complexPredmetka",
  "productVideoWithPhoto",
  "productVideoComplex",
  "productVideoProCam",
]);
export type AddonId = z.infer<typeof AddonIdSchema>;

export const PortfolioCategorySchema = z.enum([
  "catalog",
  "lifestyle",
  "lingerie-sport",
  "predmetka",
  "video",
]);
export type PortfolioCategory = z.infer<typeof PortfolioCategorySchema>;

export const PortfolioFilterSchema = z.enum([
  "all",
  "catalog",
  "lifestyle",
  "lingerie-sport",
  "predmetka",
  "video",
]);
export type PortfolioFilter = z.infer<typeof PortfolioFilterSchema>;

export const PortfolioCaseSchema = z.object({
  id: z.string().min(1),
  slug: z.string().min(1),
  category: PortfolioCategorySchema,
  categoryLabel: z.string().min(1),
  title: z.string().min(1),
  modelName: z.string().min(1),
  formatNote: z.string().min(1),
  coverImage: z.string().min(1),
  frames: z.array(z.string().min(1)).min(1),
});
export type PortfolioCase = z.infer<typeof PortfolioCaseSchema>;

export const VideoShowcaseItemSchema = z.object({
  id: z.string().min(1),
  title: z.string().min(1),
  formatLabel: z.string().min(1),
  durationLabel: z.string().min(1),
  mp4: z.string().min(1),
  webm: z.string().min(1),
  poster: z.string().min(1),
  note: z.string().min(1),
});
export type VideoShowcaseItem = z.infer<typeof VideoShowcaseItemSchema>;

export const CalculatorModeSchema = z.enum(["sku", "packages"]);
export type CalculatorMode = z.infer<typeof CalculatorModeSchema>;

export const SkuServiceKindSchema = z.enum([
  "catalog",
  "lifestyle",
  "predmetka",
  "video-marketplace",
  "video-product",
]);
export type SkuServiceKind = z.infer<typeof SkuServiceKindSchema>;

export const PackageKindSchema = z.enum(["content-factory", "business-reels"]);
export type PackageKind = z.infer<typeof PackageKindSchema>;

export const GarmentCategorySchema = z.enum(["standard", "lingerie", "swimwear"]);
export type GarmentCategory = z.infer<typeof GarmentCategorySchema>;

export interface CalculatorState {
  mode: CalculatorMode;
  service: SkuServiceKind;
  skuCount: number;
  photoVariant: PhotoFormatVariant;
  garmentCategory: GarmentCategory;
  selectedModelId: string | null;
  complexComposition: boolean;
  secondLook: boolean;
  outsideStudio: boolean;
  allRawSources: boolean;
  wbReviewCount: number;
  infographicSlides: number;
  addProductVideoWithPhoto: boolean;
  productVideoComplex: boolean;
  productVideoProCam: boolean;
  packageKind: PackageKind;
  packageProCam: boolean;
  packageNeedModel: boolean;
  packageComment: string;
}

export interface ReceiptLine {
  label: string;
  amount: number;
  isFromPrefix?: boolean;
  isFree?: boolean;
  note?: string;
}

export interface CalculatorResult {
  total: number;
  isFromTotal: boolean;
  lines: ReceiptLine[];
  notices: string[];
  perSkuEffective: number | null;
}
