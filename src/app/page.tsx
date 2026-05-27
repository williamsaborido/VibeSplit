"use client";

import React, { useState, useEffect } from 'react';
import { DollarSign, HelpCircle, Receipt, Trash2, Zap } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card } from '@/components/ui/card';
import { Toaster } from '@/components/ui/toaster';
import { BillScanner } from '@/components/vibe-split/bill-scanner';
import { TipMatrix } from '@/components/vibe-split/tip-matrix';
import { GroupSplitter } from '@/components/vibe-split/group-splitter';
import { SummaryCard } from '@/components/vibe-split/summary-card';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';

export default function VibeSplit() {
  const [subtotal, setSubtotal] = useState<number>(0);
  const [tipPercent, setTipPercent] = useState<number>(20);
  const [customTip, setCustomTip] = useState<string>("");
  const [participants, setParticipants] = useState<number>(2);
  const [isCalculated, setIsCalculated] = useState(false);

  // Derived values
  const effectiveTipPercent = tipPercent === 0 ? parseFloat(customTip) || 0 : tipPercent;
  const tipAmount = subtotal * (effectiveTipPercent / 100);
  const grandTotal = subtotal + tipAmount;
  const perPerson = participants > 0 ? grandTotal / participants : 0;

  const handleScanComplete = (data: { totalAmount: number }) => {
    setSubtotal(data.totalAmount);
    setIsCalculated(true);
  };

  const resetAll = () => {
    setSubtotal(0);
    setTipPercent(20);
    setCustomTip("");
    setParticipants(2);
    setIsCalculated(false);
  };

  return (
    <div className="max-w-md mx-auto min-h-screen px-6 py-12 flex flex-col gap-8 pb-32">
      <Toaster />
      
      {/* Header */}
      <header className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center neon-glow">
            <Zap className="text-primary-foreground h-6 w-6" />
          </div>
          <div>
            <h1 className="font-headline text-2xl tracking-tight leading-none">VibeSplit</h1>
            <p className="text-[10px] uppercase font-bold text-muted-foreground tracking-widest mt-1">Intelligent Gratuity</p>
          </div>
        </div>
        <Button variant="ghost" size="icon" onClick={resetAll} className="rounded-full text-muted-foreground hover:text-destructive transition-colors">
          <Trash2 className="h-5 w-5" />
        </Button>
      </header>

      {/* Main Form */}
      <main className="flex flex-col gap-10">
        
        {/* Subtotal Input */}
        <section className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-headline text-sm tracking-wide text-primary uppercase">Bill Amount</h3>
            <TooltipProvider>
              <Tooltip>
                <TooltipTrigger>
                  <HelpCircle className="h-4 w-4 text-muted-foreground" />
                </TooltipTrigger>
                <TooltipContent>
                  Enter the amount before tip
                </TooltipContent>
              </Tooltip>
            </TooltipProvider>
          </div>
          <div className="relative group">
            <DollarSign className="absolute left-6 top-1/2 -translate-y-1/2 h-8 w-8 text-primary transition-transform group-focus-within:scale-110" />
            <Input 
              type="number" 
              placeholder="0.00"
              value={subtotal || ""}
              onChange={(e) => setSubtotal(parseFloat(e.target.value) || 0)}
              className="h-24 pl-16 pr-8 text-5xl font-headline bg-card/40 border-2 border-white/5 rounded-[2rem] focus-visible:ring-primary focus-visible:border-primary transition-all text-primary"
            />
          </div>
          
          <BillScanner onScanComplete={handleScanComplete} />
        </section>

        {/* Tip Selection */}
        <TipMatrix 
          selected={tipPercent} 
          onSelect={setTipPercent} 
          customValue={customTip} 
          onCustomChange={setCustomTip} 
        />

        {/* Group Splitter */}
        <GroupSplitter count={participants} setCount={setParticipants} />

        {/* Summary Display */}
        {subtotal > 0 && (
          <SummaryCard 
            subtotal={subtotal}
            tipAmount={tipAmount}
            total={grandTotal}
            perPerson={perPerson}
            participants={participants}
            tipPercent={effectiveTipPercent}
          />
        )}

        {/* Ethical Assistant Placeholder/Logic */}
        <section className="p-6 bg-accent/10 rounded-2xl border border-accent/20 flex items-start gap-4">
          <div className="p-2 bg-accent/20 rounded-lg">
            <Sparkles className="h-5 w-5 text-accent" />
          </div>
          <div className="space-y-1">
            <p className="text-xs font-bold text-accent uppercase tracking-wider">Ethical Assistant Recommendation</p>
            <p className="text-sm text-muted-foreground leading-relaxed">
              For dining at social hubs with peak quality, a <span className="text-foreground font-semibold">22% tip</span> is recommended to ensure fair wage support and elite service priority.
            </p>
          </div>
        </section>
      </main>

      {/* Footer Branding */}
      <footer className="text-center opacity-30 mt-auto">
        <p className="text-[10px] uppercase font-bold tracking-[0.5em]">Socially Conscious • AI Assisted • Precision Math</p>
      </footer>
    </div>
  );
}

function Sparkles(props: any) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z" />
      <path d="M5 3v4" />
      <path d="M19 17v4" />
      <path d="M3 5h4" />
      <path d="M17 19h4" />
    </svg>
  );
}