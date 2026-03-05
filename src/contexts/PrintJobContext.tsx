"use client";

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { CurrentPrintJob, PrintJob } from '@/lib/types';
import { useToast } from '@/hooks/use-toast';

interface PrintJobContextType {
  currentJob: Partial<CurrentPrintJob>;
  allJobs: PrintJob[];
  startJob: (fileName: string, fileSize: number) => void;
  setJobOptions: (options: { copies: number; isColor: boolean; cost: number }) => void;
  submitJob: () => PrintJob | null;
  updateJobStatus: (id: string, status: PrintJob['status']) => void;
  getJobById: (id: string) => PrintJob | undefined;
  resetCurrentJob: () => void;
}

const PrintJobContext = createContext<PrintJobContextType | undefined>(undefined);

export const PrintJobProvider = ({ children }: { children: ReactNode }) => {
  const [currentJob, setCurrentJob] = useState<Partial<CurrentPrintJob>>({});
  const [allJobs, setAllJobs] = useState<PrintJob[]>([]);
  const { toast } = useToast();

  useEffect(() => {
    try {
      const storedJobs = localStorage.getItem('printJobs');
      if (storedJobs) {
        setAllJobs(JSON.parse(storedJobs));
      }
    } catch (error) {
      console.error("Failed to load jobs from localStorage", error);
    }
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem('printJobs', JSON.stringify(allJobs));
    } catch (error) {
      console.error("Failed to save jobs to localStorage", error);
    }
  }, [allJobs]);

  const startJob = (fileName: string, fileSize: number) => {
    setCurrentJob({ fileName, fileSize, copies: 1, isColor: false, cost: 0 });
  };

  const setJobOptions = (options: { copies: number; isColor: boolean; cost: number }) => {
    setCurrentJob(prev => ({ ...prev, ...options }));
  };

  const submitJob = (): PrintJob | null => {
    if (!currentJob.fileName || !currentJob.fileSize) {
      toast({
        title: "Error",
        description: "No file selected to submit.",
        variant: "destructive",
      });
      return null;
    }

    const newJob: PrintJob = {
      id: `job-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      fileName: currentJob.fileName,
      fileSize: currentJob.fileSize,
      copies: currentJob.copies ?? 1,
      isColor: currentJob.isColor ?? false,
      cost: currentJob.cost ?? 0,
      status: 'Waiting',
      createdAt: new Date().toISOString(),
    };

    setAllJobs(prev => [newJob, ...prev]);
    return newJob;
  };

  const updateJobStatus = (id: string, status: PrintJob['status']) => {
    setAllJobs(prev =>
      prev.map(job => (job.id === id ? { ...job, status } : job))
    );
  };
  
  const getJobById = (id: string): PrintJob | undefined => {
    return allJobs.find(job => job.id === id);
  };

  const resetCurrentJob = () => {
    setCurrentJob({});
  };

  return (
    <PrintJobContext.Provider value={{ currentJob, allJobs, startJob, setJobOptions, submitJob, updateJobStatus, getJobById, resetCurrentJob }}>
      {children}
    </PrintJobContext.Provider>
  );
};

export const usePrintJob = () => {
  const context = useContext(PrintJobContext);
  if (context === undefined) {
    throw new Error('usePrintJob must be used within a PrintJobProvider');
  }
  return context;
};
