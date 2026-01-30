"use client";

import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import { Label } from "@/components/ui/label";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { cn } from "@/lib/utils/utils";
import { format } from "date-fns";
import { fr } from "date-fns/locale";
import { CalendarIcon, Eraser, Palette, PenTool } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import SignatureCanvas from "react-signature-canvas";

interface CVSignatureProps {
    onSignatureComplete: (signatureData: string, date: Date, color: string) => void;
    onBack: () => void;
}

const SIGNATURE_COLORS = [
    { name: "Noir", value: "#000000" },
    { name: "Bleu", value: "#1e40af" },
    { name: "Bleu Marine", value: "#1e3a8a" },
    { name: "Vert Foncé", value: "#166534" },
    { name: "Marron", value: "#78350f" },
    { name: "Gris Foncé", value: "#374151" },
];

export function CVSignature({ onSignatureComplete, onBack }: CVSignatureProps) {
    const signatureRef = useRef<SignatureCanvas>(null);
    const [date, setDate] = useState<Date>(new Date());
    const [hasSignature, setHasSignature] = useState(false);
    const [signatureColor, setSignatureColor] = useState("#000000");

    useEffect(() => {
        // Resize canvas to fit container
        const handleResize = () => {
            if (signatureRef.current) {
                const canvas = signatureRef.current.getCanvas();
                const container = canvas.parentElement;
                if (container) {
                    canvas.width = container.clientWidth;
                    canvas.height = container.clientHeight;
                }
            }
        };

        handleResize();
        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, []);

    const handleClear = () => {
        signatureRef.current?.clear();
        setHasSignature(false);

    };

    const handleEnd = () => {
        if (signatureRef.current && !signatureRef.current.isEmpty()) {
            setHasSignature(true);

        }
    };

    const handleColorChange = (color: string) => {
        setSignatureColor(color);
        // Clear and reset canvas when color changes
        if (signatureRef.current && !signatureRef.current.isEmpty()) {
            const shouldClear = confirm("Changer la couleur effacera votre signature actuelle. Continuer ?");
            if (shouldClear) {
                handleClear();
            }
        }
    };

    const handleSubmit = () => {
        if (signatureRef.current && !signatureRef.current.isEmpty()) {
            const signatureData = signatureRef.current.toDataURL();
            onSignatureComplete(signatureData, date, signatureColor);
        }
    };

    return (
        <div className=" mx-auto h-full overflow-auto py-8 px-4">
            <div className="bg-white  rounded-2xl border border-gray-200 shadow-sm p-8">
                <div className="flex  items-center gap-3 mb-6">
                    <div className="p-2 bg-purple-100 rounded-lg">
                        <PenTool className="w-6 h-6 text-purple-600" />
                    </div>
                    <div>
                        <h3 className="text-2xl font-bold text-gray-900">Signature et Date</h3>
                        <p className="text-sm text-gray-500 mt-1">
                            Signez votre CV pour le personnaliser
                        </p>
                    </div>
                </div>

                <div className="flex flex-col gap-6">

                    {/* Color Selection */}
                    <div className="flex gap-6">
                        <Label className="text-sm font-medium text-gray-700 flex items-center gap-2">
                            <Palette className="w-4 h-4" />
                            Couleur de la signature
                        </Label>
                        <div className="grid grid-cols-6 gap-2">
                            {SIGNATURE_COLORS.map((color) => (
                                <button
                                    key={color.value}
                                    onClick={() => handleColorChange(color.value)}
                                    className={cn(
                                        "w-4 h-4 aspect-square rounded-lg border-2 transition-all hover:scale-110",
                                        signatureColor === color.value
                                            ? "border-purple-600 ring-2 ring-purple-200"
                                            : "border-gray-300 hover:border-gray-400"
                                    )}
                                    style={{ backgroundColor: color.value }}
                                    title={color.name}
                                />
                            ))}
                        </div>
                        <p className="text-xs text-gray-500">
                            Couleur sélectionnée: {SIGNATURE_COLORS.find(c => c.value === signatureColor)?.name}
                        </p>
                    </div>

                    {/* Signature Canvas */}
                    <div className="space-y-2">
                        <div className="flex items-center justify-between">
                            <Label className="text-sm font-medium text-gray-700">
                                Signature <span className="text-red-500">*</span>
                            </Label>
                            <Button
                                variant="ghost"
                                size="sm"
                                onClick={handleClear}
                                className="text-red-500 hover:text-red-700 hover:bg-red-50"
                            >
                                <Eraser className="w-4 h-4 mr-2" />
                                Effacer
                            </Button>
                        </div>

                        <div className="relative border-2 border-dashed border-gray-300 rounded-xl overflow-hidden bg-gray-50 hover:border-purple-400 transition-colors">
                            <div className="absolute top-4 left-4 text-gray-400 text-sm pointer-events-none">
                                Signez ici...
                            </div>
                            <SignatureCanvas
                                ref={signatureRef}
                                canvasProps={{
                                    className: 'w-full h-64 cursor-crosshair',
                                }}
                                onEnd={handleEnd}
                                penColor={signatureColor}
                                minWidth={1}
                                maxWidth={3}
                            />
                        </div>

                        {hasSignature && (
                            <div className="flex items-center gap-2 text-green-600 text-sm">
                                <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                                Signature enregistrée
                            </div>
                        )}
                    </div>

                    {/* Info Box */}
                    <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                        <p className="text-sm text-blue-800">
                            💡 <strong>Astuce :</strong> Votre signature sera ajoutée au bas de votre CV.
                            Assurez-vous qu'elle soit lisible et professionnelle.
                        </p>
                    </div>
                </div>

                {/* Date Selection */}
                <div className="flex flex-col w-full h-full space-y-2">
                    <Label className="text-sm font-medium text-gray-700">
                        Date de signature <span className="text-red-500">*</span>
                    </Label>
                    <Popover >
                        <PopoverTrigger className="w-full h-full">
                            <Button
                                variant="outline"
                                className={cn(
                                    "w-full justify-start text-left font-normal h-12",
                                    !date && "text-muted-foreground"
                                )}
                            >
                                <CalendarIcon className="mr-2 h-4 w-4" />
                                {date ? format(date, "PPP", { locale: fr }) : "Sélectionner une date"}
                            </Button>
                        </PopoverTrigger>
                        <PopoverContent className="w-auto p-0" align="start">
                            <Calendar
                                mode="single"
                                selected={date}
                                onSelect={(newDate) => newDate && setDate(newDate)}
                                initialFocus
                                locale={fr}
                            />
                        </PopoverContent>
                    </Popover>
                </div>

                {/* Action Buttons */}
                <div className="mt-8 flex gap-4">
                    <Button
                        variant="outline"
                        onClick={onBack}
                        className="flex-1 py-6 text-base"
                    >
                        Retour
                    </Button>
                    <Button
                        onClick={handleSubmit}
                        disabled={!hasSignature}
                        className="flex-1 py-6 text-base bg-purple-600 hover:bg-purple-700 text-white shadow-lg hover:shadow-xl transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                        Continuer
                    </Button>
                </div>
            </div>
        </div>
    );
}
