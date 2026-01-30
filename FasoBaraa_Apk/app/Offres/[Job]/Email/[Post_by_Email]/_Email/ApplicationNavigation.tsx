"use client";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { ArrowLeft, ArrowRight } from "lucide-react";

interface ApplicationNavigationProps {
    currentStep: number;
    totalSteps: number;
    onNext: () => void;
    onPrevious: () => void;
}

export default function ApplicationNavigation({
    currentStep,
    totalSteps,
    onNext,
    onPrevious,
}: ApplicationNavigationProps) {
    const isFirstStep = currentStep === 1;
    const isLastStep = currentStep === totalSteps;

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="w-full p-4 sm:p-6 flex justify-between items-center"
        >
            <Button
                onClick={onPrevious}
                disabled={isFirstStep}
                variant="outline"
                size="lg"
                className="flex items-center gap-2 px-6 hover:bg-gray-50 disabled:opacity-50"
            >
                <ArrowLeft className="w-4 h-4" />
                Précédent
            </Button>

            <div className="hidden md:block text-sm text-gray-500">
                Vous pouvez revenir en arrière à tout moment
            </div>

            <Button
                onClick={onNext}
                disabled={isLastStep}
                size="lg"
                className="flex items-center gap-2 px-6 bg-linear-to-r from-blue-600 to-green-600 hover:from-blue-700 hover:to-green-700 text-white shadow-lg hover:shadow-xl transition-all"
            >
                Suivant
                <ArrowRight className="w-4 h-4" />
            </Button>
        </motion.div>
    );
}
