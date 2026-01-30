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

export default function TerminalDev() {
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

    const { Personal_Info, Etude, Experience, Projets, Skills, Langues, CentresInteret } = data;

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
        <div className="w-[210mm] h-[297mm] bg-[#1a1a1a] border-2 border-[#00ff00] shadow-[0_0_40px_rgba(0,255,0,0.3)] flex flex-col overflow-hidden">
            {/* Terminal Header */}
            <div className="bg-[#0d0d0d] px-5 py-3 border-b-2 border-[#00ff00] flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-[#ff0000] border border-[#ff0000]"></div>
                <div className="w-3 h-3 rounded-full bg-[#ffff00] border border-[#ffff00]"></div>
                <div className="w-3 h-3 rounded-full bg-[#00ff00] border border-[#00ff00]"></div>
                <span className="ml-4 text-[#00ff00] text-xs uppercase tracking-widest">
                    {getValue(Personal_Info?.nom || "user")}_{getValue(Personal_Info?.prenom || "name")}_CV.sh
                </span>
            </div>

            {/* Terminal Content */}
            <div className="flex-1 grid grid-cols-[300px_1fr]">
                {/* Sidebar */}
                <div className="bg-[#0d0d0d] p-8 border-r-2 border-[#003300]">
                    {/* Profile Photo alternative for Terminal */}
                    <div className="text-center mb-8 pb-6 border-b border-dashed border-[#003300]">
                        <div className="w-28 h-28 bg-[#1a1a1a] border-2 border-[#00ff00] rounded-full mx-auto mb-4 overflow-hidden flex items-center justify-center shadow-[0_0_20px_rgba(0,255,0,0.3)] shrink-0">
                            {getValue(Personal_Info?.photoProfil) ? (
                                <img src={getValue(Personal_Info?.photoProfil)} alt="Avatar" className="w-full h-full object-cover grayscale brightness-125 contrast-125 hover:grayscale-0 transition-all duration-500" />
                            ) : (
                                <span className="text-5xl">👨‍💻</span>
                            )}
                        </div>
                        <div className="text-[#00ff00] text-lg font-bold mb-1 [text-shadow:0_0_10px_rgba(0,255,0,0.5)]">
                            {getValue(Personal_Info?.nom)} {getValue(Personal_Info?.prenom)}
                        </div>
                        <div className="text-[#00ff00] text-xs opacity-80 uppercase tracking-tighter" style={getStyle(Personal_Info?.profession)}>
                            {getValue(Personal_Info?.profession)}
                        </div>
                    </div>

                    {/* Contact Info */}
                    <div className="mb-8">
                        <div className="text-[#00ff00] text-xs font-bold mb-3 [text-shadow:0_0_5px_rgba(0,255,0,0.5)]">
                            $ cat contact.info
                        </div>
                        <div className="space-y-2 text-[10px]">
                            <div className="text-[#00ff00] opacity-80 overflow-hidden text-ellipsis">
                                <span className="opacity-50">{">"}</span> email: <span style={getStyle(Personal_Info?.email)}>{getValue(Personal_Info?.email)}</span>
                            </div>
                            <div className="text-[#00ff00] opacity-80">
                                <span className="opacity-50">{">"}</span> phone: <span style={getStyle(Personal_Info?.telephone)}>{getValue(Personal_Info?.telephone)}</span>
                            </div>
                            <div className="text-[#00ff00] opacity-80">
                                <span className="opacity-50">{">"}</span> address: <span style={getStyle(Personal_Info?.adresse)}>{getValue(Personal_Info?.adresse)}</span>
                            </div>
                        </div>
                    </div>

                    {/* Tech Stack */}
                    <div className="mb-8">
                        <div className="text-[#00ff00] text-xs font-bold mb-3 [text-shadow:0_0_5px_rgba(0,255,0,0.5)]">
                            $ ls tech.stack/
                        </div>
                        <div className="space-y-1 text-[10px]">
                            {getArray(Skills).map((skill: any) => (
                                <div key={v4()} className="text-[#00ff00] opacity-80">
                                    <span className="opacity-50">{">"}</span> {skill.text?.value || skill.text}
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Languages */}
                    <div className="mb-8">
                        <div className="text-[#00ff00] text-xs font-bold mb-3 [text-shadow:0_0_5px_rgba(0,255,0,0.5)]">
                            $ cat languages.json
                        </div>
                        <div className="space-y-1 text-[10px]">
                            {getArray(Langues).map((lang: any) => (
                                <div key={v4()} className="text-[#00ff00] opacity-80">
                                    <span className="opacity-50">{"{"}</span>
                                    <span className="mx-1">"{(lang.text?.value || lang.text)}":</span>
                                    <span className="text-[#ffff00]">
                                        "{getValue(lang.niveau) || "Mastered"}"
                                    </span>
                                    <span className="opacity-50">{"}"}</span>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Interests */}
                    <div>
                        <div className="text-[#00ff00] text-xs font-bold mb-3 [text-shadow:0_0_5px_rgba(0,255,0,0.5)]">
                            $ echo $INTERESTS
                        </div>
                        <div className="flex flex-wrap gap-2">
                            {getArray(CentresInteret).map((interest: any) => (
                                <span
                                    key={v4()}
                                    className="bg-[#003300] text-[#00ff00] px-2 py-0.5 text-[9px] border border-[#00ff00]/30 rounded"
                                >
                                    #{interest.text?.value || interest.text}
                                </span>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Main Content */}
                <div className="bg-[#1a1a1a] p-8 flex flex-col gap-8">
                    {/* About */}
                    <section>
                        <div className="text-[#00ff00] text-sm font-bold mb-4 [text-shadow:0_0_10px_rgba(0,255,0,0.5)] flex items-center gap-2">
                            <span className="animate-pulse opacity-70">➜</span> $ cat README.md
                        </div>
                        <div className="bg-[#0d0d0d] border border-[#00ff00]/20 p-4 text-[#00ff00] text-xs opacity-80 leading-relaxed italic" style={getStyle(Personal_Info?.description)}>
                            <span className="opacity-50 mr-2"># Profiler:</span>
                            {getValue(Personal_Info?.description)}
                        </div>
                    </section>

                    {/* Experience Log */}
                    <section>
                        <div className="text-[#00ff00] text-sm font-bold mb-4 [text-shadow:0_0_10px_rgba(0,255,0,0.5)]">
                            $ tail -f experience.log
                        </div>
                        <div className="space-y-4">
                            {getArray(Experience).map((exp: any, index: number) => (
                                <div
                                    key={v4()}
                                    className="bg-[#0d0d0d] border-l-2 border-[#00ff00] p-4 group hover:bg-[#111111] transition-colors break-inside-avoid-page"
                                >
                                    <div className="flex justify-between items-start mb-2">
                                        <div>
                                            <div className="text-[#00ff00] font-bold text-xs" style={getStyle(exp.poste)}>
                                                <span className="opacity-50 mr-2">[{index + 1}]</span> {getValue(exp.poste)}
                                            </div>
                                            <div className="text-[#00ff00]/60 text-[10px] mt-1 uppercase tracking-tight">
                                                @ {getValue(exp.entreprise)}
                                            </div>
                                        </div>
                                        <div className="text-[#00ff00]/40 text-[9px] font-bold whitespace-nowrap ml-4">
                                            {getValue(exp.dateDebut)?.slice(0, 7)} -- {getValue(exp.dateFin)?.slice(0, 7) || "PRESENT"}
                                        </div>
                                    </div>
                                    <div className="text-[#00ff00]/80 text-[10px] mt-2 leading-relaxed" style={getStyle(exp.description)}>
                                        <span className="opacity-30 mr-2">//</span> {getValue(exp.description)}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </section>

                    {/* Projects */}
                    {getArray(Projets).length > 0 && (
                        <section>
                            <div className="text-[#00ff00] text-sm font-bold mb-4 [text-shadow:0_0_10px_rgba(0,255,0,0.5)]">
                                $ ls projects.json --long
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                {getArray(Projets).map((project: any) => (
                                    <div
                                        key={v4()}
                                        className="bg-[#0d0d0d] border border-[#003300] p-4 group hover:border-[#00ff00]/40 transition-colors break-inside-avoid-page"
                                    >
                                        <div className="text-[#00ff00] font-bold text-xs mb-2 flex items-center justify-between">
                                            <span style={getStyle(project.titre)}>
                                                <span className="opacity-50">{"{"}</span> {getValue(project.titre)} <span className="opacity-50">{"}"}</span>
                                            </span>
                                            <div className="w-2 h-2 rounded-full bg-[#00ff00]/30 group-hover:bg-[#00ff00] animate-pulse"></div>
                                        </div>
                                        <div className="text-[#00ff00]/70 text-[10px] leading-relaxed italic" style={getStyle(project.description)}>
                                            {getValue(project.description)}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </section>
                    )}

                    {/* Education Database */}
                    <section>
                        <div className="text-[#00ff00] text-sm font-bold mb-4 [text-shadow:0_0_10px_rgba(0,255,0,0.5)]">
                            $ SELECT * FROM education.db;
                        </div>
                        <div className="space-y-3">
                            {getArray(Etude).map((edu: any) => (
                                <div
                                    key={v4()}
                                    className="bg-[#0d0d0d] border border-[#003300] p-4 flex justify-between items-center group hover:bg-[#111111] break-inside-avoid-page"
                                >
                                    <div>
                                        <div className="text-[#00ff00] font-bold text-xs" style={getStyle(edu.diplome)}>
                                            {getValue(edu.diplome)}
                                        </div>
                                        <div className="text-[#00ff00]/60 text-[10px] mt-0.5 uppercase">
                                            {getValue(edu.ecole)}
                                        </div>
                                    </div>
                                    <div className="text-[#00ff00]/40 text-[10px] font-bold">
                                        {getValue(edu.dateDebut)?.slice(0, 4)} - {getValue(edu.dateFin)?.slice(0, 4)}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </section>

                    {/* Terminal Prompt Footer */}
                    <div className="mt-auto text-[#00ff00] text-sm pt-8">
                        <div className="flex items-center gap-2">
                            <span className="opacity-70 text-blue-500 font-bold hover:text-blue-400 transition-colors cursor-pointer">faso-bara@linux:~/cv$</span>
                            <span className="animate-[pulse_1s_infinite] w-2 h-5 bg-[#00ff00]"></span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
