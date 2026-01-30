import {
  Stepper,
  StepperIndicator,
  StepperItem,
  StepperTitle,
  StepperTrigger,
} from "@/components/ui/stepper";
import { cn } from "@/lib/utils/utils";
import { Component } from "react";

const steps = [
  {
    step: 1,
    title: "Mon CV",
  },
  {
    step: 2,
    title: "Ma Demande",
  },
  {
    step: 3,
    title: " Docs Exigées",
  },
  {
    step: 4,
    title: "Email",
  },
];

export function Steps({ pas, className }: { pas: number; className?: string }) {
  return (
    <div
      className={cn(
        "mx-auto max-w-xl space-y-8 text-center min-w-[400px]",
        className
      )}
    >
      <Stepper value={pas} defaultValue={1} className="items-start gap-4">
        {steps.map(({ step, title }) => (
          <StepperItem key={step} step={step} className="flex-1">
            <StepperTrigger className="w-full flex-col items-start gap-2">
              <StepperIndicator asChild className="h-1 w-full bg-border">
                <span className="sr-only">{step}</span>
              </StepperIndicator>
              <div className="space-y-0.5">
                <StepperTitle>{title}</StepperTitle>
              </div>
            </StepperTrigger>
          </StepperItem>
        ))}
      </Stepper>
    </div>
  );
}

export { Component };
