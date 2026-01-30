/* eslint-disable @next/next/no-img-element */
import { useCV_PreConfig_General_Info, useCVPreConfig_1, useCVPreConfig_2, useCVPreConfig_3 } from "@/lib/zustand/CV/CVPréConfigStore";
import { useCVBuildStore } from "@/lib/zustand/StoreContext";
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

export default function ProfileCard() {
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

    const { Personal_Info, Etude, Experience, Projets, Skills } = data;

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
        <div className="border shadow-lg shadow-gray-700/20 rounded-lg bg-white w-[210mm] h-[297mm] mx-auto overflow-hidden">
            {/* Top Content - Header with Profile Picture */}
            <div className="flex rounded-t-lg bg-linear-to-r from-blue-500 to-purple-600 px-10 h-48 w-full relative">
                <div className="h-40 w-40 overflow-hidden rounded-full absolute -bottom-12 left-10 p-2 bg-white shadow-xl z-10 border-4 border-white/20 backdrop-blur-sm">
                    {getValue(Personal_Info?.photoProfil) ? (
                        <img
                            src={getValue(Personal_Info?.photoProfil)}
                            alt="Profile"
                            className="w-full h-full object-cover rounded-full"
                        />
                    ) : (
                        <div className="w-full h-full bg-gray-200 rounded-full flex items-center justify-center">
                            <span className="text-5xl text-gray-400 font-bold uppercase">
                                {getValue(Personal_Info?.nom)?.[0] || "?"}
                            </span>
                        </div>
                    )}
                </div>

                <div className="flex-1 text-right pt-10">
                    <h1 className="font-bold text-white text-4xl mb-2 drop-shadow-md">
                        <span style={getStyle(Personal_Info?.nom)}>{getValue(Personal_Info?.nom)}</span> <span style={getStyle(Personal_Info?.prenom)}>{getValue(Personal_Info?.prenom)}</span>
                    </h1>
                    <p className="text-blue-100 text-xl font-medium uppercase tracking-widest opacity-90" style={getStyle(Personal_Info?.profession)}>
                        {getValue(Personal_Info?.profession)}
                    </p>
                </div>
            </div>

            {/* Main Content */}
            <div className="p-10 pt-20">
                <div className="flex flex-row gap-12">
                    {/* Left Sidebar - Contact, Skills, Education */}
                    <div className="flex flex-col w-1/3 space-y-10">
                        {/* Contact Section */}
                        <section>
                            <h2 className="text-lg font-bold text-blue-600 uppercase tracking-tighter border-b-2 border-blue-50 w-full pb-2 mb-4">Contact</h2>
                            <div className="space-y-4">
                                {getValue(Personal_Info?.email) && (
                                    <div className="flex items-center gap-3 group">
                                        <div className="w-8 h-8 rounded-lg bg-blue-50 flex items-center justify-center text-blue-600 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                                            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                                                <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z" />
                                                <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" />
                                            </svg>
                                        </div>
                                        <div className="truncate text-sm font-medium text-gray-600" style={getStyle(Personal_Info?.email)}>
                                            {getValue(Personal_Info.email)}
                                        </div>
                                    </div>
                                )}

                                {getValue(Personal_Info?.telephone) && (
                                    <div className="flex items-center gap-3 group">
                                        <div className="w-8 h-8 rounded-lg bg-blue-50 flex items-center justify-center text-blue-600 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                                            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                                                <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
                                            </svg>
                                        </div>
                                        <div className="text-sm font-medium text-gray-600" style={getStyle(Personal_Info?.telephone)}>{getValue(Personal_Info.telephone)}</div>
                                    </div>
                                )}

                                {getValue(Personal_Info?.adresse) && (
                                    <div className="flex items-center gap-3 group">
                                        <div className="w-8 h-8 rounded-lg bg-blue-50 flex items-center justify-center text-blue-600 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                                            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                                                <path
                                                    fillRule="evenodd"
                                                    d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z"
                                                    clipRule="evenodd"
                                                />
                                            </svg>
                                        </div>
                                        <div className="text-sm font-medium text-gray-600" style={getStyle(Personal_Info?.adresse)}>{getValue(Personal_Info.adresse)}</div>
                                    </div>
                                )}
                            </div>
                        </section>

                        {/* Skills Section */}
                        <section>
                            <h2 className="text-lg font-bold text-blue-600 uppercase tracking-tighter border-b-2 border-blue-50 w-full pb-2 mb-4">Compétences</h2>
                            <div className="space-y-4">
                                {getArray(Skills).map((skill: any) => (
                                    <div key={v4()}>
                                        <div className="flex justify-between mb-1.5">
                                            <span className="text-xs font-bold text-gray-700 uppercase tracking-tight">
                                                {skill.text?.value || skill.text}
                                            </span>
                                            <span className="text-[10px] text-gray-400 font-bold">
                                                {getValue(skill.niveau) || "80"}%
                                            </span>
                                        </div>
                                        <div className="w-full bg-gray-100 rounded-full h-1.5 overflow-hidden">
                                            <div
                                                className="bg-linear-to-r from-blue-500 to-purple-600 h-full rounded-full transition-all duration-500"
                                                style={{ width: `${getValue(skill.niveau) || 80}%` }}
                                            ></div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </section>

                        {/* Education Section */}
                        <section>
                            <h2 className="text-lg font-bold text-blue-600 uppercase tracking-tighter border-b-2 border-blue-50 w-full pb-2 mb-4">Formation</h2>
                            <div className="space-y-6">
                                {getArray(Etude).map((edu: any) => (
                                    <div key={v4()} className="relative pl-4 border-l-2 border-gray-100 hover:border-blue-200 transition-colors">
                                        <h3 className="font-bold text-xs text-gray-800 uppercase leading-snug" style={getStyle(edu.diplome)}>
                                            {getValue(edu.diplome)}
                                        </h3>
                                        <p className="text-[10px] font-bold text-gray-400 mt-1 uppercase">{getValue(edu.ecole)}</p>
                                        <p className="text-[10px] text-blue-600 font-bold mt-0.5">
                                            {getValue(edu.dateDebut)?.slice(0, 4)} — {getValue(edu.dateFin)?.slice(0, 4) || "PRESENT"}
                                        </p>
                                    </div>
                                ))}
                            </div>
                        </section>
                    </div>

                    {/* Right Content - About, Experience, Projects */}
                    <div className="flex-1 space-y-10">
                        {/* About Me Section */}
                        <section>
                            <h2 className="text-2xl font-black text-gray-900 border-l-4 border-blue-600 pl-4 mb-4 uppercase tracking-tighter">À Propos</h2>
                            <p className="text-gray-600 leading-relaxed text-sm text-justify italic" style={getStyle(Personal_Info?.description)}>
                                {getValue(Personal_Info?.description) || "Décrivez votre parcours et vos aspirations professionnelles."}
                            </p>
                        </section>

                        {/* Experience Section */}
                        <section>
                            <h2 className="text-2xl font-black text-gray-900 border-l-4 border-blue-600 pl-4 mb-6 uppercase tracking-tighter">Expérience</h2>
                            <div className="space-y-8">
                                {getArray(Experience).map((exp: any) => (
                                    <div key={v4()} className="group relative pl-6">
                                        <div className="absolute left-0 top-0 bottom-0 w-0.5 bg-gray-100 group-hover:bg-blue-100 transition-colors"></div>
                                        <div className="absolute left-[-4px] top-2 w-2 h-2 rounded-full bg-blue-600 ring-4 ring-white shadow-sm"></div>

                                        <div className="flex flex-row justify-between mb-2">
                                            <h3 className="text-lg font-bold text-gray-800 uppercase tracking-tight" style={getStyle(exp.poste)}>
                                                {getValue(exp.poste)}
                                            </h3>
                                            <span className="text-[10px] bg-blue-50 text-blue-600 px-3 py-1 rounded-full font-bold h-fit uppercase">
                                                {getValue(exp.dateDebut)?.slice(0, 7)} — {getValue(exp.dateFin)?.slice(0, 7) || "PRESENT"}
                                            </span>
                                        </div>

                                        <p className="text-blue-500 font-bold text-xs mb-3 uppercase tracking-wider">
                                            {getValue(exp.entreprise)}
                                        </p>

                                        {getValue(exp.description) && (
                                            <p className="text-gray-600 text-sm leading-relaxed border-l-2 border-blue-50 pl-4 italic" style={getStyle(exp.description)}>
                                                {getValue(exp.description)}
                                            </p>
                                        )}
                                    </div>
                                ))}
                            </div>
                        </section>

                        {/* Projects Section */}
                        {getArray(Projets).length > 0 && (
                            <section>
                                <h2 className="text-2xl font-black text-gray-900 border-l-4 border-blue-600 pl-4 mb-6 uppercase tracking-tighter">Projets</h2>
                                <div className="grid grid-cols-2 gap-4">
                                    {getArray(Projets).map((project: any) => (
                                        <div
                                            key={v4()}
                                            className="bg-white border border-gray-100 rounded-xl p-5 hover:border-blue-300 hover:shadow-xl hover:shadow-blue-500/5 transition-all duration-300 group"
                                        >
                                            <h3 className="font-bold text-gray-800 mb-2 uppercase text-sm group-hover:text-blue-600 transition-colors" style={getStyle(project.titre)}>
                                                {getValue(project.titre)}
                                            </h3>
                                            {getValue(project.description) && (
                                                <p className="text-xs text-gray-500 leading-relaxed mb-4" style={getStyle(project.description)}>
                                                    {getValue(project.description)}
                                                </p>
                                            )}
                                            <div className="flex justify-end">
                                                <div className="w-8 h-1 bg-linear-to-r from-blue-500 to-purple-600 rounded-full group-hover:w-full transition-all duration-500"></div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </section>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}
