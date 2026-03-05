import { cn } from "@/lib/utils";
import { Upload, Settings, CreditCard, Hourglass } from "lucide-react";

interface StepperProps {
  currentStep: number;
}

const steps = [
  { name: "Upload", icon: Upload },
  { name: "Options", icon: Settings },
  { name: "Pay", icon: CreditCard },
  { name: "Status", icon: Hourglass },
];

export default function Stepper({ currentStep }: StepperProps) {
  return (
    <nav aria-label="Progress">
      <ol role="list" className="flex items-center">
        {steps.map((step, stepIdx) => (
          <li
            key={step.name}
            className={cn(
              "relative",
              stepIdx !== steps.length - 1 ? "pr-8 sm:pr-20 flex-1" : ""
            )}
          >
            {stepIdx < currentStep ? (
              <>
                <div
                  className="absolute inset-0 flex items-center"
                  aria-hidden="true"
                >
                  <div className="h-0.5 w-full bg-primary" />
                </div>
                <div className="relative flex h-8 w-8 items-center justify-center bg-primary rounded-full">
                  <step.icon className="h-5 w-5 text-primary-foreground" aria-hidden="true" />
                </div>
                <span className="absolute -bottom-7 left-1/2 -translate-x-1/2 text-xs text-center text-primary font-medium">{step.name}</span>
              </>
            ) : stepIdx === currentStep ? (
              <>
                <div
                  className="absolute inset-0 flex items-center"
                  aria-hidden="true"
                >
                  <div className="h-0.5 w-full bg-border" />
                </div>
                <div className="relative flex h-8 w-8 items-center justify-center bg-background border-2 border-primary rounded-full">
                  <step.icon className="h-5 w-5 text-primary" aria-hidden="true" />
                </div>
                <span className="absolute -bottom-7 left-1/2 -translate-x-1/2 text-xs text-center text-primary font-bold">{step.name}</span>
              </>
            ) : (
              <>
                <div
                  className="absolute inset-0 flex items-center"
                  aria-hidden="true"
                >
                  <div className="h-0.5 w-full bg-border" />
                </div>
                <div className="relative flex h-8 w-8 items-center justify-center bg-background border-2 border-border rounded-full group-hover:border-gray-300">
                   <step.icon className="h-5 w-5 text-muted-foreground" aria-hidden="true" />
                </div>
                <span className="absolute -bottom-7 left-1/2 -translate-x-1/2 text-xs text-center text-muted-foreground">{step.name}</span>
              </>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}
