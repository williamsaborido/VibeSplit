"use client";

import React from 'react';
import { Users, Plus, Minus } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface GroupSplitterProps {
  count: number;
  setCount: (count: number) => void;
}

export function GroupSplitter({ count, setCount }: GroupSplitterProps) {
  return (
    <div className="space-y-4">
       <div className="flex items-center justify-between">
        <h3 className="font-headline text-sm tracking-wide text-secondary uppercase">Participants</h3>
        <span className="text-xs font-mono text-muted-foreground">The Squad</span>
      </div>

      <div className="flex items-center justify-between p-4 bg-secondary/5 border-2 border-secondary/20 rounded-2xl">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-secondary/20 rounded-lg">
            <Users className="h-5 w-5 text-secondary" />
          </div>
          <div>
            <p className="font-headline text-xl leading-none">{count}</p>
            <p className="text-[10px] text-muted-foreground uppercase mt-1">People Splitting</p>
          </div>
        </div>
        
        <div className="flex items-center gap-2">
          <Button 
            variant="outline" 
            size="icon" 
            className="rounded-full border-secondary/40 hover:bg-secondary/10"
            onClick={() => setCount(Math.max(1, count - 1))}
          >
            <Minus className="h-4 w-4" />
          </Button>
          <Button 
            variant="outline" 
            size="icon" 
            className="rounded-full border-secondary/40 hover:bg-secondary/10"
            onClick={() => setCount(count + 1)}
          >
            <Plus className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </div>
  );
}