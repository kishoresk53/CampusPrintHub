"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { FileText, Copy, Palette, CircleDollarSign, CheckCircle, Loader, AlertCircle, Printer } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import Stepper from "@/components/workflow/Stepper";
import { usePrintJob } from "@/contexts/PrintJobContext";
import { cn } from "@/lib/utils";
import { PrintJob, PrintJobStatus } from "@/lib/types";

const statusInfo: Record<PrintJobStatus, { icon: React.ElementType, color: string, message: string }> = {
  Waiting: { icon: Loader, color: "bg-yellow-500", message: "Your job is in the queue." },
  Printing: { icon: Loader, color: "bg-blue-500", message: "Your document is now printing..." },
  Completed: { icon: CheckCircle, color: "bg-green-500", message: "Printing complete! Please collect your document." },
  Failed: { icon: AlertCircle, color: "bg-red-500", message: "Printing failed. Please contact support." },
};

export default function StatusPage() {
  const router = useRouter();
  const params = useParams();
  const { getJobById, updateJobStatus, resetCurrentJob } = usePrintJob();
  const [job, setJob] = useState<PrintJob | undefined>(undefined);

  const jobId = Array.isArray(params.jobId) ? params.jobId[0] : params.jobId;

  useEffect(() => {
    if (jobId) {
      const foundJob = getJobById(jobId);
      setJob(foundJob);
      if (foundJob && foundJob.status === "Waiting") {
        setTimeout(() => {
          updateJobStatus(jobId, "Printing");
        }, 2000);
      }
    }
  }, [jobId, getJobById]);

  useEffect(() => {
     if (jobId) {
      const foundJob = getJobById(jobId);
      setJob(foundJob);
      if (foundJob && foundJob.status === "Printing") {
        setTimeout(() => {
          updateJobStatus(jobId, "Completed");
        }, 5000);
      }
    }
  }, [job, getJobById]);


  const handleNewPrint = () => {
    resetCurrentJob();
    router.push('/');
  }

  if (!job) {
    return (
      <div className="container mx-auto py-8 px-4 text-center">
        <p>Loading job status...</p>
      </div>
    );
  }
  
  const currentStatusInfo = statusInfo[job.status];

  return (
    <div className="container mx-auto py-8 px-4">
      <Stepper currentStep={4} />
      <div className="flex justify-center mt-12">
        <Card className="w-full max-w-2xl">
          <CardHeader>
            <CardTitle className="text-2xl font-headline text-center">
              Print Job Status
            </CardTitle>
            <CardDescription className="text-center">
              Job ID: {job.id}
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="flex flex-col items-center gap-4 p-6 rounded-lg bg-secondary">
               <div className="relative flex h-16 w-16 items-center justify-center rounded-full bg-background">
                 <currentStatusInfo.icon className={cn("h-10 w-10", job.status === 'Printing' && 'animate-spin', job.status === 'Waiting' && 'animate-spin')}/>
                 <span className="sr-only">{job.status}</span>
               </div>
              <h3 className="text-2xl font-bold">{job.status}</h3>
              <p className="text-muted-foreground">{currentStatusInfo.message}</p>
            </div>
            
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Job Summary</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4 text-sm">
                <div className="flex justify-between items-center">
                  <span className="flex items-center gap-2 text-muted-foreground"><FileText size={16}/> Document</span>
                  <span className="font-medium truncate max-w-[200px]">{job.fileName}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="flex items-center gap-2 text-muted-foreground"><Copy size={16}/> Copies</span>
                  <span className="font-medium">{job.copies}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="flex items-center gap-2 text-muted-foreground"><Palette size={16}/> Color</span>
                  <Badge variant={job.isColor ? "default" : "secondary"}>
                    {job.isColor ? "Color" : "B & W"}
                  </Badge>
                </div>
                <div className="flex justify-between items-center">
                  <span className="flex items-center gap-2 text-muted-foreground"><CircleDollarSign size={16}/> Total Cost</span>
                  <span className="font-bold text-primary">${job.cost.toFixed(2)}</span>
                </div>
              </CardContent>
            </Card>

            <Button size="lg" className="w-full" onClick={handleNewPrint}>
              <Printer className="mr-2 h-5 w-5"/>
              Print Another Document
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
