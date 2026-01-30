"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { motion } from "framer-motion";
import { BrainCircuit, Check, GraduationCap, History, Sparkles, X } from "lucide-react";
import { useState } from "react";
import { toast } from "react-toastify";

interface DiplomeAutoFillModalProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    onConfirm: (diplomes: any[]) => void;
}

const currentYear = new Date().getFullYear();
const years = Array.from({ length: 50 }, (_, i) => currentYear - i);

const diplomeTypes = [
    { value: "Doctorat", label: "Doctorat (Bac+8)", yearsToSubstract: 3 },
    { value: "Master", label: "Master (Bac+5)", yearsToSubstract: 2 },
    { value: "Licence", label: "Licence (Bac+3)", yearsToSubstract: 3 },
    { value: "BTS", label: "BTS (Bac+2)", yearsToSubstract: 2 },
    { value: "DUT", label: "DUT (Bac+2)", yearsToSubstract: 2 },
    { value: "BAC", label: "BAC", yearsToSubstract: 3 },
];

export default function DiplomeAutoFillModal({ open, onOpenChange, onConfirm }: DiplomeAutoFillModalProps) {
    const [step, setStep] = useState<1 | 2>(1);
    const [formData, setFormData] = useState({
        diplome: "",
        dateDebut: "",
        dateFin: "",
        serie: "",
        ecole: "",
        specialite: ""
    });
    const [generatedDiplomes, setGeneratedDiplomes] = useState<any[]>([]);

    // Auto-fill start date based on diploma duration
    useState(() => {
        // Init logic if needed
    });

    // Effect to update start date when diploma or end date changes, if start date is empty
    const updateStartDate = (endYearStr: string, diplomaValue: string) => {
        if (!endYearStr || !diplomaValue) return;

        const type = diplomeTypes.find(d => d.value === diplomaValue);
        if (type && type.yearsToSubstract) {
            const end = parseInt(endYearStr);
            const start = end - type.yearsToSubstract;
            setFormData(prev => ({
                ...prev,
                dateDebut: start.toString()
            }));
        }
    };

    const generateParcours = () => {
        if (!formData.diplome || !formData.dateDebut || !formData.dateFin) {
            toast.error("Veuillez remplir les informations obligatoires");
            return;
        }

        const parcours = [];
        let startYear = parseInt(formData.dateDebut);
        let endYear = parseInt(formData.dateFin);
        const startIndex = diplomeTypes.findIndex(d => d.value === formData.diplome);

        // Ajouter le diplôme actuel
        parcours.push({
            diplome: { value: formData.diplome + (formData.specialite ? ` en ${formData.specialite}` : "") },
            ecole: { value: formData.ecole || "Université / École" },
            dateDebut: { value: startYear.toString() },
            dateFin: { value: endYear.toString() },
            description: { value: `Obtention du ${formData.diplome}${formData.serie ? ` Série ${formData.serie}` : ""}` }
        });

        // Générer les diplômes précédents
        if (startIndex !== -1) {
            // On recule depuis l'année de début du diplôme actuel
            let yearCursor = startYear;

            // Si on commence au dessus du BAC, on ajoute le BAC
            if (startIndex < 5) { // 5 est l'index du BAC
                const bacYear = yearCursor;
                parcours.push({
                    diplome: { value: `Baccalauréat${formData.serie ? ` Série ${formData.serie}` : ""}` },
                    ecole: { value: "Lycée ..." },
                    dateDebut: { value: (bacYear - 3).toString() },
                    dateFin: { value: bacYear.toString() },
                    description: { value: "Diplôme de fin d'études secondaires" }
                });
                yearCursor = bacYear - 3;
            }

            // Ajouter le BEPC (BAC - 3ans - 1 an pour la 3ème ? Non c'est généralement 4 ans de collège 6e-3e)
            // En système francophone : 
            // Terminale -> 30 juin Année N  (BAC)
            // 1ère
            // 2nde
            // 3ème -> 30 juin Année N-3 (BEPC)
            const bepcYear = yearCursor; // On assume yearCursor est l'année d'entrée en 2nde donc fin de 3ème
            parcours.push({
                diplome: { value: "BEPC" },
                ecole: { value: "Collège ..." },
                dateDebut: { value: (bepcYear - 4).toString() }, // 6e, 5e, 4e, 3e
                dateFin: { value: bepcYear.toString() },
                description: { value: "Brevet d'Études du Premier Cycle" }
            });

            const cepYear = bepcYear - 4;
            parcours.push({
                diplome: { value: "CEP" },
                ecole: { value: "École Primaire ..." },
                dateDebut: { value: (cepYear - 6).toString() }, // CP1 à CM2 (6 ans)
                dateFin: { value: cepYear.toString() },
                description: { value: "Certificat d'Études Primaires" }
            });
        }

        setGeneratedDiplomes(parcours);
        setStep(2);
    };

    const handleConfirm = () => {
        onConfirm(generatedDiplomes);
        onOpenChange(false);
        // Reset steps and data for next time
        setTimeout(() => {
            setStep(1);
            setGeneratedDiplomes([]);
        }, 500);
    };

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="sm:max-w-md border-none overflow-hidden bg-white shadow-2xl">
                <DialogHeader className="bg-linear-to-r from-blue-600 to-cyan-600 -mx-6 -mt-6 p-6 text-white mb-4">
                    <div className="flex items-center gap-3 mb-2">
                        <div className="p-2 bg-white/20 rounded-lg backdrop-blur-sm">
                            <BrainCircuit className="w-6 h-6" />
                        </div>
                        <DialogTitle className="text-xl">Assistant Parcours IA</DialogTitle>
                    </div>
                    <DialogDescription className="text-blue-50">
                        {step === 1
                            ? "Renseignez votre dernier diplôme, je reconstitue le reste."
                            : "Vérifiez et validez le parcours généré."}
                    </DialogDescription>
                </DialogHeader>

                <div className="space-y-4">
                    {step === 1 ? (
                        <motion.div
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            className="space-y-4"
                        >
                            <div className="space-y-2">
                                <Label>Dernier Diplôme Obtenu</Label>
                                <Select onValueChange={(v) => {
                                    setFormData(prev => ({ ...prev, diplome: v }));
                                    if (formData.dateFin) updateStartDate(formData.dateFin, v);
                                }}>
                                    <SelectTrigger className="h-11">
                                        <SelectValue placeholder="Sélectionnez..." />
                                    </SelectTrigger>
                                    <SelectContent>
                                        {diplomeTypes.map(d => (
                                            <SelectItem key={d.value} value={d.value}>{d.label}</SelectItem>
                                        ))}
                                    </SelectContent>
                                </Select>
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <div className="space-y-2">
                                    <Label>Année de début</Label>
                                    <Select onValueChange={(v) => setFormData({ ...formData, dateDebut: v })}>
                                        <SelectTrigger className="h-11">
                                            <SelectValue placeholder="Début" />
                                        </SelectTrigger>
                                        <SelectContent className="max-h-[200px]">
                                            {years.map(y => (
                                                <SelectItem key={y} value={y.toString()}>{y}</SelectItem>
                                            ))}
                                        </SelectContent>
                                    </Select>
                                </div>
                                <div className="space-y-2">
                                    <Label>Année de fin</Label>
                                    <Select onValueChange={(v) => {
                                        setFormData(prev => ({ ...prev, dateFin: v }));
                                        if (formData.diplome) updateStartDate(v, formData.diplome);
                                    }}>
                                        <SelectTrigger className="h-11">
                                            <SelectValue placeholder="Fin" />
                                        </SelectTrigger>
                                        <SelectContent className="max-h-[200px]">
                                            {years.map(y => (
                                                <SelectItem key={y} value={y.toString()}>{y}</SelectItem>
                                            ))}
                                        </SelectContent>
                                    </Select>
                                </div>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div className="space-y-2 md:col-span-2">
                                    <Label>Série (Bac/Lycée)</Label>
                                    <Select onValueChange={(v) => setFormData({ ...formData, serie: v })}>
                                        <SelectTrigger className="h-11">
                                            <SelectValue placeholder="Ex: D, C, G2..." />
                                        </SelectTrigger>
                                        <SelectContent>
                                            {["A", "C", "D", "E", "F1", "F2", "F3", "F4", "G1", "G2", "H"].map(s => (
                                                <SelectItem key={s} value={s}>Série {s}</SelectItem>
                                            ))}
                                            <SelectItem value="Autre">Autre</SelectItem>
                                        </SelectContent>
                                    </Select>
                                </div>

                                <div className="space-y-2">
                                    <Label>École / Université (Optionnel)</Label>
                                    <Input
                                        placeholder="Nom de l'établissement"
                                        className="h-11"
                                        onChange={(e) => setFormData({ ...formData, ecole: e.target.value })}
                                    />
                                </div>
                                <div className="space-y-2">
                                    <Label>Spécialité (Optionnel)</Label>
                                    <Input
                                        placeholder="Ex: Informatique, Droit..."
                                        className="h-11"
                                        onChange={(e) => setFormData({ ...formData, specialite: e.target.value })}
                                    />
                                </div>

                                <div className="md:col-span-2">
                                    <Button
                                        className="w-full h-12 mt-2 bg-linear-to-r from-blue-600 to-cyan-600 font-bold text-lg shadow-lg hover:shadow-blue-200/50 transition-all"
                                        onClick={generateParcours}
                                    >
                                        <Sparkles className="w-5 h-5 mr-2" />
                                        Générer mon parcours
                                    </Button>
                                </div>
                            </div>
                        </motion.div>
                    ) : (
                        <motion.div
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            className="space-y-3 max-h-[400px] overflow-y-auto pr-2 custom-scrollbar"
                        >
                            {generatedDiplomes.map((dip, idx) => (
                                <Card key={idx} className="border-l-4 border-l-blue-500 overflow-hidden">
                                    <CardContent className="p-3 flex justify-between items-center bg-gray-50/50">
                                        <div>
                                            <h4 className="font-bold text-gray-800">{dip.diplome.value}</h4>
                                            <div className="flex items-center gap-2 text-xs text-gray-500 mt-1">
                                                <GraduationCap className="w-3 h-3" />
                                                <span>{dip.ecole.value}</span>
                                                <span className="mx-1">•</span>
                                                <History className="w-3 h-3" />
                                                <span>{dip.dateDebut.value} - {dip.dateFin.value}</span>
                                            </div>
                                        </div>
                                        <Button
                                            size="icon"
                                            variant="ghost"
                                            className="text-gray-400 hover:text-red-500"
                                            onClick={() => {
                                                const newDiplomes = [...generatedDiplomes];
                                                newDiplomes.splice(idx, 1);
                                                setGeneratedDiplomes(newDiplomes);
                                            }}
                                        >
                                            <X className="w-4 h-4" />
                                        </Button>
                                    </CardContent>
                                </Card>
                            ))}
                            <div className="flex gap-3 mt-4 pt-2">
                                <Button variant="outline" className="flex-1" onClick={() => setStep(1)}>
                                    Retour
                                </Button>
                                <Button className="flex-1 bg-green-600 hover:bg-green-700 text-white" onClick={handleConfirm}>
                                    <Check className="w-4 h-4 mr-2" />
                                    Valider & Insérer
                                </Button>
                            </div>
                        </motion.div>
                    )}
                </div>
            </DialogContent>
        </Dialog>
    );
}
