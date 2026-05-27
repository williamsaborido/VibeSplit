"use client";

import React from 'react';
import { Share2, CreditCard, ReceiptText } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';

interface SummaryCardProps {
  subtotal: number;
  tipAmount: number;
  total: number;
  perPerson: number;
  participants: number;
  tipPercent: number;
}

export function SummaryCard({ subtotal, tipAmount, total, perPerson, participants, tipPercent }: SummaryCardProps) {
  const { toast } = useToast();

  const handleShare = () => {
    const text = `VibeSplit Summary:\n💰 Bill: $${subtotal.toFixed(2)}\n✨ Tip (${tipPercent}%): $${tipAmount.toFixed(2)}\n🔥 Total: $${total.toFixed(2)}\n👥 Split between ${participants} people\n💳 Each: $${perPerson.toFixed(2)}`;
    
    if (navigator.share) {
      navigator.share({
        title: 'VibeSplit Summary',
        text: text,
      }).catch(() => {
        navigator.clipboard.writeText(text);
        toast({ title: "Copied to clipboard" });
      });
    } else {
      navigator.clipboard.writeText(text);
      toast({ title: "Copied to clipboard" });
    }
  };

  return (
    <div className="space-y-6 mt-8 p-8 rounded-3xl bg-gradient-to-br from-primary/20 via-background to-secondary/20 border-2 border-white/5 relative overflow-hidden group">
      <div className="absolute top-0 right-0 w-32 h-32 bg-primary/20 blur-[60px] rounded-full group-hover:bg-primary/30 transition-all duration-700" />
      
      <div className="text-center space-y-2 relative z-10">
        <p className="text-[10px] uppercase tracking-[0.3em] font-bold text-primary/80">Each Pays</p>
        <div className="flex items-center justify-center gap-1">
          <span className="text-3xl font-headline mt-2 text-primary/60">$</span>
          <h2 className="text-7xl font-headline tracking-tighter neon-text animate-elastic-update">
            {perPerson.toFixed(2)}
          </h2>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4 relative z-10">
        <div className="p-4 bg-white/5 rounded-2xl backdrop-blur-sm border border-white/5">
          <div className="flex items-center gap-2 text-muted-foreground mb-1">
            <ReceiptText className="h-3 w-3" />
            <span className="text-[10px] uppercase font-bold tracking-wider">Subtotal</span>
          </div>
          <p className="font-headline text-lg">${subtotal.toFixed(2)}</p>
        </div>
        <div className="p-4 bg-white/5 rounded-2xl backdrop-blur-sm border border-white/5">
          <div className="flex items-center gap-2 text-muted-foreground mb-1">
            <SparklesIcon className="h-3 w-3" />
            <span className="text-[10px] uppercase font-bold tracking-wider">Tip ({tipPercent}%)</span>
          </div>
          <p className="font-headline text-lg">${tipAmount.toFixed(2)}</p>
        </div>
      </div>

      <Button 
        onClick={handleShare}
        className="w-full h-16 rounded-2xl bg-primary text-primary-foreground font-headline text-lg neon-glow transition-all hover:scale-[1.02] active:scale-[0.98]"
      >
        <Share2 className="mr-2 h-5 w-5" />
        Share Split
      </Button>
    </div>
  );
}

function SparklesIcon(props: any) {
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