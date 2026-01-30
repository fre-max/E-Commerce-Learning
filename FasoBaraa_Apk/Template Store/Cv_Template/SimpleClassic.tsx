/* eslint-disable @next/next/no-img-element */
import { useCV_PreConfig_General_Info, useCVPreConfig_1, useCVPreConfig_2, useCVPreConfig_3 } from "@/lib/zustand/CV/CVPréConfigStore";
import { useCVBuildStore } from "@/lib/zustand/StoreContext";
import { Mail, MapPin, Phone } from "lucide-react";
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

export default function SimpleClassic() {
    const { GeneralInfo } = useCV_PreConfig_General_Info();

    // Stores
    const CVBuild = useCVBuildStore();
    const CVPreConfig1 = useCVPreConfig_1();
    const CVPreConfig2 = useCVPreConfig_2();
    const CVPreConfig3 = useCVPreConfig_3();

    const BuildType = GeneralInfo.CurrentUseEmplacement === "null" ? "Complete" : "Pré-Configuré";
    const currentEmplacement = GeneralInfo.CurrentUseEmplacement;

    // Data Unification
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

    const { Personal_Info, Etude, Experience, Skills } = data;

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
        <div className="w-[210mm] h-[297mm] bg-white shadow-lg p-12 flex flex-col gap-10 overflow-hidden">
            {/* Header */}
            <header className="flex flex-row items-center gap-10 border-b border-gray-200 pb-10">
                <div className="w-32 h-32 rounded-full overflow-hidden border-4 border-gray-100 shrink-0 shadow-sm bg-gray-200">
                    {getValue(Personal_Info?.photoProfil) ? (
                        <img src={getValue(Personal_Info?.photoProfil)} alt="Profile" className="w-full h-full object-cover" />
                    ) : (
                        <div className="w-full h-full flex items-center justify-center text-4xl text-gray-400 font-bold uppercase">
                            {getValue(Personal_Info?.nom)?.[0] || "?"}
                        </div>
                    )}
                </div>
                <div className="text-left">
                    <h1 className="text-4xl font-bold text-gray-900 tracking-tight mb-2 uppercase wrap-break-word">
                        <span style={getStyle(Personal_Info?.nom)}>{getValue(Personal_Info?.nom)}</span> <span style={getStyle(Personal_Info?.prenom)}>{getValue(Personal_Info?.prenom)}</span>
                    </h1>
                    <p className="text-xl text-gray-600 font-medium mb-4 italic uppercase tracking-wide" style={getStyle(Personal_Info?.profession)}>
                        {getValue(Personal_Info?.profession)}
                    </p>
                    <div className="flex flex-wrap gap-x-6 gap-y-2 justify-start text-sm text-gray-500 font-medium">
                        {getValue(Personal_Info?.email) && (
                            <div className="flex items-center gap-2">
                                <Mail size={14} className="text-gray-400" />
                                <span style={getStyle(Personal_Info?.email)}>{getValue(Personal_Info?.email)}</span>
                            </div>
                        )}
                        {getValue(Personal_Info?.telephone) && (
                            <div className="flex items-center gap-2">
                                <Phone size={14} className="text-gray-400" />
                                <span style={getStyle(Personal_Info?.telephone)}>{getValue(Personal_Info?.telephone)}</span>
                            </div>
                        )}
                        {getValue(Personal_Info?.adresse) && (
                            <div className="flex items-center gap-2">
                                <MapPin size={14} className="text-gray-400" />
                                <span style={getStyle(Personal_Info?.adresse)}>{getValue(Personal_Info?.adresse)}</span>
                            </div>
                        )}
                    </div>
                </div>
            </header>

            {/* About Section */}
            {getValue(Personal_Info?.description) && (
                <section>
                    <h2 className="text-lg font-bold text-gray-900 border-b-2 border-gray-900/10 pb-2 mb-4 uppercase tracking-widest">
                        Profil Professionnel
                    </h2>
                    <p className="text-gray-700 leading-relaxed text-justify px-2" style={getStyle(Personal_Info?.description)}>
                        {getValue(Personal_Info?.description)}
                    </p>
                </section>
            )}

            {/* Experience Section */}
            <section>
                <h2 className="text-lg font-bold text-gray-900 border-b-2 border-gray-900/10 pb-2 mb-6 uppercase tracking-widest">
                    Expériences
                </h2>
                <div className="space-y-8">
                    {getArray(Experience).map((exp: any) => (
                        <div key={v4()} className="group break-inside-avoid-page">
                            <div className="flex flex-row items-baseline justify-between mb-2">
                                <h3 className="text-md font-bold text-gray-800 uppercase" style={getStyle(exp.poste)}>
                                    {getValue(exp.poste)}
                                </h3>
                                <span className="text-sm font-bold text-gray-400 uppercase tracking-tighter">
                                    {getValue(exp.dateDebut)?.slice(0, 7)} - {getValue(exp.dateFin)?.slice(0, 7) || "PRESENT"}
                                </span>
                            </div>
                            <p className="text-sm font-bold text-gray-600 mb-3 uppercase tracking-tight">
                                {getValue(exp.entreprise)}
                            </p>
                            <p className="text-sm text-gray-600 leading-relaxed text-justify border-l-2 border-gray-100 pl-4 group-hover:border-gray-300 transition-colors" style={getStyle(exp.description)}>
                                {getValue(exp.description)}
                            </p>
                        </div>
                    ))}
                </div>
            </section>

            {/* Two columns for Skills & Education */}
            <div className="grid grid-cols-2 gap-12">
                {/* Skills */}
                <section>
                    <h2 className="text-lg font-bold text-gray-900 border-b-2 border-gray-900/10 pb-2 mb-6 uppercase tracking-widest">
                        Compétences
                    </h2>
                    <div className="space-y-4 pr-4">
                        {getArray(Skills).map((skill: any) => (
                            <div key={v4()}>
                                <div className="flex justify-between items-center mb-1.5">
                                    <span className="text-xs font-bold text-gray-700 uppercase tracking-wide">{skill.text?.value || skill.text}</span>
                                    <span className="text-[10px] text-gray-400 font-bold">{getValue(skill.niveau) || "80"}%</span>
                                </div>
                                <div className="w-full bg-gray-100 h-1.5 rounded-full overflow-hidden">
                                    <div className="bg-gray-800 h-full rounded-full" style={{ width: `${getValue(skill.niveau) || 80}%` }}></div>
                                </div>
                            </div>
                        ))}
                    </div>
                </section>

                {/* Education */}
                <section>
                    <h2 className="text-lg font-bold text-gray-900 border-b-2 border-gray-900/10 pb-2 mb-6 uppercase tracking-widest">
                        Formation
                    </h2>
                    <div className="space-y-6">
                        {getArray(Etude).map((edu: any) => (
                            <div key={v4()} className="break-inside-avoid-page">
                                <h3 className="text-sm font-bold text-gray-800 uppercase leading-snug mb-1" style={getStyle(edu.diplome)}>
                                    {getValue(edu.diplome)}
                                </h3>
                                <p className="text-xs font-bold text-gray-500 uppercase mb-1">
                                    {getValue(edu.ecole)} | {getValue(edu.dateDebut)?.slice(0, 4)} - {getValue(edu.dateFin)?.slice(0, 4)}
                                </p>
                            </div>
                        ))}
                    </div>
                </section>
            </div>

            {/* Footer */}
            <div className="mt-auto pt-10 border-t border-gray-100 flex justify-between items-center text-[10px] font-bold text-gray-400 uppercase tracking-widest">
                <span>© {new Date().getFullYear()} {getValue(Personal_Info?.nom)}</span>
                <span className="italic">Document généré via Faso Bara</span>
            </div>
        </div>
    );
}
