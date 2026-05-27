"use client";

import React, { useState } from 'react';
import { Camera, Upload, Loader2, Sparkles, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { intelligentBillScanner } from '@/ai/flows/intelligent-bill-scanner';
import { useToast } from '@/hooks/use-toast';

interface BillScannerProps {
  onScanComplete: (data: { totalAmount: number; lineItems: { name: string; amount: number }[] }) => void;
}

export function BillScanner({ onScanComplete }: BillScannerProps) {
  const [isScanning, setIsScanning] = useState(false);
  const [preview, setPreview] = useState<string | null>(null);
  const { toast } = useToast();

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onloadend = async () => {
      const dataUri = reader.result as string;
      setPreview(dataUri);
      await startScan(dataUri);
    };
    reader.readAsDataURL(file);
  };

  const startScan = async (dataUri: string) => {
    setIsScanning(true);
    try {
      const result = await intelligentBillScanner({ receiptPhotoDataUri: dataUri });
      onScanComplete(result);
      toast({
        title: "Scan Successful",
        description: `Extracted ${result.lineItems.length} items. Total: $${result.totalAmount.toFixed(2)}`,
      });
      setPreview(null);
    } catch (error) {
      toast({
        variant: "destructive",
        title: "Scan Failed",
        description: "Could not read the receipt. Please try a clearer photo.",
      });
    } finally {
      setIsScanning(false);
    }
  };

  return (
    <Card className="p-6 border-dashed border-2 border-primary/30 bg-primary/5 rounded-2xl relative overflow-hidden">
      {isScanning && (
        <div className="absolute inset-0 z-20 bg-background/80 flex flex-col items-center justify-center backdrop-blur-sm animate-in fade-in">
          <Loader2 className="h-10 w-10 text-primary animate-spin mb-4" />
          <p className="font-headline text-lg neon-text animate-pulse">Vibe-Checking Receipt...</p>
        </div>
      )}

      {preview ? (
        <div className="relative group">
          <img src={preview} alt="Receipt preview" className="w-full h-48 object-cover rounded-lg opacity-50 grayscale" />
          <Button 
            variant="ghost" 
            size="icon" 
            className="absolute top-2 right-2 rounded-full bg-background/50"
            onClick={() => setPreview(null)}
          >
            <X className="h-4 w-4" />
          </Button>
        </div>
      ) : (
        <div className="flex flex-col items-center text-center space-y-4">
          <div className="p-4 bg-primary/10 rounded-full neon-glow">
            <Camera className="h-8 w-8 text-primary" />
          </div>
          <div>
            <h3 className="font-headline text-lg">Intelligent Scan</h3>
            <p className="text-sm text-muted-foreground">Upload your receipt and let AI do the math</p>
          </div>
          <div className="flex gap-2 w-full">
            <Button className="flex-1 rounded-full h-12 bg-primary hover:bg-primary/90" asChild>
              <label className="cursor-pointer">
                <Upload className="mr-2 h-4 w-4" />
                Upload Photo
                <input type="file" className="hidden" accept="image/*" onChange={handleFileChange} />
              </label>
            </Button>
          </div>
        </div>
      )}
      
      <div className="mt-4 flex items-center justify-center gap-2 text-[10px] uppercase tracking-widest text-primary/60 font-semibold">
        <Sparkles className="h-3 w-3" />
        GenAI Powered Recognition
      </div>
    </Card>
  );
}