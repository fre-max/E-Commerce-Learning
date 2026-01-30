import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { cn } from '@/lib/utils/utils'
import { useCV_PreConfig_General_Info, useCVPreConfig_1, useCVPreConfig_2, useCVPreConfig_3 } from '@/lib/zustand/CV/CVPréConfigStore'
import { motion } from 'framer-motion'
import { Check, Edit3, FileText, Plus, Sparkles } from 'lucide-react'
import { useRouter } from 'next/navigation'
import { useState } from 'react'
import { v4 } from 'uuid'
import { useCVHomeStore } from './_Core/useCVHomeStore'

export default function CVTypeChoiceModal() {
    const router = useRouter()

    const {
        selectedTemplate: CVInfo, selectedTemplateTypeModal: open, setSelectedTemplateTypeModal: setOpen,
    } = useCVHomeStore()

    const [selectedSlot, setSelectedSlot] = useState<number | null>(null)
    const { CVInfo: CV1Info, ChangeCVState: ChangeCV1State } = useCVPreConfig_1()
    const { CVInfo: CV2Info, ChangeCVState: ChangeCV2State } = useCVPreConfig_2()
    const { CVInfo: CV3Info, ChangeCVState: ChangeCV3State } = useCVPreConfig_3()
    const { GeneralInfo, GeneralInfoChange } = useCV_PreConfig_General_Info()


    if (!CVInfo) {
        return (
            <Dialog open={open} onOpenChange={setOpen}>
                <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
                    <DialogHeader className="space-y-3">
                        <DialogTitle className="text-2xl font-bold text-center">
                            Veuillez choisir un template
                        </DialogTitle>
                        <p className="text-sm text-gray-500 text-center">
                            Veuillez choisir un template pour commencer
                        </p>
                    </DialogHeader>
                </DialogContent>
            </Dialog>
        )
    }


    const handleSelect_pré_config_CV1 = () => {
        setOpen(false)
        ChangeCV1State({
            isUse: true,
            templeteName: CVInfo.name,
            templeteId: CVInfo.id
        })
        GeneralInfoChange({
            PreConfigUse: true,
            CurrentUseEmplacement: "1",
            EmplacementName: "useCVPreConfig_1"
        })
        router.push(`/Candidat/Mon_CV/${CVInfo.name}?mode=preconfig&slot=1&id=${CVInfo.id}`);
    }
    const handleSelect_pré_config_CV2 = () => {
        setOpen(false)
        ChangeCV2State({
            isUse: true,
            templeteName: CVInfo.name,
            templeteId: CVInfo.id
        })
        GeneralInfoChange({
            PreConfigUse: true,
            CurrentUseEmplacement: "2",
            EmplacementName: "useCVPreConfig_2"
        })
        router.push(`/Candidat/Mon_CV/${CVInfo.name}?mode=preconfig&slot=2&id=${CVInfo.id}`);
    }


    const handleSelect_pré_config_CV3 = () => {
        setOpen(false)
        ChangeCV3State({
            isUse: true,
            templeteName: CVInfo.name,
            templeteId: CVInfo.id
        })
        GeneralInfoChange({
            PreConfigUse: true,
            CurrentUseEmplacement: "3",
            EmplacementName: "useCVPreConfig_3"
        })
        router.push(`/Candidat/Mon_CV/${CVInfo.name}?mode=preconfig&slot=3&id=${CVInfo.id}`);
    }

    const handleSelectComplete = () => {
        setOpen(false)
        GeneralInfoChange({
            ...GeneralInfo,
            CurrentUseEmplacement: "null",

        })

        router.push(`/Candidat/Mon_CV/${CVInfo.name}?mode=complete&id=${CVInfo.id}`);
    }

    return (
        <Dialog open={open} onOpenChange={setOpen}>
            <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
                <DialogHeader className="space-y-3">
                    <DialogTitle className="text-2xl font-bold text-center">
                        Comment souhaitez-vous utiliser ce CV ?
                    </DialogTitle>
                    <p className="text-sm text-gray-500 text-center">
                        Choisissez le mode de création qui correspond le mieux à vos besoins
                    </p>
                </DialogHeader>

                {/* Template Preview Card */}
                <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="bg-linear-to-br from-blue-50 to-purple-50 rounded-xl p-4 border-2 border-blue-100"
                >
                    <div className="flex items-center gap-3">
                        <div className="w-12 h-12 bg-blue-500 rounded-lg flex items-center justify-center">
                            <FileText className="w-6 h-6 text-white" />
                        </div>
                        <div>
                            <h3 className="font-bold text-lg text-gray-800">{CVInfo.name}</h3>
                            <p className="text-sm text-gray-600">Template sélectionné</p>
                        </div>
                    </div>
                </motion.div>

                <div className="space-y-4 mt-4">
                    {/* Option 1: CV Complet */}
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.1 }}
                    >
                        <div onClick={() => handleSelectComplete()}>
                            <div
                                // onClick={handleSelectComplete}
                                className="group cursor-pointer border-2 border-gray-200 rounded-xl p-6 hover:border-blue-400 hover:bg-blue-50/50 transition-all duration-200 hover:shadow-lg"
                            >
                                <div className="flex items-start gap-4">
                                    <div className="w-14 h-14 bg-linear-to-br from-blue-500 to-cyan-500 rounded-xl flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform">
                                        <FileText className="w-7 h-7 text-white" />
                                    </div>
                                    <div className="flex-1">
                                        <h3 className="text-lg font-bold text-gray-800 mb-2 group-hover:text-blue-600 transition-colors">
                                            Créer un CV Complet
                                        </h3>
                                        <p className="text-sm text-gray-600 mb-3">
                                            Remplissez tous les champs pour créer un CV personnalisé et détaillé. Idéal pour une candidature complète.
                                        </p>
                                        <div className="flex flex-wrap gap-2">
                                            <span className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-xs font-medium">
                                                ✓ Personnalisation totale
                                            </span>
                                            <span className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-xs font-medium">
                                                ✓ Tous les champs disponibles
                                            </span>
                                        </div>
                                    </div>
                                    <div className="shrink-0">
                                        <div className="w-8 h-8 rounded-full border-2 border-gray-300 group-hover:border-blue-500 group-hover:bg-blue-500 flex items-center justify-center transition-all">
                                            <Check className="w-5 h-5 text-white opacity-0 group-hover:opacity-100 transition-opacity" />
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </motion.div>

                    {/* Option 2: CV Pré-configuré */}
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.2 }}
                        className="border-2 border-purple-200 rounded-xl p-6 bg-linear-to-br from-purple-50/50 to-pink-50/50"
                    >
                        <div className="flex items-start gap-4 mb-4">
                            <div className="w-14 h-14 bg-linear-to-br from-purple-500 to-pink-500 rounded-xl flex items-center justify-center shrink-0">
                                <Sparkles className="w-7 h-7 text-white" />
                            </div>
                            <div className="flex-1">
                                <h3 className="text-lg font-bold text-gray-800 mb-2">
                                    CV Pré-configuré (Rapide)
                                </h3>
                                <p className="text-sm text-gray-600 mb-3">
                                    Créez rapidement un CV en utilisant des champs pré-remplis. Parfait pour des candidatures multiples.
                                </p>
                                <div className="flex flex-wrap gap-2 mb-4">
                                    <span className="px-3 py-1 bg-purple-100 text-purple-700 rounded-full text-xs font-medium">
                                        ⚡ Création rapide
                                    </span>
                                    <span className="px-3 py-1 bg-purple-100 text-purple-700 rounded-full text-xs font-medium">
                                        🔒 Champs verrouillables
                                    </span>
                                    <span className="px-3 py-1 bg-purple-100 text-purple-700 rounded-full text-xs font-medium">
                                        📋 3 emplacements
                                    </span>
                                </div>
                            </div>
                        </div>

                        {/* Slot Selection */}
                        <div className="space-y-2">
                            <p className="text-sm font-semibold text-gray-700 mb-3">
                                Choisissez un emplacement pour ce CV :
                            </p>
                            <div className="grid grid-cols-1 gap-3">
                                {/* Emplacement 1 */}
                                <motion.div
                                    key={v4()}
                                    whileHover={{ scale: 1.02 }}
                                    whileTap={{ scale: 0.98 }}
                                    onClick={() => handleSelect_pré_config_CV1()}
                                    className={cn(
                                        "border-2 rounded-lg p-4 cursor-pointer transition-all duration-200",

                                        "border-purple-500 bg-purple-50 shadow-md",
                                        !CV1Info.isUse
                                            ? "border-gray-200 hover:border-purple-300 bg-white"
                                            : "border-orange-200 bg-orange-50/50 hover:border-orange-400"
                                    )}
                                >
                                    <div className="flex items-center justify-between">
                                        <div className="flex items-center gap-3">
                                            <div className={cn(
                                                "w-10 h-10 rounded-lg flex items-center justify-center",
                                                !CV1Info.isUse
                                                    ? "bg-gray-100"
                                                    : "bg-orange-100"
                                            )}>
                                                {!CV1Info.isUse ? (
                                                    <Plus className="w-5 h-5 text-gray-400" />
                                                ) : (
                                                    <Edit3 className="w-5 h-5 text-orange-600" />
                                                )}
                                            </div>
                                            <div>
                                                <p className="font-semibold text-gray-800">
                                                    Emplacement 1
                                                </p>
                                                <p className="text-xs text-gray-500">
                                                    {!CV1Info.isUse ? (
                                                        <span className="text-green-600 font-medium">Disponible</span>
                                                    ) : (
                                                        <span className="text-orange-600">
                                                            Occupé par: {CV1Info.templeteName}
                                                        </span>
                                                    )}
                                                </p>
                                            </div>
                                        </div>
                                        <div className={cn(
                                            "w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all",
                                            CV1Info.isUse ? "border-purple-500 bg-purple-500"
                                                : "border-gray-300"
                                        )}>
                                            {CV1Info.isUse && (
                                                <Check className="w-4 h-4 text-white" />
                                            )}
                                        </div>
                                    </div>
                                </motion.div>
                                {/* Emplacement 2 */}
                                <motion.div
                                    key={v4()}
                                    whileHover={{ scale: 1.02 }}
                                    whileTap={{ scale: 0.98 }}
                                    onClick={() => handleSelect_pré_config_CV2()}
                                    className={cn(
                                        "border-2 rounded-lg p-4 cursor-pointer transition-all duration-200",
                                        !CV2Info.isUse
                                            ? "border-purple-500 bg-purple-50 shadow-md"
                                            : "border-gray-200 hover:border-purple-300 bg-white"

                                    )}
                                >
                                    <div className="flex items-center justify-between">
                                        <div className="flex items-center gap-3">
                                            <div className={cn(
                                                "w-10 h-10 rounded-lg flex items-center justify-center",
                                                !CV2Info.isUse
                                                    ? "bg-gray-100"
                                                    : "bg-orange-100"
                                            )}>
                                                {!CV2Info.isUse ? (
                                                    <Plus className="w-5 h-5 text-gray-400" />
                                                ) : (
                                                    <Edit3 className="w-5 h-5 text-orange-600" />
                                                )}
                                            </div>
                                            <div>
                                                <p className="font-semibold text-gray-800">
                                                    Emplacement 2
                                                </p>
                                                <p className="text-xs text-gray-500">
                                                    {!CV2Info.isUse ? (
                                                        <span className="text-green-600 font-medium">Disponible</span>
                                                    ) : (
                                                        <span className="text-orange-600">
                                                            Occupé par: {CV2Info.templeteName}
                                                        </span>
                                                    )}
                                                </p>
                                            </div>
                                        </div>
                                        <div className={cn(
                                            "w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all",
                                            CV2Info.isUse
                                                ? "border-purple-500 bg-purple-500"
                                                : "border-gray-300"
                                        )}>
                                            {CV2Info.isUse && (
                                                <Check className="w-4 h-4 text-white" />
                                            )}
                                        </div>
                                    </div>
                                </motion.div>
                                {/* Emplacement 3 */}
                                <motion.div
                                    key={v4()}
                                    whileHover={{ scale: 1.02 }}
                                    whileTap={{ scale: 0.98 }}
                                    onClick={() => handleSelect_pré_config_CV3()}
                                    className={cn(
                                        "border-2 rounded-lg p-4 cursor-pointer transition-all duration-200",
                                        !CV3Info.isUse
                                            ? "border-purple-500 bg-purple-50 shadow-md"
                                            : "border-gray-200 hover:border-purple-300 bg-white"

                                    )}
                                >
                                    <div className="flex items-center justify-between">
                                        <div className="flex items-center gap-3">
                                            <div className={cn(
                                                "w-10 h-10 rounded-lg flex items-center justify-center",
                                                !CV3Info.isUse
                                                    ? "bg-gray-100"
                                                    : "bg-orange-100"
                                            )}>
                                                {!CV3Info.isUse ? (
                                                    <Plus className="w-5 h-5 text-gray-400" />
                                                ) : (
                                                    <Edit3 className="w-5 h-5 text-orange-600" />
                                                )}
                                            </div>
                                            <div>
                                                <p className="font-semibold text-gray-800">
                                                    Emplacement 3
                                                </p>
                                                <p className="text-xs text-gray-500">
                                                    {!CV3Info.isUse ? (
                                                        <span className="text-green-600 font-medium">Disponible</span>
                                                    ) : (
                                                        <span className="text-orange-600">
                                                            Occupé par: {CV3Info.templeteName}
                                                        </span>
                                                    )}
                                                </p>
                                            </div>
                                        </div>
                                        <div className={cn(
                                            "w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all",
                                            CV3Info.isUse
                                                ? "border-purple-500 bg-purple-500"
                                                : "border-gray-300"
                                        )}>
                                            {CV3Info.isUse && (
                                                <Check className="w-4 h-4 text-white" />
                                            )}
                                        </div>
                                    </div>
                                </motion.div>
                            </div>

                            {/* Confirmation Button */}
                            {/* <Button
                                onClick={() => handleConfirm()}
                                className="w-full mt-4 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 disabled:opacity-50 disabled:cursor-not-allowed py-6 text-base font-semibold"
                            >
                                {selectedSlot !== null ? (
                                    <>
                                        <Sparkles className="w-5 h-5 mr-2" />
                                        Confirmer l'emplacement {selectedSlot + 1}
                                    </>
                                ) : (
                                    "Sélectionnez un emplacement"
                                )}
                            </Button> */}
                        </div>
                    </motion.div>
                </div>
            </DialogContent>
        </Dialog>
    )
}
