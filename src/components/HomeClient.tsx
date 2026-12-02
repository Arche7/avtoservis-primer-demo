"use client";

import { useState } from "react";
import { HeroSection } from "@/components/HeroSection";
import { BookingWizard, type BookingPreselection } from "@/components/BookingWizard";
import { PricingPreview } from "@/components/PricingPreview";
import { PriceCalculator } from "@/components/PriceCalculator";
import { EditorialCraftSection } from "@/components/EditorialCraftSection";
import { TrustSection } from "@/components/TrustSection";
import { ContactsMapSection } from "@/components/ContactsMapSection";
import { FaqSection } from "@/components/FaqSection";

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
      <div className="swiss-grid-light">
        <BookingWizard preselection={preselection} />
        <PricingPreview onSelectServiceForBooking={handleSelectServiceForBooking} />
        <PriceCalculator onBookEstimated={handleSelectServiceForBooking} />
      </div>
      <EditorialCraftSection onSelectServiceForBooking={handleSelectServiceForBooking} />
      <div className="swiss-grid-light">
        <TrustSection />
        <ContactsMapSection />
        <FaqSection />
      </div>
    </>
  );
}
