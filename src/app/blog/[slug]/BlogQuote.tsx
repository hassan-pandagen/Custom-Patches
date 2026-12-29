"use client";

import { createContext, useContext, useState } from "react";
import { Navbar } from "@/components/Navbar";
import { Modal } from "@/components/ui/Modal";
import { QuoteForm } from "@/components/QuoteForm";
import { Button } from "@/components/ui/Button";

// The only parts of a blog post that need the browser: the quote pop-up and the
// two buttons that open it. Everything else is rendered on the server.
const OpenQuoteContext = createContext<() => void>(() => {});

export function BlogQuoteShell({ children }: { children: React.ReactNode }) {
  const [isQuoteOpen, setIsQuoteOpen] = useState(false);

  return (
    <OpenQuoteContext value={() => setIsQuoteOpen(true)}>
      <Navbar onOpenQuote={() => setIsQuoteOpen(true)} />

      {children}

      <Modal isOpen={isQuoteOpen} onClose={() => setIsQuoteOpen(false)}>
        <div className="mb-6 text-center">
          <h2 className="text-2xl font-bold">
            <span className="text-white">Unlock </span>
            <span className="text-brand-orange">Special Rates</span>
          </h2>
          <p className="mt-2 text-sm text-gray-400">
            Fill out the details below and attach your design.
          </p>
        </div>
        <QuoteForm />
      </Modal>
    </OpenQuoteContext>
  );
}

export function BlogQuoteButton() {
  const openQuote = useContext(OpenQuoteContext);

  return (
    <Button
      size="lg"
      onClick={openQuote}
      className="bg-brand-orange text-white hover:bg-brand-red font-bold"
    >
      Get Custom Quote
    </Button>
  );
}
