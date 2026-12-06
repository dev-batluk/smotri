"use client";

import { useCallback, useMemo, useState } from "react";
import { MODELS } from "@/data/models";
import type {
  CalculatorMode,
  CalculatorState,
  PackageKind,
  PhotoFormatVariant,
  SkuServiceKind,
} from "@/data/types";
import { DEFAULT_CALCULATOR_STATE } from "@/lib/calculator";
import { Header } from "@/components/sections/Header";
import { HeroSection } from "@/components/sections/HeroSection";
import { DirectionsStrip } from "@/components/sections/DirectionsStrip";
import { ValueSection } from "@/components/sections/ValueSection";
import { TariffsSection } from "@/components/sections/TariffsSection";
import { CalculatorSection } from "@/components/sections/CalculatorSection";
import { ModelsSection } from "@/components/sections/ModelsSection";
import { VideoAndPortfolioSection } from "@/components/sections/VideoAndPortfolioSection";
import { StepsAndFaqSection } from "@/components/sections/StepsAndFaqSection";
import { Footer } from "@/components/sections/Footer";
import {
  CookieBanner,
  PrivacyModal,
} from "@/components/sections/LegalAndCookie";

export interface CalculatorPreset {
  mode?: CalculatorMode;
  service?: SkuServiceKind;
  photoVariant?: PhotoFormatVariant;
  packageKind?: PackageKind;
}

export function SmotriApp() {
  const [calcState, setCalcState] = useState<CalculatorState>(
    DEFAULT_CALCULATOR_STATE
  );
  const [userInteractedWithPreset, setUserInteractedWithPreset] =
    useState(false);
  const [privacyOpen, setPrivacyOpen] = useState(false);
  const [mobileCalcBarVisible, setMobileCalcBarVisible] = useState(false);

  const selectedModel = useMemo(
    () => MODELS.find((m) => m.id === calcState.selectedModelId) ?? null,
    [calcState.selectedModelId]
  );

  const scrollToSection = useCallback((id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, []);

  const handleSelectPreset = useCallback(
    (preset: CalculatorPreset) => {
      setCalcState((prev) => ({
        ...prev,
        mode: preset.mode ?? prev.mode,
        service: preset.service ?? prev.service,
        photoVariant: preset.photoVariant ?? prev.photoVariant,
        packageKind: preset.packageKind ?? prev.packageKind,
      }));
      setUserInteractedWithPreset(true);
      scrollToSection("calculator");
    },
    [scrollToSection]
  );

  const handleSelectDirection = useCallback(
    (service: SkuServiceKind) => {
      handleSelectPreset({ mode: "sku", service, photoVariant: "standard" });
    },
    [handleSelectPreset]
  );

  const handleSelectModel = useCallback(
    (modelId: string) => {
      setCalcState((prev) => ({
        ...prev,
        mode: "sku",
        selectedModelId: modelId,
      }));
      setUserInteractedWithPreset(true);
      scrollToSection("calculator");
    },
    [scrollToSection]
  );

  return (
    <div className="min-h-screen bg-canvas text-ink">
      <Header onJumpToCalculator={() => scrollToSection("calculator")} />

      <main>
        <HeroSection
          onJumpToCalculator={() => scrollToSection("calculator")}
          onJumpToModels={() => scrollToSection("models")}
          onSelectDirection={handleSelectDirection}
        />

        <DirectionsStrip onSelectDirection={handleSelectDirection} />

        <ValueSection />

        <TariffsSection onSelectPreset={handleSelectPreset} />

        <CalculatorSection
          state={calcState}
          onChange={setCalcState}
          selectedModel={selectedModel}
          onJumpToModels={() => scrollToSection("models")}
          showMobileSticky={userInteractedWithPreset}
          onMobileBarVisibleChange={setMobileCalcBarVisible}
          onOpenPrivacy={() => setPrivacyOpen(true)}
        />

        <ModelsSection
          selectedModelId={calcState.selectedModelId}
          onSelectModel={handleSelectModel}
          onJumpToCalculator={() => scrollToSection("calculator")}
        />

        <VideoAndPortfolioSection />

        <StepsAndFaqSection />
      </main>

      <Footer onOpenPrivacy={() => setPrivacyOpen(true)} />

      <CookieBanner
        onOpenPrivacy={() => setPrivacyOpen(true)}
        mobileCalcBarVisible={mobileCalcBarVisible}
      />

      <PrivacyModal
        open={privacyOpen}
        onClose={() => setPrivacyOpen(false)}
      />
    </div>
  );
}
