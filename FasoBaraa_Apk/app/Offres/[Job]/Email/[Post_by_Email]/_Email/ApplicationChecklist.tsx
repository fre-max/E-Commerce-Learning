import { useDocumentStore } from "@/app/Candidat/Mes_Documents/_Documents/_Core/useDocumentStore";
import { useBuildDos } from "@/app/Offres/[Job]/_Core/Dossier_store";
import { useApplicationDocumentStore } from "@/lib/zustand/ApplicationDocumentStore";
import { useBaaraStore } from "@/lib/zustand/Job_Store/Baara_Store";
import { AnimatePresence, motion } from "framer-motion";
import { CheckCircle, Circle, FileText, ListChecks } from "lucide-react";
import { useState } from "react";

export const ApplicationChecklist = ({ jobId }: { jobId: number }) => {
    const [isOpen, setIsOpen] = useState(false);
    const { Doc } = useBuildDos();
    const { Baara } = useBaaraStore();
    const { getApplicationDocuments } = useApplicationDocumentStore();
    const { documents } = useDocumentStore();

    const job = Baara.find(j => j.id === jobId);
    const applicationDocs = getApplicationDocuments(jobId);

    // Define items to check
    const items = [
        {
            id: 'cv',
            label: 'CV Professionnel',
            isReady: !!Doc.cv,
            required: true
        },
        {
            id: 'letter',
            label: 'Lettre de Motivation',
            isReady: !!Doc.lettre,
            required: false // Often optional
        },
        ...(job?.required || []).map(req => ({
            id: req.Type || req.DocName,
            label: req.DocName,
            isReady: !!applicationDocs.find(d => d.documentType === req.Type),
            required: true
        }))
    ];

    const completedCount = items.filter(i => i.isReady).length;
    const totalCount = items.length;
    const progress = (completedCount / totalCount) * 100;

    return (
        <div className="fixed bottom-4 right-4 z-40 flex flex-col items-end gap-2">
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: 20, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 20, scale: 0.95 }}
                        className="bg-white rounded-2xl shadow-2xl p-5 sm:p-6 w-[calc(100vw-2rem)] sm:w-80 mb-2 border border-slate-200"
                    >
                        <div className="flex items-center justify-between mb-4">
                            <h3 className="font-bold text-slate-900 flex items-center gap-2">
                                <ListChecks className="w-5 h-5 text-blue-600" />
                                <span className="truncate">Complétude Dossier</span>
                            </h3>
                            <span className="text-sm font-semibold text-blue-600 shrink-0">
                                {Math.round(progress)}%
                            </span>
                        </div>

                        {/* Progress Bar */}
                        <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden mb-6">
                            <motion.div
                                className="h-full bg-blue-600"
                                initial={{ width: 0 }}
                                animate={{ width: `${progress}%` }}
                                transition={{ duration: 0.5 }}
                            />
                        </div>

                        {/* Checklist Items */}
                        <div className="space-y-3 max-h-[40vh] overflow-y-auto pr-1">
                            {items.map((item, idx) => (
                                <div key={idx} className="flex items-center gap-3">
                                    {item.isReady ? (
                                        <CheckCircle className="w-5 h-5 text-green-500 shrink-0" />
                                    ) : (
                                        <Circle className="w-5 h-5 text-slate-300 shrink-0" />
                                    )}
                                    <span className={`text-sm ${item.isReady ? 'text-slate-900 font-medium' : 'text-slate-500'}`}>
                                        {item.label}
                                    </span>
                                    {item.required && !item.isReady && (
                                        <span className="text-[10px] bg-red-100 text-red-600 px-1.5 py-0.5 rounded font-bold ml-auto shrink-0">
                                            REQUIS
                                        </span>
                                    )}
                                </div>
                            ))}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            <button
                onClick={() => setIsOpen(!isOpen)}
                className="bg-white hover:bg-slate-50 text-slate-900 p-3 sm:p-4 rounded-full shadow-xl border border-slate-200 flex items-center gap-2 sm:gap-3 transition-transform hover:scale-105"
            >
                <div className="relative">
                    <FileText className="w-6 h-6 text-blue-600" />
                    {completedCount === totalCount && (
                        <div className="absolute -top-1 -right-1 bg-green-500 w-3 h-3 rounded-full border-2 border-white" />
                    )}
                </div>
                <span className="font-bold hidden sm:inline">Ma Checklist</span>
                <div className="bg-slate-100 text-slate-600 px-2 py-0.5 rounded-full text-xs font-bold">
                    {completedCount}/{totalCount}
                </div>
            </button>
        </div>
    );
};
