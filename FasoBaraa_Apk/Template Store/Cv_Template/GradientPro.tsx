/* eslint-disable @next/next/no-img-element */
import { useCV_PreConfig_General_Info, useCVPreConfig_1, useCVPreConfig_2, useCVPreConfig_3 } from "@/lib/zustand/CV/CVPréConfigStore";
import { useCVBuildStore } from "@/lib/zustand/StoreContext";
import { useMemo } from "react";
import { v4 } from 'uuid';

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

const GradientPro = () => {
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

    const { Personal_Info, Etude, Experience, Formation, Projets, Skills, Langues } = data;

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
        <div className="bg-gray-50 w-[210mm] h-[297mm] mx-auto relative overflow-hidden">
            {/* Gradient Header */}
            <div className="bg-linear-to-r from-blue-600 to-indigo-700 text-white p-10">
                <div className="max-w-6xl mx-auto">
                    <div className="flex flex-row items-center gap-6">
                        {/* Profile Picture */}
                        <div className="w-32 h-32 rounded-full overflow-hidden border-4 border-white shadow-lg shrink-0">
                            <img
                                src={getValue(Personal_Info?.photoProfil) || "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400&h=400&fit=crop"}
                                alt="Profile"
                                className="w-full h-full object-cover"
                            />
                        </div>

                        {/* Header Info */}
                        <div className="flex-1 text-left w-full">
                            <h1 className="text-4xl font-bold mb-2">
                                <span style={getStyle(Personal_Info?.nom)}>{getValue(Personal_Info?.nom)}</span> <span style={getStyle(Personal_Info?.prenom)}>{getValue(Personal_Info?.prenom)}</span>
                            </h1>
                            <p className="text-2xl text-blue-100 mb-4" style={getStyle(Personal_Info?.profession)}>
                                {getValue(Personal_Info?.profession)}
                            </p>
                            <div className="flex flex-wrap gap-4 justify-start text-sm">
                                {hasValue(getValue(Personal_Info?.email)) && (
                                    <div className="flex items-center gap-2">
                                        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                                            <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z" />
                                            <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" />
                                        </svg>
                                        <span style={getStyle(Personal_Info?.email)}>{getValue(Personal_Info?.email)}</span>
                                    </div>
                                )}
                                {hasValue(getValue(Personal_Info?.telephone)) && (
                                    <div className="flex items-center gap-2">
                                        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                                            <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
                                        </svg>
                                        <span style={getStyle(Personal_Info?.telephone)}>{getValue(Personal_Info?.telephone)}</span>
                                    </div>
                                )}
                                {hasValue(getValue(Personal_Info?.adresse)) && (
                                    <div className="flex items-center gap-2">
                                        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                                            <path
                                                fillRule="evenodd"
                                                d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z"
                                                clipRule="evenodd"
                                            />
                                        </svg>
                                        <span style={getStyle(Personal_Info?.adresse)}>{getValue(Personal_Info?.adresse)}</span>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Main Content */}
            <div className="max-w-6xl mx-auto p-10">
                <div className="grid grid-cols-3 gap-8">
                    {/* Left Column - Skills, Education, Certifications */}
                    <div className="col-span-1 space-y-8">
                        {/* About Section */}
                        {hasValue(getValue(Personal_Info?.description)) && (
                            <div className="bg-white rounded-lg shadow-md p-6">
                                <h2 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
                                    <svg className="w-6 h-6 text-blue-600" fill="currentColor" viewBox="0 0 20 20">
                                        <path
                                            fillRule="evenodd"
                                            d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z"
                                            clipRule="evenodd"
                                        />
                                    </svg>
                                    À Propos
                                </h2>
                                <p className="text-gray-700 leading-relaxed text-sm" style={getStyle(Personal_Info?.description)}>{getValue(Personal_Info?.description)}</p>
                            </div>
                        )}

                        {/* Skills Section */}
                        {getArray(Skills).length > 0 && (
                            <div className="bg-white rounded-lg shadow-md p-6">
                                <h2 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
                                    <svg className="w-6 h-6 text-blue-600" fill="currentColor" viewBox="0 0 20 20">
                                        <path d="M9 2a1 1 0 000 2h2a1 1 0 100-2H9z" />
                                        <path
                                            fillRule="evenodd"
                                            d="M4 5a2 2 0 012-2 3 3 0 003 3h2a3 3 0 003-3 2 2 0 012 2v11a2 2 0 01-2 2H6a2 2 0 01-2-2V5zm3 4a1 1 0 000 2h.01a1 1 0 100-2H7zm3 0a1 1 0 000 2h3a1 1 0 100-2h-3zm-3 4a1 1 0 100 2h.01a1 1 0 100-2H7zm3 0a1 1 0 100 2h3a1 1 0 100-2h-3z"
                                            clipRule="evenodd"
                                        />
                                    </svg>
                                    Compétences
                                </h2>
                                <div className="space-y-4">
                                    {getArray(Skills).map((skill: any, index: number) => {
                                        // Determine percentage: use rate * 20 if available, else random or 100
                                        const rate = skill.rate || 5;
                                        const percentage = Math.min(Math.max(rate * 20, 0), 100);
                                        const label = getValue(skill.text) || getValue(skill);

                                        return (
                                            <div key={index}>
                                                <div className="flex justify-between mb-1">
                                                    <span className="text-sm font-medium text-gray-700">{label}</span>
                                                    <span className="text-xs text-gray-500">{percentage}%</span>
                                                </div>
                                                <div className="w-full bg-gray-200 rounded-full h-2.5">
                                                    <div
                                                        className="bg-linear-to-r from-blue-600 to-indigo-700 h-2.5 rounded-full transition-all duration-300"
                                                        style={{ width: `${percentage}%` }}
                                                    ></div>
                                                </div>
                                            </div>
                                        )
                                    })}
                                </div>
                            </div>
                        )}

                        {/* Langues Section */}
                        {getArray(Langues).length > 0 && (
                            <div className="bg-white rounded-lg shadow-md p-6">
                                <h2 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
                                    <svg className="w-6 h-6 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5h12M9 3v2m1.204 8.845a4 0 011.796 1.155 4 0 010 3m0-3a4 0 00-6.702 1.487M9 8.845a8.001 8.001 0 01-3.66-3.83M18 13.996c.725-.8 1.556-1.583 2.16-1.583 1.259 0 2.21 1.631 2.502 3.128.093.475-.152.956-.576 1.155l-2.008 1.018a1 1 0 01-1.282-.36l-3.328-6.082a1 1 0 01.378-1.272z" />
                                    </svg>
                                    Langues
                                </h2>
                                <div className="space-y-4">
                                    {getArray(Langues).map((lang: any, index: number) => {
                                        const rate = lang.rate || 5;
                                        const percentage = Math.min(Math.max(rate * 20, 0), 100);
                                        const label = getValue(lang.text) || getValue(lang);

                                        return (
                                            <div key={index}>
                                                <div className="flex justify-between mb-1">
                                                    <span className="text-sm font-medium text-gray-700">{label}</span>
                                                    <span className="text-xs text-gray-500">{percentage}%</span>
                                                </div>
                                                <div className="w-full bg-gray-200 rounded-full h-2.5">
                                                    <div
                                                        className="bg-linear-to-r from-blue-600 to-indigo-700 h-2.5 rounded-full transition-all duration-300"
                                                        style={{ width: `${percentage}%` }}
                                                    ></div>
                                                </div>
                                            </div>
                                        )
                                    })}
                                </div>
                            </div>
                        )}

                        {/* Formations (Certifications in old template, but mapping Formation here usually implies Education. 
                However, existing logic often puts Education in 'Etude' and Certifications in 'Formation' or mixed. 
                In ProfessionalBlue: Etude = "DIPLÔMES", Formation = "FORMATIONS & CERTIFICATIONS".
                I will map Formation to Certifications block here to assume similar structure.
            */}
                        {getArray(Formation).length > 0 && (
                            <div className="bg-white rounded-lg shadow-md p-6">
                                <h2 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
                                    <svg className="w-6 h-6 text-blue-600" fill="currentColor" viewBox="0 0 20 20">
                                        <path
                                            fillRule="evenodd"
                                            d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                                            clipRule="evenodd"
                                        />
                                    </svg>
                                    Certifications
                                </h2>
                                <div className="space-y-3">
                                    {getArray(Formation).map((cert: any, index: number) => (
                                        <div key={index} className="flex items-start gap-2 break-inside-avoid-page">
                                            <svg className="w-5 h-5 text-green-600 mt-0.5 shrink-0" fill="currentColor" viewBox="0 0 20 20">
                                                <path
                                                    fillRule="evenodd"
                                                    d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                                                    clipRule="evenodd"
                                                />
                                            </svg>
                                            <div>
                                                <p className="font-medium text-gray-800 text-sm" style={getStyle(cert.nom)}>{getValue(cert.nom)}</p>
                                                {hasValue(getValue(cert.structure)) && (
                                                    <p className="text-xs text-gray-600">{getValue(cert.structure)}</p>
                                                )}
                                                <p className="text-xs text-gray-500">
                                                    {getValue(cert.dateDebut)?.slice(0, 10)} - {getValue(cert.dateFin)?.slice(0, 10)}
                                                </p>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}
                    </div>

                    {/* Right Column - Experience, Projects, Etude (Education) */}
                    <div className="col-span-2 space-y-8">

                        {/* Education Section */}
                        {getArray(Etude).length > 0 && (
                            <div className="bg-white rounded-lg shadow-md p-6">
                                <h2 className="text-2xl font-bold text-gray-800 mb-4 flex items-center gap-2">
                                    <svg className="w-6 h-6 text-blue-600" fill="currentColor" viewBox="0 0 20 20">
                                        <path d="M10.394 2.08a1 1 0 00-.788 0l-7 3a1 1 0 000 1.84L5.25 8.051a.999.999 0 01.356-.257l4-1.714a1 1 0 11.788 1.838L7.667 9.088l1.94.831a1 1 0 00.787 0l7-3a1 1 0 000-1.838l-7-3zM3.31 9.397L5 10.12v4.102a8.969 8.969 0 00-1.05-.174 1 1 0 01-.89-.89 11.115 11.115 0 01.25-3.762zM9.3 16.573A9.026 9.026 0 007 14.935v-3.957l1.818.78a3 3 0 002.364 0l5.508-2.361a11.026 11.026 0 01.25 3.762 1 1 0 01-.89.89 8.968 8.968 0 00-5.35 2.524 1 1 0 01-1.4 0zM6 18a1 1 0 001-1v-2.065a8.935 8.935 0 00-2-.712V17a1 1 0 001 1z" />
                                    </svg>
                                    Education
                                </h2>
                                <div className="space-y-4">
                                    {getArray(Etude).map((edu: any, index: number) => (
                                        <div key={index} className="border-l-4 border-blue-600 pl-4 break-inside-avoid-page">
                                            <h3 className="font-bold text-gray-800" style={getStyle(edu.diplome)}>{getValue(edu.diplome)}</h3>
                                            <p className="text-sm text-gray-600">{getValue(edu.ecole)}</p>
                                            <p className="text-xs text-gray-500">
                                                {getValue(edu.dateDebut)?.slice(0, 10)} - {getValue(edu.dateFin)?.slice(0, 10)}
                                            </p>
                                            <p className="text-sm text-gray-500 mt-1" style={getStyle(edu.description)}>{getValue(edu.description)}</p>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}

                        {/* Experience Section */}
                        {getArray(Experience).length > 0 && (
                            <div className="bg-white rounded-lg shadow-md p-6">
                                <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center gap-2">
                                    <svg className="w-7 h-7 text-blue-600" fill="currentColor" viewBox="0 0 20 20">
                                        <path
                                            fillRule="evenodd"
                                            d="M6 6V5a3 3 0 013-3h2a3 3 0 013 3v1h2a2 2 0 012 2v3.57A22.952 22.952 0 0110 13a22.95 22.95 0 01-8-1.43V8a2 2 0 012-2h2zm2-1a1 1 0 011-1h2a1 1 0 011 1v1H8V5zm1 5a1 1 0 011-1h.01a1 1 0 110 2H10a1 1 0 01-1-1z"
                                            clipRule="evenodd"
                                        />
                                        <path d="M2 13.692V16a2 2 0 002 2h12a2 2 0 002-2v-2.308A24.974 24.974 0 0110 15c-2.796 0-5.487-.46-8-1.308z" />
                                    </svg>
                                    Expérience Professionnelle
                                </h2>
                                <div className="space-y-6">
                                    {getArray(Experience).map((exp: any, index: number) => (
                                        <div key={index} className="relative pl-6 border-l-2 border-blue-200 break-inside-avoid-page">
                                            <div className="absolute -left-1.5 top-1.5 w-3 h-3 rounded-full bg-blue-600"></div>
                                            <h3 className="text-lg font-bold text-gray-800" style={getStyle(exp.poste)}>{getValue(exp.poste)}</h3>
                                            <p className="text-blue-600 font-medium text-sm mb-2">
                                                {getValue(exp.entreprise)} | {getValue(exp.dateDebut)?.slice(0, 10)} - {getValue(exp.dateFin)?.slice(0, 10)}
                                            </p>
                                            {hasValue(getValue(exp.description)) && (
                                                <p className="text-gray-700 text-sm leading-relaxed" style={getStyle(exp.description)}>{getValue(exp.description)}</p>
                                            )}
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}

                        {/* Projects Section */}
                        {getArray(Projets).length > 0 && (
                            <div className="bg-white rounded-lg shadow-md p-6">
                                <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center gap-2">
                                    <svg className="w-7 h-7 text-blue-600" fill="currentColor" viewBox="0 0 20 20">
                                        <path d="M3 4a1 1 0 011-1h12a1 1 0 011 1v2a1 1 0 01-1 1H4a1 1 0 01-1-1V4zM3 10a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H4a1 1 0 01-1-1v-6zM14 9a1 1 0 00-1 1v6a1 1 0 001 1h2a1 1 0 001-1v-6a1 1 0 00-1-1h-2z" />
                                    </svg>
                                    Projets
                                </h2>
                                <div className="grid grid-cols-1 gap-4">
                                    {getArray(Projets).map((project: any) => (
                                        <div
                                            key={v4()}
                                            className="border-2 border-gray-200 rounded-lg p-4 hover:border-blue-600 transition-colors break-inside-avoid-page"
                                        >
                                            <div className="flex justify-between items-baseline mb-2">
                                                <h3 className="font-bold text-gray-800" style={getStyle(project.titre)}>{getValue(project.titre)}</h3>
                                                {hasValue(getValue(project.lien)) && (
                                                    <a href={getValue(project.lien)} target="_blank" rel="noopener noreferrer" className="text-xs text-blue-500 underline truncate max-w-[150px]">
                                                        {getValue(project.lien)}
                                                    </a>
                                                )}
                                            </div>

                                            {hasValue(getValue(project.description)) && (
                                                <p className="text-sm text-gray-600 mb-3" style={getStyle(project.description)}>{getValue(project.description)}</p>
                                            )}

                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default GradientPro;
