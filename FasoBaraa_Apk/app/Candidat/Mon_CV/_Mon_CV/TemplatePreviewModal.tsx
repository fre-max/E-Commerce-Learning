import { Button } from '@/components/ui/button'
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { motion } from 'framer-motion'
import { ArrowRight, Check, FileText, Sparkles } from 'lucide-react'
import Image from 'next/image'
import { useCVHomeStore } from './_Core/useCVHomeStore'


export default function TemplatePreviewModal() {
    // Récupération du template depuis le store

    const { previewTemplate: template, showPreviewModal: open, setShowPreviewModal: setOpen, setSelectedTemplateTypeModal: onUseTemplate, setSelectedTemplate } = useCVHomeStore()

    if (!template) return null

    return (
        <Dialog open={open} onOpenChange={setOpen}>
            <DialogContent className=" w-4/5 max-h-[90vh] h-[90vh] p-0 gap-0 overflow-y-scroll bg-gray-50/50 backdrop-blur-xl border-white/20">
                <div className="flex flex-col md:flex-row w-full h-full">
                    {/* Colonne Gauche: Aperçu Image */}
                    <div className="w-full md:w-3/5 bg-gray-100/50 p-6 md:p-8 flex items-center justify-center relative overflow-hidden group">
                        <div className="absolute inset-0 bg-grid-slate-200/50 [mask-image:linear-gradient(0deg,white,rgba(255,255,255,0.6))] -z-10" />

                        <motion.div
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.4 }}
                            className="relative w-full max-w-4xl shadow-2xl rounded-xl overflow-hidden border-4 border-white transform transition-transform duration-500 hover:scale-[1.01]"
                        >
                            {/* Simulation d'image si pas d'image réelle, ou Image réelle */}
                            {/* Note: Pour l'instant on utilise un placeholder stylisé car les images réelles peuvent manquer */}
                            <div className={`aspect-[1/1.414] w-full bg-gradient-to-br ${template.gradient || 'from-gray-200 to-gray-300'} relative`}>
                                {template.src && !template.src.startsWith('http') ? (
                                    <Image
                                        src={template.src}
                                        alt={template.name}
                                        fill
                                        className="object-cover object-top"
                                    />
                                ) : (
                                    <div className="absolute inset-0 flex flex-col items-center justify-center text-white/20 p-8 text-center">
                                        <FileText className="w-24 h-24 mb-4 opacity-50" />
                                        <p className="font-bold text-2xl uppercase tracking-widest">{template.name}</p>
                                    </div>
                                )}
                            </div>
                        </motion.div>
                    </div>

                    {/* Colonne Droite: Infos & Actions */}
                    <div className="w-full md:w-2/5  h-full bg-white p-6 md:p-8  flex flex-col relative">
                        <DialogHeader className="mb-6 text-left h-full">
                            <motion.div
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 text-blue-600 text-xs font-bold uppercase tracking-wider mb-3 w-fit"
                            >
                                <Sparkles className="w-3 h-3" />
                                {template.category || "Professionnel"}
                            </motion.div>
                            <DialogTitle className="text-3xl font-bold text-gray-900 mb-2">
                                {template.name}
                            </DialogTitle>
                            <p className="text-gray-600 leading-relaxed">
                                {template.description}
                            </p>
                        </DialogHeader>

                        {/* Caractéristiques */}
                        <div className="space-y-6 mb-8 flex-grow">
                            <div>
                                <h4 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
                                    <FileText className="w-4 h-4 text-blue-500" />
                                    Sections incluses
                                </h4>
                                <div className="flex flex-wrap gap-2">
                                    {template.fields?.slice(0, 6).map((field, i) => (
                                        <span key={i} className="px-2 py-1 bg-gray-100 text-gray-600 rounded-md text-xs font-medium border border-gray-200">
                                            {field.label}
                                        </span>
                                    ))}
                                    {template.fields && template.fields.length > 6 && (
                                        <span className="px-2 py-1 bg-gray-50 text-gray-400 rounded-md text-xs font-medium border border-gray-200">
                                            +{template.fields.length - 6} autres
                                        </span>
                                    )}
                                </div>
                            </div>

                            {/* Avantages (Mockup pour l'instant, pourrait être dynamique) */}
                            <div className="space-y-3">
                                <h4 className="font-semibold text-gray-900 mb-2">Pourquoi choisir ce template ?</h4>
                                <ul className="space-y-2">
                                    <li className="flex items-start gap-2 text-sm text-gray-600">
                                        <Check className="w-4 h-4 text-green-500 mt-0.5 shrink-0" />
                                        <span>Design optimisé pour la lisibilité</span>
                                    </li>
                                    <li className="flex items-start gap-2 text-sm text-gray-600">
                                        <Check className="w-4 h-4 text-green-500 mt-0.5 shrink-0" />
                                        <span>Structure compatible ATS (Applicant Tracking Systems)</span>
                                    </li>
                                    <li className="flex items-start gap-2 text-sm text-gray-600">
                                        <Check className="w-4 h-4 text-green-500 mt-0.5 shrink-0" />
                                        <span>Mise en page professionnelle et moderne</span>
                                    </li>
                                </ul>
                            </div>
                        </div>

                        {/* Actions Footer - Sticky Bottom mobile */}
                        <div className="mt-auto pt-6 border-t border-gray-100 flex flex-col gap-3 sticky bottom-0 bg-white/95 backdrop-blur z-10 pb-2 md:pb-0">
                            <Button
                                onClick={() => {
                                    setSelectedTemplate(template)
                                    onUseTemplate(true)
                                    setOpen(false)
                                }}
                                className="w-full bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 text-white py-6 text-lg shadow-lg hover:shadow-xl transition-all group"
                            >
                                Utiliser ce template
                                <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
                            </Button>
                            <Button
                                variant="outline"
                                onClick={() => setOpen(false)}
                                className="w-full border-gray-200 hover:bg-gray-50"
                            >
                                Fermer l'aperçu
                            </Button>
                        </div>
                    </div>
                </div>
            </DialogContent>
        </Dialog>
    )
}
