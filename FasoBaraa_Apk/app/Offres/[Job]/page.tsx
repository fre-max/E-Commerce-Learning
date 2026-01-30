"use client";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { jobType, useBaaraStore } from "@/lib/zustand/Job_Store/Baara_Store";
import { useProfileStore } from "@/lib/zustand/StoreContext";
import {
    AlertCircle,
    Briefcase,
    Building2,
    CheckCircle,
    DollarSign,
    ExternalLink,
    GraduationCap,
    Heart,
    Loader2,
    Mail,
    MapPin,
    Mic,
    ScanSearch,
    Share2,
    TrendingUp,
    Users
} from "lucide-react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { useMemo, useState } from "react";

export default function JobPage() {
    const { Baara } = useBaaraStore();

    // Memoize the selector to avoid infinite loops
    // const selector = useMemo(() => (state: any) => ({
    //     UserPersonal_Info: state.UserPersonal_Info,
    //     UserSkills: state.UserSkills,
    //     UserExperience: state.UserExperience,
    //     UserEtude: state.UserEtude,
    //     SavedJobs: state.SavedJobs,
    //     toggleSavedJob: state.toggleSavedJob
    // }), []);

    const { UserPersonal_Info, UserSkills, UserExperience, UserEtude, SavedJobs, toggleSavedJob } = useProfileStore();
    const params = useParams();
    const jobId = Number(params.Job);

    const job = Baara.find((j: jobType) => j.id === jobId);

    const isSaved = job && job.id ? SavedJobs.includes(job.id) : false;

    const [interviewContent, setInterviewContent] = useState("");
    const [isGeneratingInterview, setIsGeneratingInterview] = useState(false);
    const [isInterviewModalOpen, setIsInterviewModalOpen] = useState(false);

    const [matchingContent, setMatchingContent] = useState("");
    const [isMatching, setIsMatching] = useState(false);
    const [isMatchingModalOpen, setIsMatchingModalOpen] = useState(false);

    const handleToggleSave = () => {
        if (job && job.id) {
            toggleSavedJob(job.id);
        }
    };

    const handleShare = async () => {
        if (!job) return;
        try {
            if (navigator.share) {
                await navigator.share({
                    title: job.title,
                    text: `Découvrez cette offre d'emploi chez ${job.company} : ${job.title}`,
                    url: window.location.href,
                });
            } else {
                await navigator.clipboard.writeText(window.location.href);
                alert("Lien copié dans le presse-papier !");
            }
        } catch (err) {
            console.error("Error sharing:", err);
        }
    };

    // Matching Selection State
    const [matchingStep, setMatchingStep] = useState<'selection' | 'result'>('selection');
    const [salaryExpectations, setSalaryExpectations] = useState("");
    const [selectedSections, setSelectedSections] = useState({
        bio: true,
        skills: true,
        experience: true,
        education: true
    });

    const handleInterviewPrep = async () => {
        if (!job) return;
        setIsGeneratingInterview(true);
        setInterviewContent("");
        try {
            const response = await fetch("/api/ai/generate-text", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    title: job.title,
                    company: job.company,
                    description: job.description,
                    request_type: "Interview_Preparation"
                })
            });

            if (!response.ok) throw new Error("Erreur");

            const reader = response.body?.getReader();
            const decoder = new TextDecoder();

            if (reader) {
                while (true) {
                    const { done, value } = await reader.read();
                    if (done) break;
                    const chunk = decoder.decode(value, { stream: true });
                    setInterviewContent((prev: string) => prev + chunk);
                }
            }
        } catch (e) {
            console.error(e);
        } finally {
            setIsGeneratingInterview(false);
        }
    };

    const handleJobMatching = async () => {
        if (!job) return;
        setIsMatching(true);
        setMatchingContent("");
        setMatchingStep('result');

        // Construct candidate profile string based on selection
        const skillsText = selectedSections.skills ? UserSkills.map(s => s.text?.value).join(", ") : "Non inclus";
        const experienceText = selectedSections.experience ? UserExperience.map(e => `${e.poste?.value} chez ${e.entreprise?.value} (${e.description?.value})`).join("; ") : "Non inclus";
        const educationText = selectedSections.education ? UserEtude.map(e => `${e.diplome?.value} à ${e.ecole?.value}`).join("; ") : "Non inclus";
        const bioText = selectedSections.bio ? (UserPersonal_Info.description?.value || "") : "Non inclus";

        const candidateProfile = `
            Bio: ${bioText}
            Compétences: ${skillsText}
            Expériences: ${experienceText}
            Formations: ${educationText}
            Prétentions Salariales: ${salaryExpectations || "Non spécifié"}
        `;

        try {
            const response = await fetch("/api/ai/generate-text", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    title: job.title,
                    description: job.description,
                    candidateProfile,
                    request_type: "Job_Matching"
                })
            });

            if (!response.ok) throw new Error("Erreur");

            const reader = response.body?.getReader();
            const decoder = new TextDecoder();

            if (reader) {
                while (true) {
                    const { done, value } = await reader.read();
                    if (done) break;
                    const chunk = decoder.decode(value, { stream: true });
                    setMatchingContent((prev: string) => prev + chunk);
                }
            }
        } catch (e) {
            console.error(e);
        } finally {
            setIsMatching(false);
        }
    };

    if (!job) {
        return (
            <div className="flex items-center justify-center min-h-screen">
                <div className="text-center">
                    <h1 className="text-2xl font-bold text-slate-900 mb-2">
                        Offre introuvable
                    </h1>
                    <p className="text-slate-600 mb-4">
                        L'offre que vous recherchez n'existe pas ou a été supprimée.
                    </p>
                    <Link href="/Offres">
                        <Button>Retour aux offres</Button>
                    </Link>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-slate-50 py-8 px-4">
            <div className="max-w-5xl mx-auto">
                <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
                    {/* Header */}
                    <div className="bg-white border-b border-slate-200 p-8">
                        <div className="flex flex-col md:flex-row items-start gap-6">
                            <div className="text-6xl bg-gradient-to-br from-blue-50 to-blue-100 w-24 h-24 rounded-2xl flex items-center justify-center flex-shrink-0">
                                {job.logo}
                            </div>
                            <div className="flex-1 w-full">
                                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-4">
                                    <div>
                                        <div className="flex items-center gap-3 mb-2">
                                            <h1 className="text-3xl font-bold text-slate-900">
                                                {job.title}
                                            </h1>
                                            {job.verified && (
                                                <CheckCircle className="w-7 h-7 text-green-500" />
                                            )}
                                        </div>
                                        <div className="text-xl text-slate-600 font-medium">
                                            {job.company}
                                        </div>
                                    </div>
                                    <div className="flex gap-3">
                                        <button
                                            onClick={handleToggleSave}
                                            className={`p-3 rounded-xl transition-all duration-300 ${isSaved
                                                ? "bg-red-50 text-red-500 hover:bg-red-100"
                                                : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                                                }`}
                                            title={isSaved ? "Retirer des favoris" : "Ajouter aux favoris"}
                                        >
                                            <Heart className={`w-6 h-6 ${isSaved ? "fill-current" : ""}`} />
                                        </button>
                                        <button
                                            onClick={handleShare}
                                            className="p-3 bg-slate-100 text-slate-700 rounded-xl hover:bg-slate-200 transition-colors"
                                            title="Partager l'offre"
                                        >
                                            <Share2 className="w-6 h-6" />
                                        </button>
                                    </div>
                                </div>

                                <div className="flex flex-wrap items-center gap-3">
                                    <span className="flex items-center gap-1.5 px-4 py-2 bg-slate-100 text-slate-700 rounded-full font-medium">
                                        <MapPin className="w-4 h-4" />
                                        {job.location}
                                    </span>
                                    <span className="px-4 py-2 bg-blue-50 text-blue-700 rounded-full font-medium">
                                        {job.type}
                                    </span>
                                    {job.urgent && (
                                        <span className="px-4 py-2 bg-red-100 text-red-700 rounded-full font-bold">
                                            URGENT
                                        </span>
                                    )}
                                    {job.visaSponsorship && (
                                        <span className="px-4 py-2 bg-purple-100 text-purple-700 rounded-full font-medium">
                                            🛂 Visa sponsorisé
                                        </span>
                                    )}
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 p-8">
                        {/* Main Content */}
                        <div className="lg:col-span-2 space-y-8">
                            {/* Compatibility Score */}
                            {job.compatibility && (
                                <div className="p-6 bg-gradient-to-r from-green-50 to-emerald-50 border border-green-200 rounded-2xl">
                                    <div className="flex items-center justify-between">
                                        <div className="flex items-center gap-4">
                                            <div className="bg-green-500 p-3 rounded-xl">
                                                <TrendingUp className="w-8 h-8 text-white" />
                                            </div>
                                            <div>
                                                <p className="font-bold text-green-900 text-xl">
                                                    Excellent match !
                                                </p>
                                                <p className="text-green-700">
                                                    Votre profil correspond à {job.compatibility}% aux
                                                    critères
                                                </p>
                                            </div>
                                        </div>
                                        <div className="text-5xl font-bold text-green-600">
                                            {job.compatibility}%
                                        </div>
                                    </div>
                                </div>
                            )}

                            {/* Key Stats */}
                            <div className="grid grid-cols-2 gap-4">
                                <div className="bg-slate-50 p-5 rounded-xl border border-slate-100">
                                    <div className="flex items-center gap-2 text-slate-600 mb-2">
                                        <DollarSign className="w-5 h-5" />
                                        <span className="font-semibold uppercase tracking-wide text-sm">
                                            Salaire
                                        </span>
                                    </div>
                                    <p className="font-bold text-slate-900 text-lg">
                                        {job.salary}
                                    </p>
                                </div>
                                <div className="bg-slate-50 p-5 rounded-xl border border-slate-100">
                                    <div className="flex items-center gap-2 text-slate-600 mb-2">
                                        <Briefcase className="w-5 h-5" />
                                        <span className="font-semibold uppercase tracking-wide text-sm">
                                            Expérience
                                        </span>
                                    </div>
                                    <p className="font-bold text-slate-900 text-lg">
                                        {job.experience}
                                    </p>
                                </div>
                                <div className="bg-slate-50 p-5 rounded-xl border border-slate-100">
                                    <div className="flex items-center gap-2 text-slate-600 mb-2">
                                        <GraduationCap className="w-5 h-5" />
                                        <span className="font-semibold uppercase tracking-wide text-sm">
                                            Formation
                                        </span>
                                    </div>
                                    <p className="font-bold text-slate-900 text-lg">
                                        {job.education}
                                    </p>
                                </div>
                                <div className="bg-slate-50 p-5 rounded-xl border border-slate-100">
                                    <div className="flex items-center gap-2 text-slate-600 mb-2">
                                        <Users className="w-5 h-5" />
                                        <span className="font-semibold uppercase tracking-wide text-sm">
                                            Postes
                                        </span>
                                    </div>
                                    <p className="font-bold text-slate-900 text-lg">
                                        {job.positions} poste
                                        {job.positions && job.positions > 1 ? "s" : ""}
                                    </p>
                                </div>
                            </div>

                            {/* Description */}
                            <div className="prose prose-slate max-w-none">
                                <h3 className="text-2xl font-bold text-slate-900 mb-4">
                                    Description du poste
                                </h3>
                                <p className="text-slate-700 leading-relaxed text-lg mb-6">
                                    {job.description}
                                </p>

                                <h4 className="text-xl font-bold text-slate-900 mt-8 mb-4">
                                    Missions principales :
                                </h4>
                                <ul className="space-y-3 text-slate-700 text-lg list-disc pl-5">
                                    <li>Développer et maintenir des applications web modernes</li>
                                    <li>
                                        Collaborer avec l'équipe pour définir les spécifications
                                        techniques
                                    </li>
                                    <li>Assurer la qualité du code et les bonnes pratiques</li>
                                    <li>Participer aux revues de code et au mentorat</li>
                                </ul>

                                <h4 className="text-xl font-bold text-slate-900 mt-8 mb-4">
                                    Profil recherché :
                                </h4>
                                <ul className="space-y-3 text-slate-700 text-lg list-disc pl-5">
                                    <li>Diplôme {job.education} en informatique ou équivalent</li>
                                    <li>
                                        Expérience de {job.experience} dans un poste similaire
                                    </li>
                                    <li>Excellente maîtrise des technologies mentionnées</li>
                                    <li>Capacité à travailler en équipe et autonomie</li>
                                </ul>
                            </div>

                            {/* Skills */}
                            <div>
                                <h3 className="text-2xl font-bold text-slate-900 mb-4">
                                    Compétences requises
                                </h3>
                                <div className="flex flex-wrap gap-3">
                                    {job.skills &&
                                        job.skills.map((skill, idx) => (
                                            <span
                                                key={idx}
                                                className="px-5 py-2.5 bg-blue-50 text-blue-700 rounded-xl font-medium text-lg"
                                            >
                                                {skill}
                                            </span>
                                        ))}
                                </div>
                            </div>
                        </div>

                        {/* Sidebar */}
                        <div className="space-y-6">
                            {/* Apply Box */}
                            <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm sticky top-6">
                                <h3 className="text-xl font-bold text-slate-900 mb-4">
                                    Postuler à cette offre
                                </h3>
                                <div className="space-y-3 mb-6">
                                    <Button className="w-full bg-red-500 hover:bg-red-600 text-white py-6 text-lg flex gap-2">
                                        <Link
                                            href={`/Offres/${job.id}/Email/${job.id}`}
                                            className="flex items-center gap-2 w-full justify-center"
                                        >
                                            <Mail className="w-5 h-5" /> Postuler par Email
                                        </Link>
                                    </Button>
                                    <Button className="w-full bg-green-500 hover:bg-green-600 text-white py-6 text-lg flex gap-2">
                                        <Link
                                            href={`/Offres/${job.id}/Whatsapp/${job.id}`}
                                            className="flex items-center gap-2 w-full justify-center"
                                        >
                                            {/* Whatsapp Icon would go here, using MessageCircle for now */}
                                            <ExternalLink className="w-5 h-5" /> Postuler par
                                            WhatsApp
                                        </Link>
                                    </Button>
                                </div>

                                {/* AI Interview Coach */}
                                <div className="mb-6">
                                    <Dialog open={isInterviewModalOpen} onOpenChange={setIsInterviewModalOpen}>
                                        <DialogTrigger asChild>
                                            <Button
                                                onClick={handleInterviewPrep}
                                                className="w-full bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-700 hover:to-indigo-700 text-white py-6 text-lg flex gap-2 shadow-lg shadow-indigo-200"
                                            >
                                                <Mic className="w-5 h-5" />
                                                Me préparer à l'entretien
                                            </Button>
                                        </DialogTrigger>
                                        <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
                                            <DialogHeader>
                                                <DialogTitle className="flex items-center gap-2 text-2xl">
                                                    <Mic className="w-6 h-6 text-indigo-600" />
                                                    Coach d'Entretien IA
                                                </DialogTitle>
                                                <DialogDescription>
                                                    Questions probables et conseils personnalisés pour ce poste chez {job.company}.
                                                </DialogDescription>
                                            </DialogHeader>

                                            <div className="mt-4 space-y-4">
                                                {isGeneratingInterview && !interviewContent && (
                                                    <div className="flex flex-col items-center justify-center py-12 text-indigo-600">
                                                        <Loader2 className="w-8 h-8 animate-spin mb-2" />
                                                        <p>Analyse du poste en cours...</p>
                                                    </div>
                                                )}

                                                {interviewContent && (
                                                    <div className="prose prose-slate max-w-none bg-slate-50 p-6 rounded-xl border border-slate-100 whitespace-pre-wrap font-medium text-slate-700 leading-relaxed">
                                                        {interviewContent}
                                                    </div>
                                                )}
                                            </div>
                                        </DialogContent>
                                    </Dialog>
                                </div>

                                {/* AI Job Matching */}
                                <div className="mb-6">
                                    <Dialog open={isMatchingModalOpen} onOpenChange={(open) => {
                                        setIsMatchingModalOpen(open);
                                        if (open) setMatchingStep('selection');
                                    }}>
                                        <DialogTrigger asChild>
                                            <Button
                                                onClick={() => setMatchingStep('selection')}
                                                className="w-full bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white py-6 text-lg flex gap-2 shadow-lg shadow-teal-200"
                                            >
                                                <ScanSearch className="w-5 h-5" />
                                                Analyser la compatibilité
                                            </Button>
                                        </DialogTrigger>
                                        <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
                                            <DialogHeader>
                                                <DialogTitle className="flex items-center gap-2 text-2xl">
                                                    <ScanSearch className="w-6 h-6 text-teal-600" />
                                                    Analyse de Compatibilité
                                                </DialogTitle>
                                                <DialogDescription>
                                                    {matchingStep === 'selection'
                                                        ? "Sélectionnez les données à inclure dans l'analyse."
                                                        : `Voici comment votre profil correspond à cette offre chez ${job.company}.`
                                                    }
                                                </DialogDescription>
                                            </DialogHeader>

                                            {matchingStep === 'selection' && (
                                                <div className="space-y-6 pt-4">
                                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                                        <div className="flex items-center space-x-2 border p-4 rounded-xl hover:bg-slate-50 transition-colors">
                                                            <Checkbox
                                                                id="bio"
                                                                checked={selectedSections.bio}
                                                                onCheckedChange={(c) => setSelectedSections(prev => ({ ...prev, bio: !!c }))}
                                                            />
                                                            <div className="grid gap-1.5 leading-none">
                                                                <Label htmlFor="bio" className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">
                                                                    Ma Bio
                                                                </Label>
                                                                <p className="text-sm text-slate-500">Inclure votre présentation.</p>
                                                            </div>
                                                        </div>

                                                        <div className="flex items-center space-x-2 border p-4 rounded-xl hover:bg-slate-50 transition-colors">
                                                            <Checkbox
                                                                id="skills"
                                                                checked={selectedSections.skills}
                                                                onCheckedChange={(c) => setSelectedSections(prev => ({ ...prev, skills: !!c }))}
                                                            />
                                                            <div className="grid gap-1.5 leading-none">
                                                                <Label htmlFor="skills" className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">
                                                                    Compétences
                                                                </Label>
                                                                <p className="text-sm text-slate-500">Vos hard & soft skills.</p>
                                                            </div>
                                                        </div>

                                                        <div className="flex items-center space-x-2 border p-4 rounded-xl hover:bg-slate-50 transition-colors">
                                                            <Checkbox
                                                                id="experience"
                                                                checked={selectedSections.experience}
                                                                onCheckedChange={(c) => setSelectedSections(prev => ({ ...prev, experience: !!c }))}
                                                            />
                                                            <div className="grid gap-1.5 leading-none">
                                                                <Label htmlFor="experience" className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">
                                                                    Expériences
                                                                </Label>
                                                                <p className="text-sm text-slate-500">Votre historique pro.</p>
                                                            </div>
                                                        </div>

                                                        <div className="flex items-center space-x-2 border p-4 rounded-xl hover:bg-slate-50 transition-colors">
                                                            <Checkbox
                                                                id="education"
                                                                checked={selectedSections.education}
                                                                onCheckedChange={(c) => setSelectedSections(prev => ({ ...prev, education: !!c }))}
                                                            />
                                                            <div className="grid gap-1.5 leading-none">
                                                                <Label htmlFor="education" className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">
                                                                    Formations
                                                                </Label>
                                                                <p className="text-sm text-slate-500">Vos diplômes & études.</p>
                                                            </div>
                                                        </div>
                                                    </div>

                                                    <div className="space-y-2">
                                                        <Label htmlFor="salary">Prétentions Salariales (Optionnel)</Label>
                                                        <Input
                                                            id="salary"
                                                            placeholder="Ex: 500.000 - 700.000 FCFA"
                                                            value={salaryExpectations}
                                                            onChange={(e) => setSalaryExpectations(e.target.value)}
                                                            className="h-12 text-lg"
                                                        />
                                                    </div>

                                                    <Button
                                                        onClick={handleJobMatching}
                                                        className="w-full h-12 text-lg bg-teal-600 hover:bg-teal-700 text-white"
                                                    >
                                                        <ScanSearch className="w-5 h-5 mr-2" />
                                                        Lancer l'analyse
                                                    </Button>
                                                </div>
                                            )}

                                            {matchingStep === 'result' && (
                                                <div className="mt-4 space-y-4">
                                                    {isMatching && !matchingContent && (
                                                        <div className="flex flex-col items-center justify-center py-12 text-teal-600">
                                                            <Loader2 className="w-8 h-8 animate-spin mb-2" />
                                                            <p>Calcul de compatibilité en cours...</p>
                                                        </div>
                                                    )}

                                                    {matchingContent && (
                                                        <div className="prose prose-slate max-w-none bg-slate-50 p-6 rounded-xl border border-slate-100 whitespace-pre-wrap font-medium text-slate-700 leading-relaxed">
                                                            {matchingContent}
                                                        </div>
                                                    )}

                                                    {(!isMatching && matchingContent) && (
                                                        <Button
                                                            variant="outline"
                                                            onClick={() => setMatchingStep('selection')}
                                                            className="w-full mt-4"
                                                        >
                                                            Refaire l'analyse
                                                        </Button>
                                                    )}
                                                </div>
                                            )}
                                        </DialogContent>
                                    </Dialog>
                                </div>

                                <div className="bg-blue-50 rounded-xl p-4 border border-blue-100">
                                    <div className="flex items-center gap-2 text-sm text-slate-600 mb-2">
                                        <AlertCircle className="w-4 h-4 text-blue-600" />
                                        <span className="font-semibold">Date limite</span>
                                    </div>
                                    <p className="text-lg font-bold text-slate-900">
                                        {job.deadline}
                                    </p>
                                </div>
                            </div>

                            {/* Company Info */}
                            <div className="bg-slate-50 rounded-2xl p-6 border border-slate-200">
                                <h3 className="text-lg font-bold text-slate-900 mb-4 flex items-center gap-2">
                                    <Building2 className="w-5 h-5" />À propos de {job.company}
                                </h3>
                                {/* <p className="text-slate-700 mb-4 text-sm leading-relaxed">
                                    Une entreprise innovante et dynamique, leader dans son
                                    secteur. Nous offrons un environnement de travail stimulant
                                    et des opportunités de développement professionnel.
                                </p> */}
                                <Button
                                    variant="outline"
                                    className="w-full bg-white hover:bg-slate-50"
                                >
                                    <ExternalLink className="w-4 h-4 mr-2" />
                                    Visiter le site web
                                </Button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
