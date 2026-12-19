"use client";

import { Trash2 } from "lucide-react";

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogMedia,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";

export function DeleteProductDialog({
  open,
  onOpenChange,
  productName,
  onConfirm,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  productName?: string;
  onConfirm: () => Promise<void>;
}) {
  return (
    <AlertDialog open={open} onOpenChange={onOpenChange}>
      <AlertDialogContent className="overflow-hidden rounded-[28px] border-0 bg-white p-0 shadow-[0_30px_80px_rgba(15,23,42,0.2)] ring-1 ring-rose-100">
        <div className="h-1.5 bg-gradient-to-r from-rose-500 via-orange-400 to-amber-300" />
        <div className="relative overflow-hidden px-6 pt-6 pb-5">
          <div className="pointer-events-none absolute -top-10 -right-8 size-32 rounded-full bg-rose-400/20 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-12 -left-8 size-28 rounded-full bg-amber-300/25 blur-3xl" />
          <AlertDialogHeader className="relative gap-3">
            <AlertDialogMedia className="bg-gradient-to-br from-rose-500 to-orange-400 text-white shadow-[0_12px_28px_rgba(244,63,94,0.28)]">
              <Trash2 />
            </AlertDialogMedia>
            <AlertDialogTitle className="text-xl font-semibold tracking-tight">
              Delete this product?
            </AlertDialogTitle>
            <AlertDialogDescription className="text-sm leading-6">
              {productName ? (
                <>
                  <span className="font-semibold text-slate-800">{productName}</span>
                  {" "}
                  will be removed from the portal, including its public portfolio page.
                </>
              ) : (
                "This product will be removed from the portal."
              )}
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter className="relative mt-6 gap-2 sm:justify-stretch">
            <AlertDialogCancel className="h-10 flex-1 rounded-full border-slate-200 bg-white">
              Cancel
            </AlertDialogCancel>
            <AlertDialogAction
              className="h-10 flex-1 rounded-full bg-gradient-to-r from-rose-500 to-orange-500 text-white hover:from-rose-500 hover:to-orange-500 hover:brightness-110"
              onClick={(event) => {
                event.preventDefault();
                void onConfirm();
              }}
            >
              <Trash2 />
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </div>
      </AlertDialogContent>
    </AlertDialog>
  );
}
