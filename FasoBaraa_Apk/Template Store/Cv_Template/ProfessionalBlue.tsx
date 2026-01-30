/* eslint-disable @next/next/no-img-element */
import { useCVData } from "@/lib/zustand/CV/useCVData";
import { Star } from "lucide-react";
import { v4 } from "uuid";

export default function ProfessionalBlue() {
  const {
    Personal_Info, Etude, Experience, Formation, Projets, Skills, Langues, CentresInteret,
    activeHighlight, sectionsModifiability, isPreConfigMode
  } = useCVData();

  // Helper to safely get string value whether it's {value: string} or string or null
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

  // Helper to get style object from a field with style property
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

  const getModifiableClass = (id: string) => {
    // On n'affiche l'indicateur que si on est en mode pré-configuré
    // et que le champ est marqué comme variable.
    if (!isPreConfigMode || !sectionsModifiability[id]) return "";
    return "border-2 border-dashed border-sky-400/30 rounded-xl transition-all duration-300 hover:border-sky-400/60";
  };

  const getHighlightClass = (id: string) => {
    return activeHighlight === id
      ? "ring-4 ring-sky-500/40 ring-offset-4 bg-sky-50/20 transition-all duration-500 rounded-lg scale-[1.01]"
      : "transition-all duration-300";
  };


  return (
    <div className="w-[210mm] h-[297mm] bg-white shadow-lg flex flex-row overflow-hidden">
      {/* Left Column - Blue Section */}
      <div className="bg-sky-400 text-white p-8 self-stretch w-[35%] shrink-0 flex flex-col gap-6">
        {/* Profile Image & Personal Info */}
        <div className={`p-2 ${getHighlightClass('personal')} ${getModifiableClass('personal')}`}>
          {/* Profile Image */}
          <div className="mb-8">
            <div className="bg-white p-2">
              <img
                src={getValue(Personal_Info?.photoProfil) || "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400&h=400&fit=crop"}
                alt="Profile"
                className="w-full h-64 object-cover"
              />
            </div>
          </div>

          {/* Profil Section */}
          <div className="w-full h-fit ">
            <h2 className="text-2xl font-bold mb-4 border-b-2 border-white pb-2">
              PROFIL
            </h2>

            <div className="space-y-4 text-sm">
              {hasValue(getValue(Personal_Info?.adresse)) && (
                <div>
                  <h3 className="font-bold mb-1">ADRESSE</h3>
                  <p style={getStyle(Personal_Info?.adresse)}>{getValue(Personal_Info?.adresse)}</p>
                </div>
              )}

              {hasValue(getValue(Personal_Info?.email)) && (
                <div>
                  <h3 className="font-bold mb-1">E-MAIL</h3>
                  <p style={getStyle(Personal_Info?.email)}>{getValue(Personal_Info?.email)}</p>
                </div>
              )}

              {hasValue(getValue(Personal_Info?.telephone)) && (
                <div>
                  <h3 className="font-bold mb-1">TELEPHONE</h3>
                  <p style={getStyle(Personal_Info?.telephone)}>{getValue(Personal_Info?.telephone)}</p>
                </div>
              )}

              {hasValue(getValue(Personal_Info?.age)) && (
                <div>
                  <h3 className="font-bold mb-1">AGE</h3>
                  <p>{getValue(Personal_Info?.age)}</p>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Compétences */}
        {getArray(Skills).length > 0 && (
          <div className={`p-4 ${getHighlightClass('skills')} ${getModifiableClass('skills')}`}>
            <h2 className="text-2xl font-bold mb-4 border-b-2 border-white pb-2">
              COMPÉTENCES
            </h2>
            <ul className="space-y-2 text-sm">
              {getArray(Skills).map((item: any) => (
                <li key={v4()}>- {item.text?.value || item.text}</li>
              ))}
            </ul>
          </div>
        )}

        {/* Langues */}
        {getArray(Langues).length > 0 && (
          <div className={`p-4 ${getHighlightClass('languages')} ${getModifiableClass('languages')}`}>
            <h2 className="text-2xl font-bold mb-4 border-b-2 border-white pb-2">
              LANGUES
            </h2>
            <div className="space-y-2 text-sm">
              {getArray(Langues).map((item: any) => (
                <div key={v4()} className="flex items-center  gap-2">
                  <p>{item.text?.value || item.text}</p>
                  <div className="flex gap-1 mt-1">
                    {[...Array(item.rate || 0)].map((_, i) => (
                      <Star
                        key={v4()}
                        className=" w-4 h-4 fill-yellow-400"
                      ></Star>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Centres D'interets */}
        {getArray(CentresInteret).length > 0 && (
          <div className={`p-4 ${getHighlightClass('interests')} ${getModifiableClass('interests')}`}>
            <h2 className="text-2xl font-bold mb-4 border-b-2 border-white pb-2">
              CENTRES D'INTÉRÊTS
            </h2>
            <ul className="space-y-2 text-sm">
              {getArray(CentresInteret).map((item: any) => (
                <li key={v4()}>- {item.text?.value || item.text}</li>
              ))}
            </ul>
          </div>
        )}
      </div>

      {/* Right Column - White Section */}
      <div className="w-full  p-4 pt-7 overflow-y-auto">
        {/* Header (Linked to personal) */}
        <div className={`mb-8 p-4 ${getHighlightClass('personal')} ${getModifiableClass('personal')}`}>
          <h1 className="text-4xl font-bold text-gray-900 mb-2">
            <span style={getStyle(Personal_Info?.nom)}>{getValue(Personal_Info?.nom)}</span> <span style={getStyle(Personal_Info?.prenom)}>{getValue(Personal_Info?.prenom)}</span>
          </h1>
          <h2 className="text-xl text-gray-700 mb-6" style={getStyle(Personal_Info?.profession)}>
            {getValue(Personal_Info?.profession)}
          </h2>
          <p className="text-sm text-gray-600 leading-relaxed" style={getStyle(Personal_Info?.description)}>
            {getValue(Personal_Info?.description)}
          </p>
        </div>

        {/* DIPLOMES PROFESSIONNELLES */}
        {getArray(Etude).some((exp: any) => hasValue(getValue(exp.diplome))) && (
          <div className={`w-full h-fit mb-4 p-4 ${getHighlightClass('education')} ${getModifiableClass('etude')}`}>
            <h2 className="text-xl font-bold text-sky-500 mb-6 border-b-2 border-sky-500 pb-2">
              DIPLÔMES
            </h2>
            <div className="">
              {getArray(Etude).map((exp: any, index: number) => (
                <div key={index} className="flex flex-col gap-1 mb-4">
                  <div className="w-full flex flex-col gap-2">
                    <h3 className="font-bold w-full text-gray-900" style={getStyle(exp.diplome)}>
                      {getValue(exp.diplome)}
                    </h3>
                    <p className="text-sm w-full text-gray-600 whitespace-pre-line">
                      {getValue(exp.ecole)} | {getValue(exp.dateDebut)?.slice(0, 10)} - {getValue(exp.dateFin)?.slice(0, 10)}
                    </p>
                    <p className="text-sm text-gray-500" style={getStyle(exp.description)}>{getValue(exp.description)}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/*  Experiences PROFESSIONNELLES */}
        {getArray(Experience).some((form: any) => hasValue(getValue(form.poste))) && (
          <div className={`w-full h-fit mb-4 p-4 ${getHighlightClass('experience')} ${getModifiableClass('experience')}`}>
            <h2 className="text-xl font-bold text-sky-500 mb-6 border-b-2 border-sky-500 pb-2">
              EXPÉRIENCE
            </h2>
            <div className="space-y-6">
              {getArray(Experience).map((form: any, index: number) => (
                <div key={index} className="flex gap-6">
                  <div className="shrink-0 w-24">
                    <p className="text-xs text-gray-600">
                      {getValue(form.dateDebut)?.slice(0, 10)} - {getValue(form.dateFin)?.slice(0, 10)}
                    </p>
                  </div>
                  <div className="flex-1">
                    <h3 className="font-bold text-gray-900" style={getStyle(form.poste)}>{getValue(form.poste)}</h3>
                    <p className="text-sm text-gray-500 mb-1">
                      {getValue(form.entreprise)}
                    </p>
                    <p className="text-sm text-gray-600" style={getStyle(form.description)}>{getValue(form.description)}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Projets */}
        {getArray(Projets).some((proj: any) => hasValue(getValue(proj.titre))) && (
          <div className={`w-full h-fit mb-4 p-4 ${getHighlightClass('projects')} ${getModifiableClass('projets')}`}>
            <h2 className="text-xl font-bold text-sky-500 mb-6 border-b-2 border-sky-500 pb-2">
              PROJETS
            </h2>
            <div className="space-y-6">
              {getArray(Projets).map((proj: any, index: number) => (
                <div key={index} className="flex flex-col">
                  <div className="flex justify-between items-baseline">
                    <h3 className="font-bold text-gray-900" style={getStyle(proj.titre)}>{getValue(proj.titre)}</h3>
                    {hasValue(getValue(proj.lien)) && (
                      <a href={getValue(proj.lien)} className="text-xs text-blue-500 underline">{getValue(proj.lien)}</a>
                    )}
                  </div>
                  <p className="text-sm text-gray-600" style={getStyle(proj.description)}>{getValue(proj.description)}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Formations */}
        {getArray(Formation).some((form: any) => hasValue(getValue(form.nom))) && (
          <div className={`w-full h-fit mb-4 p-4 ${getHighlightClass('training')} ${getModifiableClass('formation')}`}>
            <h2 className="text-xl font-bold text-sky-500 mb-6 border-b-2 border-sky-500 pb-2">
              FORMATIONS & CERTIFICATIONS
            </h2>
            <div className="space-y-6">
              {getArray(Formation).map((form: any, index: number) => (
                <div key={index} className="flex gap-6">
                  <div className="shrink-0 w-24">
                    <p className="text-xs text-gray-600">
                      {getValue(form.dateDebut)?.slice(0, 10)} - {getValue(form.dateFin)?.slice(0, 10)}
                    </p>
                  </div>
                  <div className="flex-1">
                    <h3 className="font-bold text-gray-900" style={getStyle(form.nom)}>{getValue(form.nom)}</h3>
                    <p className="text-sm text-gray-500 mb-1">
                      {getValue(form.structure)}
                    </p>
                    <p className="text-sm text-gray-600" style={getStyle(form.description)}>{getValue(form.description)}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
