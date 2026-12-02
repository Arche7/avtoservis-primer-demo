"use client";

import { useState } from "react";
import { HeroSection } from "@/components/HeroSection";
import { ManifestoSection } from "@/components/ManifestoSection";
import { ServicesShowcaseSection } from "@/components/ServicesShowcaseSection";
import { PricingAndCalculatorSection } from "@/components/PricingAndCalculatorSection";
import { EditorialCraftSection } from "@/components/EditorialCraftSection";
import { BookingWizard, type BookingPreselection } from "@/components/BookingWizard";
import { TrustSection } from "@/components/TrustSection";
import { ContactsMapSection } from "@/components/ContactsMapSection";
import { FaqSection } from "@/components/FaqSection";
import { FinalCtaSection } from "@/components/FinalCtaSection";

export function HomeClient() {
  const [preselection, setPreselection] = useState<BookingPreselection | null>(null);

  const scrollToBooking = () => {
    const el = document.getElementById("booking");
    el?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const handleQuickSlotPick = (dayId: string, time: string) => {
    setPreselection({ dayId, time, nonce: Date.now() });
    scrollToBooking();
  };

  const handleSelectServiceForBooking = (serviceSlug: string) => {
    setPreselection({ serviceSlug, nonce: Date.now() });
    scrollToBooking();
  };

  return (
    <>
      <HeroSection onQuickSlotPick={handleQuickSlotPick} onJumpToBooking={scrollToBooking} />
      <ManifestoSection />
      <ServicesShowcaseSection onSelectServiceForBooking={handleSelectServiceForBooking} />
      <PricingAndCalculatorSection onSelectServiceForBooking={handleSelectServiceForBooking} />
      <EditorialCraftSection onSelectServiceForBooking={handleSelectServiceForBooking} />
      <BookingWizard preselection={preselection} />
      <TrustSection />
      <ContactsMapSection />
      <FaqSection />
      <FinalCtaSection onJumpToBooking={scrollToBooking} />
    </>
  );
}
