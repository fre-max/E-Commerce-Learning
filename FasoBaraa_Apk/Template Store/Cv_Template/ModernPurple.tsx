/* eslint-disable @next/next/no-img-element */
import { useCV_PreConfig_General_Info, useCVPreConfig_1, useCVPreConfig_2, useCVPreConfig_3 } from "@/lib/zustand/CV/CVPréConfigStore";
import { useCVBuildStore } from "@/lib/zustand/StoreContext";
import { Briefcase, Code, GraduationCap, Mail, MapPin, Phone, Sparkles } from "lucide-react";
import { useMemo } from "react";
import { v4 } from "uuid";

// Unifier l'accès aux données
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

export default function ModernPurple() {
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

    const { Personal_Info, Etude, Experience, Formation, Skills } = data;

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
        <div className="w-[210mm] h-[297mm] bg-white shadow-2xl rounded-2xl flex flex-col overflow-hidden">
            {/* Header Section */}
            <div className="bg-linear-to-br from-blue-600 to-purple-600 text-white p-8">
                <div className="flex flex-row items-start gap-6">
                    <div className="w-32 h-32 relative bg-white/20 p-1 backdrop-blur-sm rounded-full flex items-center justify-center shadow-lg border-2 border-white/30">
                        <img
                            src={getValue(Personal_Info?.photoProfil) || "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=300&fit=crop"}
                            alt="Profile"
                            className="w-full h-full object-cover rounded-full"
                        />
                    </div>
                    <div className="flex-1 text-left">
                        <h1 className="text-4xl font-bold mb-2 tracking-tight">
                            <span style={getStyle(Personal_Info?.nom)}>{getValue(Personal_Info?.nom)}</span> <span style={getStyle(Personal_Info?.prenom)}>{getValue(Personal_Info?.prenom)}</span>
                        </h1>
                        <p className="text-xl text-blue-100 mb-4 font-medium tracking-wide uppercase" style={getStyle(Personal_Info?.profession)}>
                            {getValue(Personal_Info?.profession)}
                        </p>
                        <div className="flex flex-wrap gap-4 justify-start text-sm font-medium">
                            {getValue(Personal_Info?.email) && (
                                <div className="flex items-center gap-2 bg-white/10 px-3 py-1.5 rounded-full backdrop-blur-sm">
                                    <Mail size={16} />
                                    <span style={getStyle(Personal_Info?.email)}>{getValue(Personal_Info?.email)}</span>
                                </div>
                            )}
                            {getValue(Personal_Info?.telephone) && (
                                <div className="flex items-center gap-2 bg-white/10 px-3 py-1.5 rounded-full backdrop-blur-sm">
                                    <Phone size={16} />
                                    <span style={getStyle(Personal_Info?.telephone)}>{getValue(Personal_Info?.telephone)}</span>
                                </div>
                            )}
                            {getValue(Personal_Info?.adresse) && (
                                <div className="flex items-center gap-2 bg-white/10 px-3 py-1.5 rounded-full backdrop-blur-sm">
                                    <MapPin size={16} />
                                    <span style={getStyle(Personal_Info?.adresse)}>{getValue(Personal_Info?.adresse)}</span>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>

            {/* Main Content */}
            <div className="p-8 flex-1 flex flex-col gap-10 overflow-hidden">
                {/* About Section */}
                <section>
                    <h2 className="text-2xl font-bold text-gray-800 mb-4 flex items-center gap-2">
                        <div className="w-1.5 h-8 bg-blue-600 rounded-full"></div>À Propos
                    </h2>
                    <p className="text-gray-600 leading-relaxed italic" style={getStyle(Personal_Info?.description)}>
                        {getValue(Personal_Info?.description)}
                    </p>
                </section>

                <div className="grid grid-cols-2 gap-12">
                    {/* Left Col */}
                    <div className="space-y-10">
                        {/* Experience */}
                        <section>
                            <h2 className="text-xl font-bold text-gray-800 mb-6 flex items-center gap-3">
                                <Briefcase className="text-blue-600" size={24} />
                                Expériences
                            </h2>
                            <div className="space-y-6">
                                {getArray(Experience).map((exp: any) => (
                                    <div key={v4()} className="relative pl-6 border-l-2 border-blue-100 break-inside-avoid-page">
                                        <div className="absolute -left-[7px] top-1.5 w-3 h-3 rounded-full bg-blue-600"></div>
                                        <h3 className="text-lg font-bold text-gray-800" style={getStyle(exp.poste)}>{getValue(exp.poste)}</h3>
                                        <p className="text-blue-600 font-bold text-sm mb-2 uppercase tracking-wide">
                                            {getValue(exp.entreprise)} • {getValue(exp.dateDebut)?.slice(0, 7)} - {getValue(exp.dateFin)?.slice(0, 7) || "Présent"}
                                        </p>
                                        <p className="text-sm text-gray-600 leading-relaxed" style={getStyle(exp.description)}>{getValue(exp.description)}</p>
                                    </div>
                                ))}
                            </div>
                        </section>

                        {/* Education */}
                        <section>
                            <h2 className="text-xl font-bold text-gray-800 mb-6 flex items-center gap-3">
                                <GraduationCap className="text-blue-600" size={24} />
                                Diplômes
                            </h2>
                            <div className="space-y-6">
                                {getArray(Etude).map((edu: any) => (
                                    <div key={v4()} className="relative pl-6 border-l-2 border-purple-100 break-inside-avoid-page">
                                        <div className="absolute -left-[7px] top-1.5 w-3 h-3 rounded-full bg-purple-600"></div>
                                        <h3 className="text-lg font-bold text-gray-800" style={getStyle(edu.diplome)}>{getValue(edu.diplome)}</h3>
                                        <p className="text-purple-600 font-bold text-sm mb-1 uppercase">
                                            {getValue(edu.ecole)} • {getValue(edu.dateDebut)?.slice(0, 4)} - {getValue(edu.dateFin)?.slice(0, 4)}
                                        </p>
                                        <p className="text-sm text-gray-600" style={getStyle(edu.description)}>{getValue(edu.description)}</p>
                                    </div>
                                ))}
                            </div>
                        </section>
                    </div>

                    {/* Right Col */}
                    <div className="space-y-10">
                        {/* Skills Section */}
                        <section>
                            <h2 className="text-xl font-bold text-gray-800 mb-6 flex items-center gap-3">
                                <Code className="text-blue-600" size={24} />
                                Compétences
                            </h2>
                            <div className="flex flex-wrap gap-2">
                                {getArray(Skills).map((skill: any) => (
                                    <span
                                        key={v4()}
                                        className="px-4 py-1.5 bg-blue-50 text-blue-700 rounded-lg text-sm font-bold border border-blue-100"
                                    >
                                        {skill.text?.value || skill.text}
                                    </span>
                                ))}
                            </div>
                        </section>

                        {/* Formations / Certifications */}
                        {getArray(Formation).length > 0 && (
                            <section>
                                <h2 className="text-xl font-bold text-gray-800 mb-6 flex items-center gap-3">
                                    <Sparkles className="text-blue-600" size={24} />
                                    Certifications
                                </h2>
                                <div className="grid grid-cols-1 gap-4">
                                    {getArray(Formation).map((cert: any) => (
                                        <div key={v4()} className="bg-slate-50 border border-slate-100 rounded-xl p-4 hover:shadow-md transition-shadow">
                                            <p className="font-bold text-gray-800 text-sm" style={getStyle(cert.nom)}>{getValue(cert.nom)}</p>
                                            <p className="text-xs text-gray-500 mt-1 uppercase font-medium">{getValue(cert.structure)}</p>
                                            <p className="text-[10px] text-blue-500 font-bold mt-1">{getValue(cert.dateDebut)?.slice(0, 4)}</p>
                                        </div>
                                    ))}
                                </div>
                            </section>
                        )}
                    </div>
                </div>
            </div>

            {/* Footer */}
            <div className="bg-linear-to-r from-blue-600 to-purple-600 text-white text-center py-4 text-xs font-bold uppercase tracking-widest">
                © {new Date().getFullYear()} {getValue(Personal_Info?.nom)} {getValue(Personal_Info?.prenom)} • Faso Bara Template
            </div>
        </div>
    );
}
