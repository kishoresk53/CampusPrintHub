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

const statusColors: Record<PrintJobStatus, string> = {
  Waiting: "bg-yellow-400/20 text-yellow-700 border-yellow-400/50",
  Printing: "bg-blue-400/20 text-blue-700 border-blue-400/50",
  Completed: "bg-green-400/20 text-green-700 border-green-400/50",
  Failed: "bg-red-400/20 text-red-700 border-red-400/50",
};

export default function AdminPage() {
  const { allJobs } = usePrintJob();

  return (
    <div className="container mx-auto py-8 px-4">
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
