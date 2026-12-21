"use client";

import React from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { OrderForm } from "@/components/order/OrderForm";
import { useOrderDrawer } from "@/components/providers/OrderContext";

export function OrderDrawer() {
  const { isOpen, preset, closeOrderDrawer } = useOrderDrawer();

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && closeOrderDrawer()}>
      <DialogContent className="max-w-2xl bg-cream-light">
        <div className="mb-5 space-y-2 pr-8">
          <Badge variant="coral">Custom Order Enquiry</Badge>
          <DialogTitle className="text-3xl">
            Bring your idea into the studio
          </DialogTitle>
          <DialogDescription>
            Choose a ready-made studio design or brief a bespoke piece. This frontend
            interface prepares an instant enquiry summary right in your browser.
          </DialogDescription>
        </div>

        <OrderForm
          compact
          initialService={preset.serviceCategory || "3d-printing"}
          initialProduct={preset.productName || ""}
          initialDesignType={preset.designType || "customised"}
          onSuccessClose={closeOrderDrawer}
        />
      </DialogContent>
    </Dialog>
  );
}
