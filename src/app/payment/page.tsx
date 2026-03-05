"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { ShieldCheck } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import Stepper from "@/components/workflow/Stepper";
import { usePrintJob } from "@/contexts/PrintJobContext";
import { PlaceHolderImages } from "@/lib/placeholder-images";

export default function PaymentPage() {
  const router = useRouter();
  const { currentJob, submitJob } = usePrintJob();
  const qrCodeImage = PlaceHolderImages.find(img => img.id === 'qrCode');

  useEffect(() => {
    if (!currentJob.fileName || !currentJob.cost === undefined) {
      router.replace("/");
    }
  }, [currentJob, router]);

  const handlePayment = () => {
    const newJob = submitJob();
    if (newJob) {
      router.push(`/status/${newJob.id}`);
    }
  };

  if (!currentJob.fileName) {
    return null; // or a loading spinner
  }

  return (
    <div className="container mx-auto py-8 px-4">
      <Stepper currentStep={3} />
      <div className="flex justify-center mt-12">
        <Card className="w-full max-w-md text-center">
          <CardHeader>
            <CardTitle className="text-2xl font-headline">
              Complete Your Payment
            </CardTitle>
            <CardDescription>
              Scan the QR code with your payment app.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="flex flex-col items-center">
              <div className="p-4 bg-white rounded-lg border shadow-sm">
                {qrCodeImage && (
                  <Image
                    src={qrCodeImage.imageUrl}
                    alt={qrCodeImage.description}
                    data-ai-hint={qrCodeImage.imageHint}
                    width={256}
                    height={256}
                    className="rounded-md"
                  />
                )}
              </div>
            </div>
            <div className="flex items-center justify-center gap-4 text-4xl font-bold font-headline text-primary">
              <span>Total:</span>
              <span>${currentJob.cost?.toFixed(2)}</span>
            </div>
            <Button
              size="lg"
              className="w-full bg-accent hover:bg-accent/90 text-accent-foreground"
              onClick={handlePayment}
            >
              <ShieldCheck className="mr-2 h-5 w-5" />
              I Have Paid
            </Button>
             <Button variant="link" onClick={() => router.back()}>
              Go back and edit options
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
