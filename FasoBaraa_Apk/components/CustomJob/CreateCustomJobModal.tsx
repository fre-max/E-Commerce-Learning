import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label_Aceter";
import { useCustomJobStore } from "@/lib/zustand/CustomJobStore";
import { AnimatePresence, motion } from "framer-motion";
import {
    ArrowLeft,
    ArrowRight,
    Briefcase,
    Building2,
    Check,
    CheckCircle2,
    FileText,
    Link as LinkIcon,
    Mail,
    Plus,
    X
} from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { toast } from "react-toastify";

interface CreateCustomJobModalProps {
    isOpen: boolean;
    onClose: () => void;
}

type OnboardingStep = 1 | 2 | 3;
type ApplicationMethod = "Email" | "Whatsapp" | "Lien";

const COMMON_DOCUMENTS = [
    { name: "CV", type: "CV" },
    { name: "Lettre de motivation", type: "Lettre de motivation" },
    { name: "Portfolio", type: "Portfolio" },
    { name: "Diplômes", type: "Diplômes" },
    { name: "Certificats", type: "Certificats" },
];

export default function CreateCustomJobModal({ isOpen, onClose }: CreateCustomJobModalProps) {
    const router = useRouter();
    const { addCustomJob } = useCustomJobStore();

    const [step, setStep] = useState<OnboardingStep>(1);
    const [formData, setFormData] = useState({
        title: "",
        company: "",
        email: "",
        location: "",
        applicationMethods: ["Email"] as ApplicationMethod[],
        externalUrl: "",
    });

    const [selectedDocs, setSelectedDocs] = useState<string[]>(["CV", "Lettre de motivation"]);
    const [customDoc, setCustomDoc] = useState("");

    const handleNext = () => {
        // Validation pour step 1
        if (step === 1) {
            if (!formData.title.trim()) {
                toast.error("Le titre du poste est requis");
                return;
            }
            if (!formData.company.trim()) {
                toast.error("L'entreprise est requise");
                return;
            }
            if (formData.applicationMethods.length === 0) {
                toast.error("Sélectionnez au moins une méthode de candidature");
                return;
            }
            if (formData.applicationMethods.includes("Lien") && !formData.externalUrl.trim()) {
                toast.error("Veuillez renseigner le lien de candidature");
                return;
            }
        }

        if (step < 3) {
            setStep((prev) => (prev + 1) as OnboardingStep);
        }
    };

    const handleBack = () => {
        if (step > 1) {
            setStep((prev) => (prev - 1) as OnboardingStep);
        }
    };

    const toggleMethod = (method: ApplicationMethod) => {
        setFormData((prev) => {
            const methods = prev.applicationMethods.includes(method)
                ? prev.applicationMethods.filter((m) => m !== method)
                : [...prev.applicationMethods, method];
            return { ...prev, applicationMethods: methods };
        });
    };

    const toggleDocument = (docName: string) => {
        setSelectedDocs((prev) =>
            prev.includes(docName)
                ? prev.filter((d) => d !== docName)
                : [...prev, docName]
        );
    };

    const addCustomDocument = () => {
        if (customDoc.trim() && !selectedDocs.includes(customDoc.trim())) {
            setSelectedDocs((prev) => [...prev, customDoc.trim()]);
            setCustomDoc("");
        }
    };

    const handleCreate = () => {
        console.log("🎯 [CUSTOM-JOB] Création d'une offre personnalisée");

        const requiredDocuments = selectedDocs.map((docName) => ({
            DocName: docName,
            Type: docName,
        }));

        const jobId = addCustomJob({
            title: formData.title,
            company: formData.company,
            email: formData.email || undefined,
            location: formData.location || undefined,
            requiredDocuments,
        });

        toast.success(`✅ Offre "${formData.title}" créée !`);

        // Rediriger vers la route appropriée selon la première méthode sélectionnée
        let route = `/Offres`;

        if (formData.applicationMethods.includes("Email")) {
            route = `/Offres/${jobId}/Email/post_by_email`;
        } else if (formData.applicationMethods.includes("Whatsapp")) {
            route = `/Offres/${jobId}/Whatsapp/post_by_whatsapp`;
        } else if (formData.applicationMethods.includes("Lien") && formData.externalUrl) {
            // Ouvrir le lien externe dans un nouvel onglet
            window.open(formData.externalUrl, '_blank');
        }

        console.log("🔀 Redirection vers:", route);
        console.log("📋 Méthodes disponibles:", formData.applicationMethods);
        router.push(route);
        onClose();
    };

    const handleClose = () => {
        setStep(1);
        setFormData({
            title: "",
            company: "",
            email: "",
            location: "",
            applicationMethods: ["Email"],
            externalUrl: ""
        });
        setSelectedDocs(["CV", "Lettre de motivation"]);
        setCustomDoc("");
        onClose();
    };

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
            <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="bg-white rounded-2xl max-w-2xl w-full shadow-2xl overflow-hidden max-h-[90vh] flex flex-col"
            >
                {/* Header */}
                <div className="bg-gradient-to-r from-blue-600 to-cyan-600 text-white p-6">
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                            <div className="p-2 bg-white/20 rounded-lg backdrop-blur">
                                <Briefcase className="w-6 h-6" />
                            </div>
                            <div>
                                <h2 className="text-2xl font-bold">Créer une offre externe</h2>
                                <p className="text-blue-100 text-sm">Étape {step} sur 3</p>
                            </div>
                        </div>
                        <button
                            onClick={handleClose}
                            className="p-2 hover:bg-white/20 rounded-lg transition-colors"
                        >
                            <X className="w-6 h-6" />
                        </button>
                    </div>

                    {/* Progress bar */}
                    <div className="mt-4 flex gap-2">
                        {[1, 2, 3].map((s) => (
                            <div
                                key={s}
                                className={`h-1 flex-1 rounded-full transition-all ${s <= step ? "bg-white" : "bg-white/30"
                                    }`}
                            />
                        ))}
                    </div>
                </div>

                {/* Content - Scrollable */}
                <div className="p-6 overflow-y-auto flex-1">
                    <AnimatePresence mode="wait">
                        {step === 1 && (
                            <motion.div
                                key="step1"
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: -20 }}
                                className="space-y-6"
                            >
                                <div>
                                    <h3 className="text-xl font-bold text-gray-900 mb-2">
                                        Informations essentielles
                                    </h3>
                                    <p className="text-gray-600">
                                        Renseignez les informations de base de l'offre
                                    </p>
                                </div>

                                <div className="space-y-4">
                                    <div>
                                        <Label className="flex items-center gap-2 mb-2">
                                            <Briefcase className="w-4 h-4" />
                                            Titre du poste <span className="text-red-500">*</span>
                                        </Label>
                                        <Input
                                            placeholder="Ex: Développeur Full-Stack"
                                            value={formData.title}
                                            onChange={(e) =>
                                                setFormData((prev) => ({ ...prev, title: e.target.value }))
                                            }
                                            autoFocus
                                        />
                                    </div>

                                    <div>
                                        <Label className="flex items-center gap-2 mb-2">
                                            <Building2 className="w-4 h-4" />
                                            Entreprise <span className="text-red-500">*</span>
                                        </Label>
                                        <Input
                                            placeholder="Ex: Google France"
                                            value={formData.company}
                                            onChange={(e) =>
                                                setFormData((prev) => ({ ...prev, company: e.target.value }))
                                            }
                                        />
                                    </div>

                                    <div>
                                        <Label className="flex items-center gap-2 mb-2">
                                            <Mail className="w-4 h-4" />
                                            Email de contact
                                        </Label>
                                        <Input
                                            type="email"
                                            placeholder="recrutement@entreprise.com"
                                            value={formData.email}
                                            onChange={(e) =>
                                                setFormData((prev) => ({ ...prev, email: e.target.value }))
                                            }
                                        />
                                    </div>

                                    <div>
                                        <Label className="mb-2">Localisation (optionnel)</Label>
                                        <Input
                                            placeholder="Ex: Paris, France"
                                            value={formData.location}
                                            onChange={(e) =>
                                                setFormData((prev) => ({ ...prev, location: e.target.value }))
                                            }
                                        />
                                    </div>

                                    <div>
                                        <Label className="flex items-center gap-2 mb-2">
                                            <Mail className="w-4 h-4" />
                                            Méthodes de candidature <span className="text-red-500">*</span>
                                        </Label>
                                        <p className="text-xs text-gray-600 mb-3">Sélectionnez une ou plusieurs options</p>

                                        <div className="space-y-3">
                                            {/* Email Option */}
                                            <button
                                                type="button"
                                                onClick={() => toggleMethod("Email")}
                                                className={`w-full p-4 border-2 rounded-xl transition-all text-left ${formData.applicationMethods.includes("Email")
                                                    ? "border-blue-500 bg-blue-50"
                                                    : "border-gray-200 hover:border-gray-300"
                                                    }`}
                                            >
                                                <div className="flex items-center gap-3">
                                                    <div className={`w-5 h-5 rounded border-2 flex items-center justify-center ${formData.applicationMethods.includes("Email")
                                                        ? "bg-blue-500 border-blue-500"
                                                        : "border-gray-300"
                                                        }`}>
                                                        {formData.applicationMethods.includes("Email") && (
                                                            <Check className="w-3 h-3 text-white" />
                                                        )}
                                                    </div>
                                                    <Mail className="w-5 h-5 text-blue-600" />
                                                    <div className="flex-1">
                                                        <p className="font-semibold text-gray-900">Email</p>
                                                        <p className="text-xs text-gray-600">Candidature par email</p>
                                                    </div>
                                                </div>
                                            </button>

                                            {/* WhatsApp Option */}
                                            <button
                                                type="button"
                                                onClick={() => toggleMethod("Whatsapp")}
                                                className={`w-full p-4 border-2 rounded-xl transition-all text-left ${formData.applicationMethods.includes("Whatsapp")
                                                    ? "border-green-500 bg-green-50"
                                                    : "border-gray-200 hover:border-gray-300"
                                                    }`}
                                            >
                                                <div className="flex items-center gap-3">
                                                    <div className={`w-5 h-5 rounded border-2 flex items-center justify-center ${formData.applicationMethods.includes("Whatsapp")
                                                        ? "bg-green-500 border-green-500"
                                                        : "border-gray-300"
                                                        }`}>
                                                        {formData.applicationMethods.includes("Whatsapp") && (
                                                            <Check className="w-3 h-3 text-white" />
                                                        )}
                                                    </div>
                                                    <svg className="w-5 h-5 text-green-600" fill="currentColor" viewBox="0 0 24 24">
                                                        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.890-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
                                                    </svg>
                                                    <div className="flex-1">
                                                        <p className="font-semibold text-gray-900">WhatsApp</p>
                                                        <p className="text-xs text-gray-600">Candidature facile</p>
                                                    </div>
                                                </div>
                                            </button>

                                            {/* External Link Option */}
                                            <button
                                                type="button"
                                                onClick={() => toggleMethod("Lien")}
                                                className={`w-full p-4 border-2 rounded-xl transition-all text-left ${formData.applicationMethods.includes("Lien")
                                                    ? "border-purple-500 bg-purple-50"
                                                    : "border-gray-200 hover:border-gray-300"
                                                    }`}
                                            >
                                                <div className="flex items-center gap-3">
                                                    <div className={`w-5 h-5 rounded border-2 flex items-center justify-center ${formData.applicationMethods.includes("Lien")
                                                        ? "bg-purple-500 border-purple-500"
                                                        : "border-gray-300"
                                                        }`}>
                                                        {formData.applicationMethods.includes("Lien") && (
                                                            <Check className="w-3 h-3 text-white" />
                                                        )}
                                                    </div>
                                                    <LinkIcon className="w-5 h-5 text-purple-600" />
                                                    <div className="flex-1">
                                                        <p className="font-semibold text-gray-900">Lien externe</p>
                                                        <p className="text-xs text-gray-600">Site de l'entreprise</p>
                                                    </div>
                                                </div>
                                            </button>

                                            {/* External URL Input */}
                                            {formData.applicationMethods.includes("Lien") && (
                                                <motion.div
                                                    initial={{ opacity: 0, height: 0 }}
                                                    animate={{ opacity: 1, height: "auto" }}
                                                    exit={{ opacity: 0, height: 0 }}
                                                    className="pl-8"
                                                >
                                                    <Label className="mb-2 text-sm">Lien de candidature <span className="text-red-500">*</span></Label>
                                                    <Input
                                                        type="url"
                                                        placeholder="https://entreprise.com/postuler"
                                                        value={formData.externalUrl}
                                                        onChange={(e) =>
                                                            setFormData((prev) => ({ ...prev, externalUrl: e.target.value }))
                                                        }
                                                    />
                                                </motion.div>
                                            )}
                                        </div>
                                    </div>
                                </div>
                            </motion.div>
                        )}

                        {step === 2 && (
                            <motion.div
                                key="step2"
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: -20 }}
                                className="space-y-6"
                            >
                                <div>
                                    <h3 className="text-xl font-bold text-gray-900 mb-2">
                                        Documents requis
                                    </h3>
                                    <p className="text-gray-600">
                                        Sélectionnez les documents nécessaires pour cette candidature
                                    </p>
                                </div>

                                <div className="space-y-3">
                                    {COMMON_DOCUMENTS.map((doc) => (
                                        <button
                                            key={doc.name}
                                            onClick={() => toggleDocument(doc.name)}
                                            className={`w-full flex items-center justify-between p-4 border-2 rounded-xl transition-all ${selectedDocs.includes(doc.name)
                                                ? "border-blue-500 bg-blue-50"
                                                : "border-gray-200 hover:border-gray-300"
                                                }`}
                                        >
                                            <div className="flex items-center gap-3">
                                                <FileText className="w-5 h-5 text-gray-600" />
                                                <span className="font-medium text-gray-900">{doc.name}</span>
                                            </div>
                                            {selectedDocs.includes(doc.name) && (
                                                <CheckCircle2 className="w-5 h-5 text-blue-600" />
                                            )}
                                        </button>
                                    ))}

                                    {/* Custom documents added */}
                                    {selectedDocs
                                        .filter((doc) => !COMMON_DOCUMENTS.find((c) => c.name === doc))
                                        .map((doc) => (
                                            <div
                                                key={doc}
                                                className="w-full flex items-center justify-between p-4 border-2 border-blue-500 bg-blue-50 rounded-xl"
                                            >
                                                <div className="flex items-center gap-3">
                                                    <FileText className="w-5 h-5 text-gray-600" />
                                                    <span className="font-medium text-gray-900">{doc}</span>
                                                </div>
                                                <button
                                                    onClick={() => toggleDocument(doc)}
                                                    className="text-red-600 hover:text-red-700"
                                                >
                                                    <X className="w-5 h-5" />
                                                </button>
                                            </div>
                                        ))}

                                    {/* Add custom document */}
                                    <div className="flex gap-2">
                                        <Input
                                            placeholder="Autre document personnalisé..."
                                            value={customDoc}
                                            onChange={(e) => setCustomDoc(e.target.value)}
                                            onKeyDown={(e) => e.key === "Enter" && addCustomDocument()}
                                        />
                                        <Button
                                            onClick={addCustomDocument}
                                            variant="outline"
                                            disabled={!customDoc.trim()}
                                        >
                                            <Plus className="w-4 h-4" />
                                        </Button>
                                    </div>
                                </div>
                            </motion.div>
                        )}

                        {step === 3 && (
                            <motion.div
                                key="step3"
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: -20 }}
                                className="space-y-6"
                            >
                                <div className="text-center">
                                    <div className="inline-flex p-4 bg-green-100 rounded-full mb-4">
                                        <Check className="w-12 h-12 text-green-600" />
                                    </div>
                                    <h3 className="text-xl font-bold text-gray-900 mb-2">
                                        Récapitulatif
                                    </h3>
                                    <p className="text-gray-600">
                                        Vérifiez les informations avant de créer l'offre
                                    </p>
                                </div>

                                <div className="bg-gray-50 rounded-xl p-6 space-y-4">
                                    <div className="flex items-start gap-3">
                                        <Briefcase className="w-5 h-5 text-blue-600 mt-0.5" />
                                        <div>
                                            <p className="text-sm text-gray-600">Poste</p>
                                            <p className="font-bold text-gray-900 text-lg">{formData.title}</p>
                                        </div>
                                    </div>

                                    <div className="flex items-start gap-3">
                                        <Building2 className="w-5 h-5 text-blue-600 mt-0.5" />
                                        <div>
                                            <p className="text-sm text-gray-600">Entreprise</p>
                                            <p className="font-medium text-gray-900">{formData.company}</p>
                                        </div>
                                    </div>

                                    {formData.email && (
                                        <div className="flex items-start gap-3">
                                            <Mail className="w-5 h-5 text-blue-600 mt-0.5" />
                                            <div>
                                                <p className="text-sm text-gray-600">Contact</p>
                                                <p className="font-medium text-gray-900">{formData.email}</p>
                                            </div>
                                        </div>
                                    )}

                                    <div className="flex items-start gap-3">
                                        <Mail className="w-5 h-5 text-blue-600 mt-0.5" />
                                        <div>
                                            <p className="text-sm text-gray-600">Méthodes</p>
                                            <div className="flex flex-wrap gap-2 mt-1">
                                                {formData.applicationMethods.map((method) => (
                                                    <span
                                                        key={method}
                                                        className={`px-3 py-1 rounded-full text-xs font-medium ${method === "Email" ? "bg-blue-100 text-blue-700" :
                                                            method === "Whatsapp" ? "bg-green-100 text-green-700" :
                                                                "bg-purple-100 text-purple-700"
                                                            }`}
                                                    >
                                                        {method === "Email" ? "📧 Email" :
                                                            method === "Whatsapp" ? "💬 WhatsApp" :
                                                                "🔗 Lien"}
                                                    </span>
                                                ))}
                                            </div>
                                            {formData.externalUrl && (
                                                <p className="text-sm text-gray-600 mt-2 break-all">{formData.externalUrl}</p>
                                            )}
                                        </div>
                                    </div>

                                    <div className="flex items-start gap-3">
                                        <FileText className="w-5 h-5 text-blue-600 mt-0.5" />
                                        <div>
                                            <p className="text-sm text-gray-600">Documents requis</p>
                                            <p className="font-medium text-gray-900">
                                                {selectedDocs.length} document{selectedDocs.length > 1 ? "s" : ""}
                                            </p>
                                            <div className="flex flex-wrap gap-2 mt-2">
                                                {selectedDocs.map((doc) => (
                                                    <span
                                                        key={doc}
                                                        className="px-2 py-1 bg-blue-100 text-blue-700 text-xs rounded-full"
                                                    >
                                                        {doc}
                                                    </span>
                                                ))}
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                                    <p className="text-sm text-blue-900">
                                        <span className="font-semibold">💡 Astuce :</span> Vous pourrez compléter
                                        les détails de l'offre plus tard (description, compétences, etc.)
                                    </p>
                                </div>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>

                {/* Footer */}
                <div className="flex justify-between p-6 border-t border-gray-200 bg-gray-50">
                    <Button
                        variant="outline"
                        onClick={step === 1 ? handleClose : handleBack}
                    >
                        <ArrowLeft className="w-4 h-4 mr-2" />
                        {step === 1 ? "Annuler" : "Retour"}
                    </Button>

                    {step < 3 ? (
                        <Button
                            onClick={handleNext}
                            className="bg-blue-600 hover:bg-blue-700 text-white"
                        >
                            Suivant
                            <ArrowRight className="w-4 h-4 ml-2" />
                        </Button>
                    ) : (
                        <Button
                            onClick={handleCreate}
                            className="bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 text-white"
                        >
                            <Check className="w-4 h-4 mr-2" />
                            Créer l'offre
                        </Button>
                    )}
                </div>
            </motion.div>
        </div>
    );
}
