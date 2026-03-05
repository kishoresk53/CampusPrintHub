export type PrintJobStatus = 'Waiting' | 'Printing' | 'Completed' | 'Failed';

export type PrintJob = {
  id: string;
  fileName: string;
  fileSize: number;
  copies: number;
  isColor: boolean;
  cost: number;
  status: PrintJobStatus;
  createdAt: string; // ISO string
};

export type CurrentPrintJob = {
  fileName: string;
  fileSize: number;
  copies: number;
  isColor: boolean;
  cost: number;
};
