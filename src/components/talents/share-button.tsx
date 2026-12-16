"use client";
import { Check, Share2 } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";

export function ShareButton({ title }: { title: string }) {
  const [state, setState] = useState<"idle" | "copied" | "failed">("idle");
  async function share() {
    const url = window.location.origin + window.location.pathname;
    const touch = window.matchMedia("(pointer: coarse)").matches;
    try {
      if (touch && navigator.share) return await navigator.share({ title, url });
      await navigator.clipboard.writeText(url);
      setState("copied");
    } catch (e) {
      if (e instanceof DOMException && e.name === "AbortError") return; // the share sheet was dismissed
      setState("failed");
    }
    setTimeout(() => setState("idle"), 3000);
  }
  return (
    <>
      <Button variant="outline" onClick={share}>
        {state === "copied" ? <Check className="size-5" aria-hidden="true" /> : <Share2 className="size-5" aria-hidden="true" />}
        {state === "copied" ? "نُسخ الرابط" : "مشاركة الملف"}
      </Button>
      <span role="status" className={state === "failed" ? "text-caption text-danger" : "sr-only"}>
        {state === "copied" && "نُسخ رابط الملف"}{state === "failed" && "تعذّر نسخ الرابط. انسخه من شريط العنوان."}
      </span>
    </>
  );
}
