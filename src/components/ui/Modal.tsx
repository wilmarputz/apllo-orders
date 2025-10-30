"use client";

import React, { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";

type ModalProps = {
  isOpen: boolean;
  onClose?: () => void;
  children: React.ReactNode;
  dismissOnBackdrop?: boolean;
};

export default function Modal({
  isOpen,
  onClose,
  children,
  dismissOnBackdrop = true,
}: ModalProps) {
  const [mounted, setMounted] = useState(false);
  const lastOverflow = useRef<string>("");

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!mounted) return;
    if (isOpen) {
      lastOverflow.current = document.body.style.overflow;
      document.body.style.overflow = "hidden";
      const onKey = (e: KeyboardEvent) => {
        if (e.key === "Escape") onClose?.();
      };
      window.addEventListener("keydown", onKey);
      return () => {
        window.removeEventListener("keydown", onKey);
        document.body.style.overflow = lastOverflow.current || "";
      };
    }
  }, [isOpen, mounted, onClose]);

  if (!mounted || !isOpen) return null;

  const content = (
    <div className="fixed inset-0 z-[1000]" aria-modal="true" role="dialog">
      <div
        className="absolute inset-0 bg-black/60"
        onClick={dismissOnBackdrop ? onClose : undefined}
      />
      <div className="relative z-[1001] flex h-full w-full items-center justify-center p-4">
        {children}
      </div>
    </div>
  );

  return createPortal(content, document.body);
}

