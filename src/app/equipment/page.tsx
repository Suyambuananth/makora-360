import React from "react";
import { EquipmentPageClient } from "@/components/equipment/EquipmentPageClient";

export const metadata = {
  title: "Equipment — MAKORA 360",
  description:
    "Explore the Creality and Elegoo 3D printers powering precision fabrication at MAKORA 360.",
};

export default function EquipmentPage() {
  return <EquipmentPageClient />;
}
