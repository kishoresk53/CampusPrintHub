"use client";

import { usePrintJob } from "@/contexts/PrintJobContext";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { PrintJobStatus } from "@/lib/types";
import { cn } from "@/lib/utils";
import { format } from "date-fns";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { useEffect, useState } from "react";
import { useToast } from "@/hooks/use-toast";

const statusColors: Record<PrintJobStatus, string> = {
  Waiting: "bg-yellow-400/20 text-yellow-700 border-yellow-400/50",
  Printing: "bg-blue-400/20 text-blue-700 border-blue-400/50",
  Completed: "bg-green-400/20 text-green-700 border-green-400/50",
  Failed: "bg-red-400/20 text-red-700 border-red-400/50",
};

export default function AdminPage() {
  const { allJobs, settings, updateSettings } = usePrintJob();
  const { toast } = useToast();
  
  const [costBw, setCostBw] = useState(settings.costPerCopyBw);
  const [costColor, setCostColor] = useState(settings.costPerCopyColor);
  const [maxCopies, setMaxCopies] = useState(settings.maxCopies);

  useEffect(() => {
    setCostBw(settings.costPerCopyBw);
    setCostColor(settings.costPerCopyColor);
    setMaxCopies(settings.maxCopies);
  }, [settings]);

  const handleSaveChanges = () => {
    const newSettings = {
      costPerCopyBw: Number(costBw),
      costPerCopyColor: Number(costColor),
      maxCopies: Number(maxCopies),
    };
    
    if (isNaN(newSettings.costPerCopyBw) || isNaN(newSettings.costPerCopyColor) || isNaN(newSettings.maxCopies) || newSettings.costPerCopyBw < 0 || newSettings.costPerCopyColor < 0 || newSettings.maxCopies <= 0) {
      toast({
        title: "Invalid Input",
        description: "Please enter valid, positive numbers for all settings.",
        variant: "destructive",
      });
      return;
    }

    updateSettings(newSettings);
  };

  return (
    <div className="container mx-auto py-8 px-4 space-y-8">
      <Card>
        <CardHeader>
          <CardTitle className="text-2xl font-headline">Printing Settings</CardTitle>
          <CardDescription>Adjust the costs and limits for printing.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="grid sm:grid-cols-3 gap-6">
            <div className="space-y-2">
              <Label htmlFor="cost-bw">B&W Cost Per Page ($)</Label>
              <Input
                id="cost-bw"
                type="number"
                step="0.01"
                min="0"
                value={costBw}
                onChange={(e) => setCostBw(Number(e.target.value))}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="cost-color">Color Cost Per Page ($)</Label>
              <Input
                id="cost-color"
                type="number"
                step="0.01"
                min="0"
                value={costColor}
                onChange={(e) => setCostColor(Number(e.target.value))}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="max-copies">Max Copies per Job</Label>
              <Input
                id="max-copies"
                type="number"
                step="1"
                min="1"
                value={maxCopies}
                onChange={(e) => setMaxCopies(Number(e.target.value))}
              />
            </div>
          </div>
          <div className="flex justify-end">
            <Button onClick={handleSaveChanges}>Save Changes</Button>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-2xl font-headline">Admin Dashboard</CardTitle>
          <CardDescription>View all print jobs submitted to the system.</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="border rounded-lg">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Job ID</TableHead>
                  <TableHead>File Name</TableHead>
                  <TableHead>Date</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Options</TableHead>
                  <TableHead className="text-right">Cost</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {allJobs.length > 0 ? (
                  allJobs.map((job) => (
                    <TableRow key={job.id}>
                      <TableCell className="font-medium text-xs text-muted-foreground">{job.id.split('-')[1]}</TableCell>
                      <TableCell className="max-w-[200px] truncate">{job.fileName}</TableCell>
                       <TableCell>{format(new Date(job.createdAt), "PPp")}</TableCell>
                      <TableCell>
                        <Badge variant="outline" className={cn("capitalize", statusColors[job.status])}>
                          {job.status}
                        </Badge>
                      </TableCell>
                      <TableCell>{job.copies}x, {job.isColor ? "Color" : "B&W"}</TableCell>
                      <TableCell className="text-right font-bold">${job.cost.toFixed(2)}</TableCell>
                    </TableRow>
                  ))
                ) : (
                  <TableRow>
                    <TableCell colSpan={6} className="text-center h-24">
                      No print jobs yet.
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
