import { Button } from "@/components/ui/button";
import { AnimatePresence, motion } from "framer-motion";
import { AlertTriangle, ArrowRight } from "lucide-react";

export type Issue = {
    id: string;
    title: string;
    description: string;
    severity: 'error' | 'warning';
    actionLabel?: string;
    onAction?: () => void;
};

interface BlockingIssuesModalProps {
    isOpen: boolean;
    onClose: () => void;
    issues: Issue[];
    onProceedAnyway?: () => void; // For warnings
}

export const BlockingIssuesModal = ({ isOpen, onClose, issues, onProceedAnyway }: BlockingIssuesModalProps) => {
    const errors = issues.filter(i => i.severity === 'error');
    const warnings = issues.filter(i => i.severity === 'warning');
    const hasErrors = errors.length > 0;

    return (
        <AnimatePresence>
            {isOpen && (
                <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-[1000] flex items-center justify-center p-4">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.9 }}
                        className="bg-white rounded-2xl shadow-2xl max-w-md w-full overflow-hidden"
                        onClick={(e) => e.stopPropagation()}
                    >
                        {/* Header */}
                        <div className={`p-6 ${hasErrors ? 'bg-red-50' : 'bg-orange-50'} flex gap-4 items-start`}>
                            <div className={`p-3 rounded-full ${hasErrors ? 'bg-red-100' : 'bg-orange-100'} shrink-0`}>
                                <AlertTriangle className={`w-8 h-8 ${hasErrors ? 'text-red-600' : 'text-orange-600'}`} />
                            </div>
                            <div>
                                <h3 className={`text-xl font-bold ${hasErrors ? 'text-red-900' : 'text-orange-900'}`}>
                                    {hasErrors ? "Candidature Incomplète" : "Vérification requise"}
                                </h3>
                                <p className={`text-sm ${hasErrors ? 'text-red-700' : 'text-orange-700'} mt-1`}>
                                    {hasErrors
                                        ? "Certains éléments bloquants doivent être corrigés avant de continuer."
                                        : "Il manque quelques éléments recommandés, mais vous pouvez continuer."}
                                </p>
                            </div>
                        </div>

                        {/* Issues List */}
                        <div className="p-6 space-y-4 max-h-[60vh] overflow-y-auto">
                            {issues.map((issue) => (
                                <div key={issue.id} className="flex gap-3 p-3 rounded-xl border border-slate-100 hover:bg-slate-50 transition-colors">
                                    <div className={`w-1.5 h-full rounded-full shrink-0 ${issue.severity === 'error' ? 'bg-red-400' : 'bg-orange-400'}`} />
                                    <div className="flex-1">
                                        <h4 className="font-semibold text-slate-900">{issue.title}</h4>
                                        <p className="text-sm text-slate-600">{issue.description}</p>
                                        {issue.actionLabel && issue.onAction && (
                                            <Button
                                                variant="link"
                                                onClick={() => {
                                                    issue.onAction?.();
                                                    onClose();
                                                }}
                                                className="h-auto p-0 text-blue-600 font-bold mt-1 text-xs"
                                            >
                                                {issue.actionLabel} <ArrowRight className="w-3 h-3 ml-1" />
                                            </Button>
                                        )}
                                    </div>
                                </div>
                            ))}
                        </div>

                        {/* Footer */}
                        <div className="p-6 bg-slate-50 border-t border-slate-100 flex justify-end gap-3">
                            <Button variant="ghost" onClick={onClose}>
                                Retour
                            </Button>
                            {!hasErrors && onProceedAnyway && (
                                <Button onClick={() => {
                                    onProceedAnyway();
                                    onClose();
                                }} className="bg-orange-500 hover:bg-orange-600 text-white">
                                    Continuer quand même
                                </Button>
                            )}
                        </div>
                    </motion.div>
                </div>
            )}
        </AnimatePresence>
    );
};
