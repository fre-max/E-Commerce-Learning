/* eslint-disable @next/next/no-img-element */
import { useCV_PreConfig_General_Info, useCVPreConfig_1, useCVPreConfig_2, useCVPreConfig_3 } from "@/lib/zustand/CV/CVPréConfigStore";
import { useCVBuildStore } from "@/lib/zustand/StoreContext";
import { Briefcase, Layout, Mail, MapPin, Phone, Sparkles } from "lucide-react";
import { useMemo } from "react";
import { v4 } from "uuid";

// Type pour unifier l'accès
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

export default function InteractiveComplete() {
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

    const { Personal_Info, Etude, Experience, Training, Projets, Skills, Langues, CentresInteret } = data as any;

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
        <div className="w-[210mm] h-[297mm] bg-white text-slate-800 shadow-xl font-sans relative overflow-hidden">
            {/* Hero Header with Gradient Sidebar Effect */}
            <header className="relative bg-slate-900 text-white py-14 px-12 overflow-hidden">
                <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500/10 blur-3xl -mr-20 -mt-20 rounded-full"></div>
                <div className="absolute bottom-0 left-0 w-48 h-48 bg-purple-500/10 blur-2xl -ml-10 -mb-10 rounded-full"></div>

                <div className="relative flex items-center justify-between gap-10">
                    <div className="flex-1">
                        <h1 className="text-5xl font-black tracking-tight mb-2 leading-tight">
                            <span style={getStyle(Personal_Info?.prenom)}>{getValue(Personal_Info?.prenom)}</span> <br />
                            <span className="text-blue-400 uppercase" style={getStyle(Personal_Info?.nom)}>{getValue(Personal_Info?.nom)}</span>
                        </h1>
                        <div className="flex items-center gap-3 text-xl font-medium text-slate-300 mb-6 uppercase tracking-widest border-l-4 border-blue-500 pl-4 py-1" style={getStyle(Personal_Info?.profession)}>
                            {getValue(Personal_Info?.profession)}
                        </div>
                    </div>

                    <div className="shrink-0">
                        <div className="w-44 h-44 rounded-full border-4 border-white/20 p-1.5 shadow-2xl">
                            <img
                                src={getValue(Personal_Info?.photoProfil) || "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=300&fit=crop"}
                                alt="Profile"
                                className="w-full h-full rounded-full object-cover grayscale-[20%]"
                            />
                        </div>
                    </div>
                </div>
            </header>

            <div className="flex h-fit min-h-[1000px]">
                {/* Main Content - Left */}
                <div className="flex-1 p-12 space-y-12">
                    {/* Summary */}
                    <section>
                        <h2 className="text-2xl font-bold text-slate-900 border-b-2 border-slate-100 pb-3 mb-5 flex items-center gap-3">
                            <Sparkles className="w-6 h-6 text-blue-500" />
                            À PROPOS
                        </h2>
                        <p className="text-slate-600 leading-relaxed text-lg italic" style={getStyle(Personal_Info?.description)}>
                            {getValue(Personal_Info?.description)}
                        </p>
                    </section>

                    {/* Experience */}
                    {getArray(Experience).length > 0 && (
                        <section>
                            <h2 className="text-2xl font-bold text-slate-900 border-b-2 border-slate-100 pb-3 mb-6 flex items-center gap-3">
                                <Briefcase className="w-6 h-6 text-blue-500" />
                                EXPÉRIENCE PROFESSIONNELLE
                            </h2>
                            <div className="space-y-8">
                                {getArray(Experience).map((exp: any) => (
                                    <div key={v4()} className="group relative pl-6 border-l-2 border-slate-100 hover:border-blue-400 transition-colors break-inside-avoid-page">
                                        <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-white border-2 border-slate-200 group-hover:border-blue-400 transition-colors"></div>
                                        <div className="flex justify-between items-start mb-2">
                                            <div>
                                                <h3 className="text-xl font-bold text-slate-800" style={getStyle(exp.poste)}>{getValue(exp.poste)}</h3>
                                                <p className="text-blue-600 font-semibold">{getValue(exp.entreprise)}</p>
                                            </div>
                                            <span className="text-sm font-bold text-slate-400 whitespace-nowrap bg-slate-50 px-3 py-1 rounded-full">
                                                {getValue(exp.dateDebut)?.slice(0, 10)} - {getValue(exp.dateFin)?.slice(0, 10) || "Présent"}
                                            </span>
                                        </div>
                                        <p className="text-slate-600 leading-relaxed text-sm" style={getStyle(exp.description)}>{getValue(exp.description)}</p>
                                    </div>
                                ))}
                            </div>
                        </section>
                    )}

                    {/* Projects */}
                    {getArray(Projets).length > 0 && (
                        <section>
                            <h2 className="text-2xl font-bold text-slate-900 border-b-2 border-slate-100 pb-3 mb-6 flex items-center gap-3">
                                <Layout className="w-6 h-6 text-blue-500" />
                                PROJETS RÉALISÉS
                            </h2>
                            <div className="grid grid-cols-2 gap-4">
                                {getArray(Projets).map((proj: any) => (
                                    <div key={v4()} className="bg-slate-50 p-5 rounded-2xl border border-slate-100 hover:shadow-md transition-shadow break-inside-avoid-page">
                                        <h3 className="font-bold text-slate-900 mb-2 truncate" style={getStyle(proj.titre)}>{getValue(proj.titre)}</h3>
                                        <p className="text-xs text-slate-600 line-clamp-3 mb-3" style={getStyle(proj.description)}>{getValue(proj.description)}</p>
                                        {getValue(proj.lien) && (
                                            <span className="text-[10px] text-blue-500 truncate block">{getValue(proj.lien)}</span>
                                        )}
                                    </div>
                                ))}
                            </div>
                        </section>
                    )}
                </div>

                {/* Info Sidebar - Right */}
                <div className="w-[320px] bg-slate-50 border-l border-slate-200 p-10 space-y-12">
                    {/* Contact Details */}
                    <section>
                        <h3 className="text-xs font-black text-slate-400 tracking-[0.2em] mb-6 uppercase">Contact</h3>
                        <div className="space-y-5">
                            <div className="flex gap-4 items-start">
                                <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center shadow-sm border border-slate-200 shrink-0">
                                    <Phone className="w-4 h-4 text-blue-600" />
                                </div>
                                <div>
                                    <p className="text-[10px] text-slate-400 font-bold uppercase">Téléphone</p>
                                    <p className="text-sm font-bold text-slate-700" style={getStyle(Personal_Info?.telephone)}>{getValue(Personal_Info?.telephone)}</p>
                                </div>
                            </div>
                            <div className="flex gap-4 items-start">
                                <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center shadow-sm border border-slate-200 shrink-0">
                                    <Mail className="w-4 h-4 text-blue-600" />
                                </div>
                                <div>
                                    <p className="text-[10px] text-slate-400 font-bold uppercase">E-mail</p>
                                    <p className="text-sm font-bold text-slate-700 break-all" style={getStyle(Personal_Info?.email)}>{getValue(Personal_Info?.email)}</p>
                                </div>
                            </div>
                            <div className="flex gap-4 items-start">
                                <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center shadow-sm border border-slate-200 shrink-0">
                                    <MapPin className="w-4 h-4 text-blue-600" />
                                </div>
                                <div>
                                    <p className="text-[10px] text-slate-400 font-bold uppercase">Adresse</p>
                                    <p className="text-sm font-bold text-slate-700" style={getStyle(Personal_Info?.adresse)}>{getValue(Personal_Info?.adresse)}</p>
                                </div>
                            </div>
                        </div>
                    </section>

                    {/* Education */}
                    {getArray(Etude).length > 0 && (
                        <section>
                            <h3 className="text-xs font-black text-slate-400 tracking-[0.2em] mb-6 uppercase">Formation</h3>
                            <div className="space-y-6">
                                {getArray(Etude).map((edu: any) => (
                                    <div key={v4()} className="break-inside-avoid-page">
                                        <p className="text-xs font-black text-blue-600 mb-1 leading-none">{getValue(edu.dateDebut)?.slice(0, 4)} - {getValue(edu.dateFin)?.slice(0, 4)}</p>
                                        <h4 className="font-bold text-slate-800 text-sm mb-1 leading-tight" style={getStyle(edu.diplome)}>{getValue(edu.diplome)}</h4>
                                        <p className="text-xs text-slate-500 italic leading-tight">{getValue(edu.ecole)}</p>
                                    </div>
                                ))}
                            </div>
                        </section>
                    )}

                    {/* Skills */}
                    {getArray(Skills).length > 0 && (
                        <section>
                            <h3 className="text-xs font-black text-slate-400 tracking-[0.2em] mb-6 uppercase">Compétences</h3>
                            <div className="flex flex-wrap gap-2">
                                {getArray(Skills).map((item: any) => (
                                    <span key={v4()} className="bg-white border border-slate-200 px-3 py-1.5 rounded-lg text-xs font-bold text-slate-700 shadow-sm">
                                        {item.text?.value || item.text}
                                    </span>
                                ))}
                            </div>
                        </section>
                    )}

                    {/* Langues */}
                    {getArray(Langues).length > 0 && (
                        <section>
                            <h3 className="text-xs font-black text-slate-400 tracking-[0.2em] mb-6 uppercase">Langues</h3>
                            <div className="space-y-4">
                                {getArray(Langues).map((item: any) => (
                                    <div key={v4()}>
                                        <div className="flex justify-between items-center mb-1.5">
                                            <span className="text-xs font-bold text-slate-700 uppercase">{item.text?.value || item.text}</span>
                                            <span className="text-[10px] text-slate-400 font-bold">Lvl {item.rate || 0}/5</span>
                                        </div>
                                        <div className="w-full h-1 bg-slate-200 rounded-full overflow-hidden">
                                            <div
                                                className="h-full bg-blue-500 rounded-full transition-all duration-1000"
                                                style={{ width: `${(item.rate || 0) * 20}%` }}
                                            ></div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </section>
                    )}
                </div>
            </div>
        </div>
    );
}
