"use client";
import { motion } from "framer-motion";
import { Check, FileEdit, FileText, FolderOpen, Send } from "lucide-react";

interface Step {
    id: number;
    title: string;
    icon: React.ReactNode;
}

interface ApplicationStepIndicatorProps {
    currentStep: number;
}

const steps: Step[] = [
    { id: 1, title: "CV", icon: <FileText className="w-5 h-5" /> },
    { id: 2, title: "Lettre", icon: <FileEdit className="w-5 h-5" /> },
    { id: 3, title: "Documents", icon: <FolderOpen className="w-5 h-5" /> },
    { id: 4, title: "Envoi", icon: <Send className="w-5 h-5" /> },
];

export default function ApplicationStepIndicator({ currentStep }: ApplicationStepIndicatorProps) {
    return (
        <div className="w-full py-6 justify-center">
            <div className="max-w-4xl mx-auto px-4">
                {/* Desktop Stepper */}
                <div className="hidden md:flex items-center justify-between">
                    {steps.map((step, index) => (
                        <div key={step.id} className="flex items-center flex-1">
                            {/* Step Circle */}
                            <div className="flex flex-col items-center relative">
                                <motion.div
                                    initial={{ scale: 0.8 }}
                                    animate={{
                                        scale: currentStep === index + 1 ? 1.1 : 1,
                                        backgroundColor: currentStep > index + 1 ? "#10b981" : currentStep === index + 1 ? "#3b82f6" : "#e5e7eb"
                                    }}
                                    transition={{ duration: 0.3 }}
                                    className={`w-14 h-14 rounded-full flex items-center justify-center relative z-10 shadow-lg ${currentStep > index + 1
                                        ? "bg-green-500"
                                        : currentStep === index + 1
                                            ? "bg-blue-500"
                                            : "bg-gray-200"
                                        }`}
                                >
                                    {currentStep > index + 1 ? (
                                        <Check className="w-6 h-6 text-white" />
                                    ) : (
                                        <span className={currentStep === index + 1 ? "text-white" : "text-gray-500"}>
                                            {step.icon}
                                        </span>
                                    )}
                                </motion.div>

                                {/* Step Label */}
                                <motion.span
                                    className={`mt-3 text-sm font-semibold text-center ${currentStep >= index + 1 ? "text-gray-900" : "text-gray-400"
                                        }`}
                                    animate={{
                                        scale: currentStep === index + 1 ? 1.05 : 1
                                    }}
                                >
                                    {step.title}
                                </motion.span>
                            </div>

                            {/* Connector Line */}
                            {index < steps.length - 1 && (
                                <div className="flex-1 h-1 mx-4 relative">
                                    <div className="absolute inset-0 bg-gray-200 rounded" />
                                    <motion.div
                                        initial={{ width: "0%" }}
                                        animate={{ width: currentStep > index + 1 ? "100%" : "0%" }}
                                        transition={{ duration: 0.5, ease: "easeInOut" }}
                                        className="absolute inset-0 bg-linear-to-r from-blue-500 to-green-500 rounded"
                                    />
                                </div>
                            )}
                        </div>
                    ))}
                </div>

                {/* Mobile Stepper */}
                <div className="md:hidden">
                    <div className="flex items-center justify-between mb-4">
                        <span className="text-sm font-medium text-gray-600">
                            Étape {currentStep} sur {steps.length}
                        </span>
                        <span className="text-sm font-semibold text-blue-600">
                            {Math.round((currentStep / steps.length) * 100)}%
                        </span>
                    </div>

                    {/* Progress Bar */}
                    <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
                        <motion.div
                            initial={{ width: "0%" }}
                            animate={{ width: `${(currentStep / steps.length) * 100}%` }}
                            transition={{ duration: 0.5 }}
                            className="h-full bg-linear-to-r from-blue-500 to-green-500"
                        />
                    </div>

                    {/* Current Step Name */}
                    <p className="mt-3 text-center text-lg font-semibold text-gray-900">
                        {steps[currentStep - 1].title}
                    </p>
                </div>
            </div>
        </div>
    );
}
