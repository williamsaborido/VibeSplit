"use client";

import React from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { cn } from '@/lib/utils';

interface TipMatrixProps {
  selected: number;
  onSelect: (val: number) => void;
  customValue: string;
  onCustomChange: (val: string) => void;
}

export function TipMatrix({ selected, onSelect, customValue, onCustomChange }: TipMatrixProps) {
  const presets = [15, 18, 20, 25];

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="font-headline text-sm tracking-wide text-primary uppercase">Gratuity Split</h3>
        <span className="text-xs font-mono text-muted-foreground">Vibe Selection</span>
      </div>
      
      <div className="grid grid-cols-4 gap-2">
        {presets.map((p) => (
          <Button
            key={p}
            variant="outline"
            className={cn(
              "h-14 rounded-xl border-2 transition-all duration-300 font-headline text-lg",
              selected === p 
                ? "bg-primary text-primary-foreground border-primary neon-glow scale-105" 
                : "hover:border-primary/50 hover:bg-primary/5"
            )}
            onClick={() => onSelect(p)}
          >
            {p}%
          </Button>
        ))}
      </div>

      <div className="relative">
        <Input
          type="number"
          placeholder="Custom Tip %"
          value={customValue}
          onChange={(e) => {
            onCustomChange(e.target.value);
            onSelect(0); // Deselect presets
          }}
          className={cn(
            "h-14 bg-card/40 border-2 rounded-xl text-center font-headline text-lg focus-visible:ring-primary",
            selected === 0 && customValue !== "" && "border-primary neon-glow"
          )}
        />
        <div className="absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground pointer-events-none">
          %
        </div>
      </div>
    </div>
  );
}