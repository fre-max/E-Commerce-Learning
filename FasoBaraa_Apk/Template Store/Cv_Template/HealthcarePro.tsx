/* eslint-disable @next/next/no-img-element */
import { useCV_PreConfig_General_Info, useCVPreConfig_1, useCVPreConfig_2, useCVPreConfig_3 } from "@/lib/zustand/CV/CVPréConfigStore";
import { useCVBuildStore } from "@/lib/zustand/StoreContext";
import { useMemo } from "react";

// Helper type to unify access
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

const HealthcarePro = () => {
    const { GeneralInfo } = useCV_PreConfig_General_Info();

    // Stores Complete
    const CVBuild = useCVBuildStore();

    // Stores Pré-Configuré
    const CVPreConfig1 = useCVPreConfig_1();
    const CVPreConfig2 = useCVPreConfig_2();
    const CVPreConfig3 = useCVPreConfig_3();

    const BuildType = GeneralInfo.CurrentUseEmplacement === "null" ? "Complete" : "Pré-Configuré";
    const currentEmplacement = GeneralInfo.CurrentUseEmplacement;

    // Unify Data Source
    const data: DisplayData = useMemo(() => {
        if (BuildType === "Pré-Configuré") {
            let store;
            if (currentEmplacement === "1") store = CVPreConfig1;
            else if (currentEmplacement === "2") store = CVPreConfig2;
            else if (currentEmplacement === "3") store = CVPreConfig3;
            else store = CVPreConfig1; // Fallback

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

    // Helper to safely get string value
    const getValue = (field: any): string => {
        if (!field) return "";
        if (typeof field === "string") return field;
        if (field.value !== undefined && field.value !== null) return String(field.value);
        return "";
    };

    const getArray = (arr: any[] | undefined) => {
        if (!arr) return [];
        return arr;
    }

    // Helper to get style object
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

    const hasValue = (val: any) => !!val && typeof val === "string" && val.trim() !== "";

    return (
        <div className="bg-white w-[210mm] h-[297mm] mx-auto shadow-2xl overflow-hidden">
            <div className="grid grid-cols-[30%_70%] h-full">
                {/* Sidebar */}
                <div className="bg-linear-to-b from-teal-700 to-cyan-600 p-8 text-white self-stretch overflow-hidden">
                    {/* Profile Section */}
                    <div className="text-center mb-10">
                        <div className="w-32 h-32 bg-white rounded-full mx-auto mb-5 flex items-center justify-center shadow-2xl relative overflow-hidden">
                            <img
                                src={getValue(Personal_Info?.photoProfil) || "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?q=80&w=2070&auto=format&fit=crop"}
                                alt="Profile"
                                className="w-full h-full object-cover"
                            />
                        </div>
                        <h1 className="text-xl font-bold mb-2 drop-shadow-md">
                            <span style={getStyle(Personal_Info?.nom)}>{getValue(Personal_Info?.nom)}</span> <span style={getStyle(Personal_Info?.prenom)}>{getValue(Personal_Info?.prenom)}</span>
                        </h1>
                        <p className="text-sm opacity-95 leading-relaxed" style={getStyle(Personal_Info?.profession)}>
                            {getValue(Personal_Info?.profession)}
                        </p>
                    </div>

                    {/* Contact Section */}
                    <div className="mb-8">
                        <div className="text-base font-bold mb-4 uppercase tracking-wide border-b-2 border-white/30 pb-2">
                            📞 Contact
                        </div>
                        <div className="space-y-4 text-sm">
                            {hasValue(getValue(Personal_Info?.telephone)) && (
                                <div className="flex items-center gap-3">
                                    <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center shrink-0">
                                        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                                            <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
                                        </svg>
                                    </div>
                                    <span style={getStyle(Personal_Info?.telephone)}>{getValue(Personal_Info?.telephone)}</span>
                                </div>
                            )}
                            {hasValue(getValue(Personal_Info?.email)) && (
                                <div className="flex items-center gap-3">
                                    <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center shrink-0">
                                        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                                            <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z" />
                                            <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" />
                                        </svg>
                                    </div>
                                    <span className="break-all" style={getStyle(Personal_Info?.email)}>{getValue(Personal_Info?.email)}</span>
                                </div>
                            )}
                            {hasValue(getValue(Personal_Info?.adresse)) && (
                                <div className="flex items-center gap-3">
                                    <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center shrink-0">
                                        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                                            <path
                                                fillRule="evenodd"
                                                d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z"
                                                clipRule="evenodd"
                                            />
                                        </svg>
                                    </div>
                                    <span style={getStyle(Personal_Info?.adresse)}>{getValue(Personal_Info?.adresse)}</span>
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Skills Section */}
                    {getArray(Skills).length > 0 && (
                        <div className="mb-8">
                            <div className="text-base font-bold mb-4 uppercase tracking-wide border-b-2 border-white/30 pb-2">
                                🎯 Compétences
                            </div>
                            <div className="space-y-3">
                                {getArray(Skills).map((skill: any, index: number) => {
                                    const rate = skill.rate || 5;
                                    const percentage = Math.min(Math.max(rate * 20, 0), 100);
                                    const label = getValue(skill.text) || getValue(skill);

                                    return (
                                        <div key={index}>
                                            <div className="text-xs mb-1 font-semibold">{label}</div>
                                            <div className="w-full bg-white/20 rounded-full h-1.5">
                                                <div
                                                    className="bg-white h-1.5 rounded-full transition-all duration-300"
                                                    style={{ width: `${percentage}%` }}
                                                ></div>
                                            </div>
                                        </div>
                                    )
                                })}
                            </div>
                        </div>
                    )}

                    {/* Languages Section */}
                    {getArray(Langues).length > 0 && (
                        <div className="mb-8">
                            <div className="text-base font-bold mb-4 uppercase tracking-wide border-b-2 border-white/30 pb-2">
                                🌍 Langues
                            </div>
                            <div className="space-y-2 text-sm">
                                {getArray(Langues).map((lang: any, index: number) => (
                                    <div key={index} className="flex items-center gap-2">
                                        <span className="text-lg">•</span>
                                        <span>{getValue(lang.text)}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}

                    {/* Certifications Section */}
                    {getArray(Formation).length > 0 && (
                        <div className="mb-8">
                            <div className="text-base font-bold mb-4 uppercase tracking-wide border-b-2 border-white/30 pb-2">
                                🏆 Certifications
                            </div>
                            <div className="space-y-3 text-sm">
                                {getArray(Formation).map((cert: any, index: number) => (
                                    <div key={index} className="flex items-start gap-2">
                                        <span className="text-lg shrink-0">✓</span>
                                        <div>
                                            <div className="font-medium" style={getStyle(cert.nom)}>{getValue(cert.nom)}</div>
                                            {hasValue(getValue(cert.structure)) && (
                                                <div className="text-xs opacity-80">{getValue(cert.structure)}</div>
                                            )}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}
                </div>

                {/* Main Content */}
                <div className="p-10 bg-linear-to-br from-cyan-50 to-teal-50/30 self-stretch overflow-hidden">

                    {/* Profile Summary */}
                    {hasValue(getValue(Personal_Info?.description)) && (
                        <div className="mb-10">
                            <div className="flex items-center gap-3 mb-4">
                                <div className="w-10 h-10 bg-linear-to-br from-teal-600 to-cyan-500 rounded-lg flex items-center justify-center text-white shadow-md">
                                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                                        <path
                                            fillRule="evenodd"
                                            d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z"
                                            clipRule="evenodd"
                                        />
                                    </svg>
                                </div>
                                <h2 className="text-2xl font-bold text-gray-800">Profil Professionnel</h2>
                            </div>
                            <p className="text-gray-700 leading-relaxed text-sm text-justify" style={getStyle(Personal_Info?.description)}>{getValue(Personal_Info?.description)}</p>
                        </div>
                    )}

                    {/* Experience Section */}
                    {getArray(Experience).length > 0 && (
                        <div className="mb-10">
                            <div className="flex items-center gap-3 mb-6">
                                <div className="w-10 h-10 bg-linear-to-br from-teal-600 to-cyan-500 rounded-lg flex items-center justify-center text-white shadow-md">
                                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                                        <path
                                            fillRule="evenodd"
                                            d="M6 6V5a3 3 0 013-3h2a3 3 0 013 3v1h2a2 2 0 012 2v3.57A22.952 22.952 0 0110 13a22.95 22.95 0 01-8-1.43V8a2 2 0 012-2h2zm2-1a1 1 0 011-1h2a1 1 0 011 1v1H8V5zm1 5a1 1 0 011-1h.01a1 1 0 110 2H10a1 1 0 01-1-1z"
                                            clipRule="evenodd"
                                        />
                                        <path d="M2 13.692V16a2 2 0 002 2h12a2 2 0 002-2v-2.308A24.974 24.974 0 0110 15c-2.796 0-5.487-.46-8-1.308z" />
                                    </svg>
                                </div>
                                <h2 className="text-2xl font-bold text-gray-800">Expérience Professionnelle</h2>
                            </div>
                            <div className="space-y-6 ml-4 border-l-2 border-teal-200 pl-6 pb-2">
                                {getArray(Experience).map((exp: any, index: number) => (
                                    <div key={index} className="relative">
                                        <div className="absolute -left-[31px] top-1 w-4 h-4 bg-teal-600 rounded-full border-4 border-white shadow-sm"></div>
                                        <h3 className="text-lg font-bold text-gray-800" style={getStyle(exp.poste)}>{getValue(exp.poste)}</h3>
                                        <p className="text-teal-600 font-medium text-sm mb-1">
                                            {getValue(exp.entreprise)}
                                        </p>
                                        <p className="text-gray-500 text-xs mb-3 flex items-center gap-1">
                                            <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                                            </svg>
                                            {getValue(exp.dateDebut)?.slice(0, 10)} - {getValue(exp.dateFin)?.slice(0, 10)}
                                        </p>
                                        {hasValue(getValue(exp.description)) && (
                                            <p className="text-gray-700 text-sm leading-relaxed" style={getStyle(exp.description)}>{getValue(exp.description)}</p>
                                        )}
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}

                    {/* Education Section */}
                    {getArray(Etude).length > 0 && (
                        <div className="mb-10">
                            <div className="flex items-center gap-3 mb-6">
                                <div className="w-10 h-10 bg-linear-to-br from-teal-600 to-cyan-500 rounded-lg flex items-center justify-center text-white shadow-md">
                                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                                        <path d="M10.394 2.08a1 1 0 00-.788 0l-7 3a1 1 0 000 1.84L5.25 8.051a.999.999 0 01.356-.257l4-1.714a1 1 0 11.788 1.838L7.667 9.088l1.94.831a1 1 0 00.787 0l7-3a1 1 0 000-1.838l-7-3zM3.31 9.397L5 10.12v4.102a8.969 8.969 0 00-1.05-.174 1 1 0 01-.89-.89 11.115 11.115 0 01.25-3.762zM9.3 16.573A9.026 9.026 0 007 14.935v-3.957l1.818.78a3 3 0 002.364 0l5.508-2.361a11.026 11.026 0 01.25 3.762 1 1 0 01-.89.89 8.968 8.968 0 00-5.35 2.524 1 1 0 01-1.4 0zM6 18a1 1 0 001-1v-2.065a8.935 8.935 0 00-2-.712V17a1 1 0 001 1z" />
                                    </svg>
                                </div>
                                <h2 className="text-2xl font-bold text-gray-800">Formation Académique</h2>
                            </div>
                            <div className="space-y-4">
                                {getArray(Etude).map((edu: any, index: number) => (
                                    <div key={index} className="bg-white p-4 rounded-lg border-l-4 border-teal-600 shadow-sm hover:shadow-md transition-shadow">
                                        <h3 className="font-bold text-gray-800 mb-1" style={getStyle(edu.diplome)}>{getValue(edu.diplome)}</h3>
                                        <p className="text-sm text-teal-700 font-medium mb-1">{getValue(edu.ecole)}</p>
                                        <p className="text-xs text-gray-600 flex items-center gap-1">
                                            <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                                            </svg>
                                            {getValue(edu.dateDebut)?.slice(0, 10)} - {getValue(edu.dateFin)?.slice(0, 10)}
                                        </p>
                                        <p className="text-sm text-gray-500 mt-2" style={getStyle(edu.description)}>{getValue(edu.description)}</p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}

                    {/* Expertise Section - Reusing Skills for demonstration of specific "Expertise" styling */}
                    {getArray(Skills).length > 0 && (
                        <div className="mb-10">
                            <div className="flex items-center gap-3 mb-6">
                                <div className="w-10 h-10 bg-linear-to-br from-teal-600 to-cyan-500 rounded-lg flex items-center justify-center text-white shadow-md">
                                    <span className="text-lg">⭐</span>
                                </div>
                                <h2 className="text-2xl font-bold text-gray-800">Domaines d'Expertise</h2>
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                {getArray(Skills).slice(0, 6).map((skill: any, index: number) => {
                                    const label = getValue(skill.text) || getValue(skill);
                                    return (
                                        <div
                                            key={index}
                                            className="bg-white p-4 rounded-lg text-center border border-teal-100 hover:border-teal-300 shadow-sm hover:shadow-md transition-all"
                                        >
                                            <div className="text-2xl mb-2">✨</div>
                                            <div className="text-sm font-medium text-gray-800">{label}</div>
                                        </div>
                                    )
                                })}
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default HealthcarePro;
