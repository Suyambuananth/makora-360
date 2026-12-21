"use client";

import React, { createContext, useContext, useState, useCallback } from "react";
import type { DesignType, ServiceCategorySlug } from "@/types";

export interface OrderPreset {
  serviceCategory?: ServiceCategorySlug | "";
  productName?: string;
  designType?: DesignType;
}

interface OrderContextValue {
  isOpen: boolean;
  preset: OrderPreset;
  openOrderDrawer: (preset?: OrderPreset) => void;
  closeOrderDrawer: () => void;
}

const OrderContext = createContext<OrderContextValue | undefined>(undefined);

export function OrderProvider({ children }: { children: React.ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [preset, setPreset] = useState<OrderPreset>({});

  const openOrderDrawer = useCallback((nextPreset?: OrderPreset) => {
    setPreset(nextPreset ?? {});
    setIsOpen(true);
  }, []);

  const closeOrderDrawer = useCallback(() => {
    setIsOpen(false);
  }, []);

  return (
    <OrderContext.Provider value={{ isOpen, preset, openOrderDrawer, closeOrderDrawer }}>
      {children}
    </OrderContext.Provider>
  );
}

export function useOrderDrawer() {
  const ctx = useContext(OrderContext);
  if (!ctx) {
    throw new Error("useOrderDrawer must be used inside OrderProvider");
  }
  return ctx;
}
