/* eslint-disable @next/next/no-img-element */
import { useCV_PreConfig_General_Info, useCVPreConfig_1, useCVPreConfig_2, useCVPreConfig_3 } from "@/lib/zustand/CV/CVPréConfigStore";
import { useCVBuildStore } from "@/lib/zustand/StoreContext";
import {
    Globe,
    GraduationCap,
    Heart,
    Mail,
    MapPin,
    Phone
} from "lucide-react";
import { useMemo } from "react";
import { v4 } from "uuid";

// Unification
type DisplayData = {
    Personal_Info: any;
    Etude: any[];
    Experience: any[];
    Formation: any[];
    Projets: any[];
    Skills: any[];
    Langues: any[];
    CentresInteret: any[];
};

export default function PremiumDark() {
    const { GeneralInfo } = useCV_PreConfig_General_Info();

    // Stores
    const CVBuild = useCVBuildStore();
    const CVPreConfig1 = useCVPreConfig_1();
    const CVPreConfig2 = useCVPreConfig_2();
    const CVPreConfig3 = useCVPreConfig_3();

    const BuildType = GeneralInfo.CurrentUseEmplacement === "null" ? "Complete" : "Pré-Configuré";
    const currentEmplacement = GeneralInfo.CurrentUseEmplacement;

    // Unification Source
    const data: DisplayData = useMemo(() => {
        if (BuildType === "Pré-Configuré") {
            let store;
            if (currentEmplacement === "1") store = CVPreConfig1;
            else if (currentEmplacement === "2") store = CVPreConfig2;
            else if (currentEmplacement === "3") store = CVPreConfig3;
            else store = CVPreConfig1;

            return {
                Personal_Info: store.Personal_Info.data,
                Etude: store.Etude.data,
                Experience: store.Experience.data,
                Formation: store.Formation.data,
                Projets: store.Projets.data,
                Skills: store.Skills.data,
                Langues: store.Langues.data,
                CentresInteret: store.CentresInteret.data,
            };
        } else {
            return {
                Personal_Info: CVBuild.Personal_Info,
                Etude: CVBuild.Etude,
                Experience: CVBuild.Experience,
                Formation: CVBuild.Formation,
                Projets: CVBuild.Projets,
                Skills: CVBuild.Skills,
                Langues: CVBuild.Langues,
                CentresInteret: CVBuild.CentresInteret,
            };
        }
    }, [BuildType, currentEmplacement, CVPreConfig1, CVPreConfig2, CVPreConfig3, CVBuild]);

    const { Personal_Info, Etude, Experience, Formation, Projets, Skills, Langues, CentresInteret } = data;

    // Helpers
    const getValue = (field: any): string => {
        if (!field) return "";
        if (typeof field === "string") return field;
        if (field.value !== undefined && field.value !== null) return String(field.value);
        return "";
    };

    const getArray = (arr: any[] | undefined) => arr || [];

    const getStyle = (field: any): React.CSSProperties => {
        if (!field || !field.style) return {};
        const style = field.style;
        return {
            color: style.color || undefined,
            fontSize: style.fontSize || undefined,
            fontWeight: style.fontWeight || undefined,
            fontStyle: style.fontStyle || undefined,
            textDecoration: style.textDecoration || undefined,
            fontFamily: style.fontFamily || undefined,
        };
    };


    return (
        <div className="w-[210mm] min-h-[297mm] mx-auto space-y-8 bg-linear-to-br from-slate-900 via-purple-900 to-slate-900 p-8 shadow-2xl">
            {/* Hero Card */}
            <div className="bg-linear-to-br from-slate-800/90 to-slate-900/90 backdrop-blur-xl rounded-3xl shadow-2xl overflow-hidden border border-slate-700/50">
                <div className="relative p-10">
                    {/* Animated Background Effect Shorthand */}
                    <div className="absolute inset-0 bg-linear-to-r from-cyan-500/5 via-purple-500/5 to-pink-500/5"></div>

                    <div className="relative flex flex-row items-start gap-10">
                        {/* Avatar */}
                        <div className="relative group shrink-0">
                            <div className="absolute -inset-1 bg-linear-to-r from-cyan-500 via-purple-500 to-pink-500 rounded-full blur opacity-75 group-hover:opacity-100 transition duration-1000"></div>
                            <div className="relative w-40 h-40 bg-slate-800 rounded-full flex items-center justify-center text-6xl font-bold text-white shadow-2xl overflow-hidden border-4 border-slate-900">
                                {getValue(Personal_Info?.photoProfil) ? (
                                    <img
                                        src={getValue(Personal_Info?.photoProfil)}
                                        alt="Profile"
                                        className="w-full h-full object-cover"
                                    />
                                ) : (
                                    <span className="uppercase">
                                        {getValue(Personal_Info?.nom)?.[0] || "?"}{getValue(Personal_Info?.prenom)?.[0] || ""}
                                    </span>
                                )}
                            </div>
                        </div>

                        {/* Info */}
                        <div className="flex-1 text-left">
                            <h1 className="text-5xl font-black text-transparent bg-clip-text bg-linear-to-r from-cyan-400 via-purple-400 to-pink-400 mb-4 leading-tight">
                                <span style={getStyle(Personal_Info?.nom)}>{getValue(Personal_Info?.nom)}</span> <span style={getStyle(Personal_Info?.prenom)}>{getValue(Personal_Info?.prenom)}</span>
                            </h1>
                            <p className="text-2xl text-cyan-300 font-bold mb-8 uppercase tracking-widest opacity-90" style={getStyle(Personal_Info?.profession)}>
                                {getValue(Personal_Info?.profession)}
                            </p>

                            {/* Contact Info Chips */}
                            <div className="flex flex-wrap gap-3 justify-start">
                                {getValue(Personal_Info?.email) && (
                                    <div className="flex items-center gap-2 bg-slate-800/80 px-4 py-2 rounded-xl border border-slate-700/50 shadow-sm backdrop-blur-md">
                                        <Mail size={16} className="text-cyan-400" />
                                        <span className="text-slate-300 text-xs font-medium" style={getStyle(Personal_Info?.email)}>{getValue(Personal_Info.email)}</span>
                                    </div>
                                )}
                                {getValue(Personal_Info?.telephone) && (
                                    <div className="flex items-center gap-2 bg-slate-800/80 px-4 py-2 rounded-xl border border-slate-700/50 shadow-sm backdrop-blur-md">
                                        <Phone size={16} className="text-purple-400" />
                                        <span className="text-slate-300 text-xs font-medium" style={getStyle(Personal_Info?.telephone)}>{getValue(Personal_Info.telephone)}</span>
                                    </div>
                                )}
                                {getValue(Personal_Info?.adresse) && (
                                    <div className="flex items-center gap-2 bg-slate-800/80 px-4 py-2 rounded-xl border border-slate-700/50 shadow-sm backdrop-blur-md">
                                        <MapPin size={16} className="text-pink-400" />
                                        <span className="text-slate-300 text-xs font-medium" style={getStyle(Personal_Info?.adresse)}>{getValue(Personal_Info.adresse)}</span>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Dynamic Grid Layout */}
            <div className="grid grid-cols-3 gap-8">
                {/* Left Column */}
                <div className="space-y-8">
                    {/* About Section */}
                    {getValue(Personal_Info?.description) && (
                        <section className="bg-slate-800/40 backdrop-blur-md rounded-2xl p-8 border border-slate-700/30">
                            <h2 className="text-xl font-black text-white mb-6 uppercase tracking-tighter flex items-center gap-2">
                                <div className="w-2 h-6 bg-cyan-500 rounded-full"></div>
                                À Propos
                            </h2>
                            <p className="text-slate-400 text-sm leading-relaxed text-justify italic" style={getStyle(Personal_Info?.description)}>
                                {getValue(Personal_Info.description)}
                            </p>
                        </section>
                    )}

                    {/* Skills Section */}
                    <section className="bg-slate-800/40 backdrop-blur-md rounded-2xl p-8 border border-slate-700/30">
                        <h2 className="text-xl font-black text-white mb-6 uppercase tracking-tighter flex items-center gap-2">
                            <div className="w-2 h-6 bg-purple-500 rounded-full"></div>
                            Compétences
                        </h2>
                        <div className="space-y-5">
                            {getArray(Skills).map((skill: any) => (
                                <div key={v4()}>
                                    <div className="flex justify-between mb-2">
                                        <span className="text-slate-300 text-xs font-bold uppercase tracking-tight">{skill.text?.value || skill.text}</span>
                                        <span className="text-[10px] font-black text-cyan-400">{getValue(skill.niveau) || "85"}%</span>
                                    </div>
                                    <div className="h-2 bg-slate-900/50 rounded-full overflow-hidden border border-slate-700/30">
                                        <div
                                            className="h-full bg-linear-to-r from-cyan-500 to-purple-500 rounded-full transition-all duration-1000 shadow-[0_0_10px_rgba(6,182,212,0.5)]"
                                            style={{ width: `${getValue(skill.niveau) || 85}%` }}
                                        ></div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </section>

                    {/* Languages */}
                    <section className="bg-slate-800/40 backdrop-blur-md rounded-2xl p-8 border border-slate-700/30">
                        <h2 className="text-xl font-black text-white mb-6 uppercase tracking-tighter flex items-center gap-2">
                            <Globe className="w-5 h-5 text-pink-500" />
                            Langues
                        </h2>
                        <div className="grid grid-cols-1 gap-4">
                            {getArray(Langues).map((lang: any) => (
                                <div key={v4()} className="flex justify-between items-center group">
                                    <span className="text-slate-300 text-xs font-bold uppercase group-hover:text-pink-400 transition-colors">{lang.text?.value || lang.text}</span>
                                    <div className="flex gap-1">
                                        {[1, 2, 3, 4, 5].map((star) => (
                                            <div
                                                key={star}
                                                className={`w-1.5 h-3 rounded-full transition-all ${star <= Number(getValue(lang.niveau)) ? 'bg-pink-500 shadow-[0_0_5px_rgba(236,72,153,0.5)]' : 'bg-slate-700'}`}
                                            ></div>
                                        ))}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </section>
                </div>

                {/* Right Column - Spans 2 cols */}
                <div className="col-span-2 space-y-8">
                    {/* Experience Section */}
                    <section className="bg-slate-800/40 backdrop-blur-md rounded-2xl p-10 border border-slate-700/30">
                        <h2 className="text-2xl font-black text-white mb-10 uppercase tracking-tight flex items-center gap-4">
                            <div className="w-10 h-10 bg-linear-to-br from-cyan-500 to-blue-600 rounded-xl flex items-center justify-center text-white shadow-xl shadow-cyan-500/10 rotate-3 group-hover:rotate-0 transition-transform">
                                💼
                            </div>
                            Expériences
                        </h2>
                        <div className="space-y-12">
                            {getArray(Experience).map((exp: any) => (
                                <div key={v4()} className="group relative pl-8">
                                    <div className="absolute left-0 top-0 bottom-0 w-px bg-linear-to-b from-cyan-500 via-slate-700 to-slate-800"></div>
                                    <div className="absolute -left-1.5 top-2 w-3 h-3 bg-cyan-500 rounded-full border-2 border-slate-900 shadow-[0_0_10px_rgba(6,182,212,0.8)] group-hover:scale-125 transition-transform"></div>

                                    <div className="flex flex-row items-center justify-between gap-4 mb-4">
                                        <div>
                                            <h3 className="text-xl font-black text-white group-hover:text-cyan-400 transition-colors uppercase tracking-tight" style={getStyle(exp.poste)}>
                                                {getValue(exp.poste)}
                                            </h3>
                                            <div className="text-cyan-500/80 font-bold text-sm tracking-widest uppercase mt-1">
                                                {getValue(exp.entreprise)}
                                            </div>
                                        </div>
                                        <div className="bg-slate-900/50 px-4 py-1.5 rounded-lg border border-slate-700/50 text-xs font-black text-slate-400 uppercase">
                                            {getValue(exp.dateDebut)?.slice(0, 7)} — {getValue(exp.dateFin)?.slice(0, 7) || "PRESENT"}
                                        </div>
                                    </div>
                                    <p className="text-slate-400 text-sm leading-relaxed border-l-2 border-slate-700/50 pl-6 italic" style={getStyle(exp.description)}>
                                        {getValue(exp.description)}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </section>

                    {/* Education & Formations */}
                    <div className="grid grid-cols-2 gap-8">
                        {/* Education */}
                        <section className="bg-slate-800/40 backdrop-blur-md rounded-2xl p-8 border border-slate-700/30">
                            <h2 className="text-xl font-black text-white mb-8 uppercase tracking-tighter flex items-center gap-3">
                                <GraduationCap className="w-6 h-6 text-purple-500" />
                                Éducation
                            </h2>
                            <div className="space-y-8">
                                {getArray(Etude).map((edu: any) => (
                                    <div key={v4()} className="group">
                                        <h3 className="text-sm font-black text-white group-hover:text-purple-400 transition-colors uppercase" style={getStyle(edu.diplome)}>
                                            {getValue(edu.diplome)}
                                        </h3>
                                        <div className="text-slate-400 text-[10px] font-bold mt-1 uppercase tracking-wider">{getValue(edu.ecole)}</div>
                                        <div className="text-purple-500 font-bold text-[10px] mt-1">{getValue(edu.dateDebut)?.slice(0, 4)} — {getValue(edu.dateFin)?.slice(0, 4)}</div>
                                    </div>
                                ))}
                            </div>
                        </section>

                        {/* Certifications (Formation) */}
                        <section className="bg-slate-800/40 backdrop-blur-md rounded-2xl p-8 border border-slate-700/30">
                            <h2 className="text-xl font-black text-white mb-8 uppercase tracking-tighter flex items-center gap-3">
                                <Heart className="w-6 h-6 text-pink-500" />
                                Certifications
                            </h2>
                            <div className="space-y-8">
                                {getArray(Formation).map((cert: any) => (
                                    <div key={v4()} className="group">
                                        <h3 className="text-sm font-black text-white group-hover:text-pink-400 transition-colors uppercase" style={getStyle(cert.nom)}>
                                            {getValue(cert.nom)}
                                        </h3>
                                        <div className="text-slate-400 text-[10px] font-bold mt-1 uppercase tracking-wider">{getValue(cert.structure)}</div>
                                        <div className="text-pink-500 font-bold text-[10px] mt-1">{getValue(cert.dateFin)?.slice(0, 7)}</div>
                                    </div>
                                ))}
                            </div>
                        </section>
                    </div>
                </div>
            </div>

            {/* Footer Inspired Detail */}
            <div className="pt-20 pb-10 text-center">
                <div className="inline-flex items-center gap-4 bg-slate-800/50 px-8 py-3 rounded-full border border-slate-700/30 backdrop-blur-xl">
                    <span className="text-[10px] font-black text-slate-500 uppercase tracking-[0.3em]">Document généré par</span>
                    <span className="font-black text-transparent bg-clip-text bg-linear-to-r from-cyan-400 to-purple-400 text-sm tracking-tighter">FASO BARA</span>
                </div>
            </div>
        </div>
    );
}
