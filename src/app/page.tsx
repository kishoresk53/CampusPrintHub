"use client";

import { useRef } from "react";
import { useRouter } from "next/navigation";
import { Upload } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import Stepper from "@/components/workflow/Stepper";
import { usePrintJob } from "@/contexts/PrintJobContext";
import { useToast } from "@/hooks/use-toast";

export default function UploadPage() {
  const router = useRouter();
  const { startJob } = usePrintJob();
  const { toast } = useToast();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      if (file.type !== "application/pdf") {
        toast({
          title: "Invalid File Type",
          description: "Please upload a PDF file.",
          variant: "destructive",
        });
        return;
      }
      startJob(file.name, file.size);
      router.push("/options");
    }
  };

  const handleCardClick = () => {
    fileInputRef.current?.click();
  };

  const handleDragOver = (event: React.DragEvent<HTMLDivElement>) => {
    event.preventDefault();
  };

  const handleDrop = (event: React.DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    const file = event.dataTransfer.files?.[0];
    if (file) {
       if (file.type !== "application/pdf") {
        toast({
          title: "Invalid File Type",
          description: "Please upload a PDF file.",
          variant: "destructive",
        });
        return;
      }
      startJob(file.name, file.size);
      router.push("/options");
    }
  };

  return (
    <div className="container mx-auto py-8 px-4">
      <Stepper currentStep={1} />
      <div className="flex justify-center mt-12">
        <Card
          className="w-full max-w-lg text-center cursor-pointer hover:border-primary/50 transition-all duration-300"
          onClick={handleCardClick}
          onDragOver={handleDragOver}
          onDrop={handleDrop}
        >
          <CardHeader>
            <CardTitle className="text-2xl font-headline">
              Upload Your Document
            </CardTitle>
            <CardDescription>
              Click or drag and drop a PDF file to begin.
            </CardDescription>
          </CardHeader>
          <CardContent className="py-12">
            <div className="flex flex-col items-center justify-center space-y-4">
              <div className="p-6 bg-secondary rounded-full">
                <Upload className="h-12 w-12 text-primary" />
              </div>
              <p className="text-muted-foreground">
                Max file size: 50MB
              </p>
              <input
                type="file"
                ref={fileInputRef}
                onChange={handleFileChange}
                className="hidden"
                accept="application/pdf"
              />
              <Button
                variant="outline"
                className="pointer-events-none"
              >
                Choose File
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
