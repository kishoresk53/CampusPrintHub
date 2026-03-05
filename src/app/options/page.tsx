"use client";

import { useEffect, useState, useMemo } from "react";
import { useRouter } from "next/navigation";
import { FileText, Copy, Palette, CircleDollarSign } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Slider } from "@/components/ui/slider";
import Stepper from "@/components/workflow/Stepper";
import { usePrintJob } from "@/contexts/PrintJobContext";

export default function OptionsPage() {
  const router = useRouter();
  const { currentJob, setJobOptions, settings } = usePrintJob();
  const { costPerCopyBw, costPerCopyColor, maxCopies } = settings;

  const [copies, setCopies] = useState(1);
  const [isColor, setIsColor] = useState(false);

  useEffect(() => {
    if (!currentJob.fileName) {
      router.replace("/");
    }
  }, [currentJob, router]);
  
  const cost = useMemo(() => {
    const costPerCopy = isColor ? costPerCopyColor : costPerCopyBw;
    return copies * costPerCopy;
  }, [copies, isColor, costPerCopyBw, costPerCopyColor]);

  const handleProceed = () => {
    setJobOptions({ copies, isColor, cost });
    router.push("/payment");
  };

  if (!currentJob.fileName) {
    return null; // or a loading spinner
  }

  return (
    <div className="container mx-auto py-8 px-4">
      <Stepper currentStep={2} />
      <div className="flex justify-center mt-12">
        <Card className="w-full max-w-2xl">
          <CardHeader>
            <CardTitle className="text-2xl font-headline">
              Printing Options
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-8">
            <div className="flex items-center gap-4 p-4 rounded-lg bg-secondary">
              <FileText className="h-6 w-6 text-primary" />
              <div>
                <p className="font-medium">{currentJob.fileName}</p>
                <p className="text-sm text-muted-foreground">
                  {currentJob.fileSize ? `${(currentJob.fileSize / 1024 / 1024).toFixed(2)} MB` : ''}
                </p>
              </div>
            </div>

            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <Copy className="h-5 w-5 text-muted-foreground" />
                <Label htmlFor="copies" className="text-lg font-medium">Number of Copies</Label>
              </div>
              <div className="flex items-center gap-4">
                <Slider
                  id="copies"
                  min={1}
                  max={maxCopies}
                  step={1}
                  value={[copies]}
                  onValueChange={(value) => setCopies(value[0])}
                  className="flex-1"
                />
                <div className="font-bold text-xl w-12 text-center">{copies}</div>
              </div>
            </div>

            <div className="space-y-4">
               <div className="flex items-center gap-2">
                <Palette className="h-5 w-5 text-muted-foreground" />
                <Label className="text-lg font-medium">Print Color</Label>
              </div>
              <RadioGroup
                defaultValue="bw"
                onValueChange={(value) => setIsColor(value === 'color')}
                className="grid grid-cols-2 gap-4"
              >
                <Label htmlFor="bw" className="flex flex-col items-center justify-center rounded-md border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground [&:has([data-state=checked])]:border-primary">
                  <RadioGroupItem value="bw" id="bw" className="sr-only" />
                  <p className="font-bold text-lg">Black & White</p>
                  <p className="text-sm text-muted-foreground">${costPerCopyBw.toFixed(2)} per copy</p>
                </Label>
                <Label htmlFor="color" className="flex flex-col items-center justify-center rounded-md border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground [&:has([data-state=checked])]:border-primary">
                  <RadioGroupItem value="color" id="color" className="sr-only" />
                  <p className="font-bold text-lg">Color</p>
                   <p className="text-sm text-muted-foreground">${costPerCopyColor.toFixed(2)} per copy</p>
                </Label>
              </RadioGroup>
            </div>

            <div className="flex items-center justify-between p-4 rounded-lg bg-primary text-primary-foreground">
               <div className="flex items-center gap-2">
                <CircleDollarSign className="h-6 w-6" />
                <p className="text-lg font-medium">Total Cost</p>
              </div>
              <p className="text-3xl font-bold font-headline">
                ${cost.toFixed(2)}
              </p>
            </div>

            <div className="flex justify-end gap-4">
              <Button variant="outline" onClick={() => router.back()}>Back</Button>
              <Button onClick={handleProceed}>Proceed to Payment</Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
