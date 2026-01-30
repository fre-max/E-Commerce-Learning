import { useProfileStore } from "@/app/Candidat/Mon_Profile/_profile/_Core/useProfileStore";
import { Button } from "@/components/ui/button";
import { analyzeMatch, calculateMatchingScore, getScoreColor } from "@/lib/ai/matchingScore";
import { jobType } from "@/lib/zustand/Job_Store/Baara_Store";
import {
  AlertCircle,
  Briefcase,
  Check,
  CheckCircle,
  DollarSign,
  ExternalLink,
  MapPin,
  TrendingUp,
  X
} from "lucide-react";
import Link from "next/link";
import { useMemo } from "react";

export const JobModal = ({
  job,
  onClose,
}: {
  job: jobType | null;
  onClose: () => void;
}) => {
  const profile = useProfileStore();

  const score = useMemo(() => job ? calculateMatchingScore(job, profile) : 0, [job, profile]);
  const analysis = useMemo(() => job ? analyzeMatch(job, profile) : { strengths: [], gaps: [] }, [job, profile]);
  const scoreColor = getScoreColor(score);

  if (!job) return null;

  return (
    <div className="fixed inset-0  bg-black/20 backdrop-blur-sm z-50 flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-white rounded-2xl max-w-2xl w-full shadow-2xl my-8 overflow-hidden">
        {/* Header */}
        <div className="bg-white p-6 flex items-start justify-between">
          <div className="flex items-start gap-4 flex-1">
            <div className="text-5xl bg-linear-to-br from-blue-50 to-blue-100 w-20 h-20 rounded-xl flex items-center justify-center">
              {job.logo}
            </div>
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-1">
                <h2 className="text-2xl font-bold text-slate-900">
                  {job.title}
                </h2>
                {job.verified && (
                  <CheckCircle className="w-6 h-6 text-green-500" />
                )}
              </div>
              <p className="text-lg text-slate-600 font-medium mb-2">
                {job.company}
              </p>
              <div className="flex flex-wrap items-center gap-2">
                <span className="flex items-center gap-1 px-3 py-1 bg-slate-100 text-slate-700 rounded-full text-sm">
                  <MapPin className="w-4 h-4" />
                  {job.location}
                </span>
                <span className="px-3 py-1 bg-blue-50 text-blue-700 rounded-full text-sm font-medium">
                  {job.type}
                </span>
                {job.urgent && (
                  <span className="px-3 py-1 bg-red-100 text-red-700 rounded-full text-sm font-bold">
                    URGENT
                  </span>
                )}
              </div>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-slate-100 rounded-lg transition-colors ml-4"
          >
            <X className="w-6 h-6 text-slate-600" />
          </button>
        </div>

        {/* Compatibility Score */}
        {/* Compatibility Score */}
        {score > 0 && (
          <div className={`mx-6 mb-6 p-4 rounded-xl border ${score >= 75 ? 'bg-green-50 border-green-200' : score >= 50 ? 'bg-orange-50 border-orange-200' : 'bg-red-50 border-red-200'}`}>
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className={`p-2 rounded-lg ${score >= 75 ? 'bg-green-500' : score >= 50 ? 'bg-orange-500' : 'bg-red-500'}`}>
                  <TrendingUp className="w-6 h-6 text-white" />
                </div>
                <div>
                  <p className={`font-bold text-lg ${score >= 75 ? 'text-green-900' : score >= 50 ? 'text-orange-900' : 'text-red-900'}`}>
                    {score >= 75 ? 'Excellent match !' : score >= 50 ? 'Bonne correspondance' : 'Correspondance faible'}
                  </p>
                  <p className={`text-sm ${score >= 75 ? 'text-green-700' : score >= 50 ? 'text-orange-700' : 'text-red-700'}`}>
                    Votre profil correspond à {score}% aux critères
                  </p>
                </div>
              </div>
              <div className={`text-4xl font-bold ${score >= 75 ? 'text-green-600' : score >= 50 ? 'text-orange-600' : 'text-red-600'}`}>
                {score}%
              </div>
            </div>

            <div className="space-y-3 pl-2 border-t border-black/5 pt-3">
              {analysis.strengths.map((str, idx) => (
                <div key={idx} className="flex items-start gap-2 text-sm text-green-800">
                  <Check className="w-4 h-4 mt-0.5 text-green-600 shrink-0" />
                  <span>{str}</span>
                </div>
              ))}
              {analysis.gaps.map((gap, idx) => (
                <div key={idx} className="flex items-start gap-2 text-sm text-amber-800">
                  <AlertCircle className="w-4 h-4 mt-0.5 text-amber-600 shrink-0" />
                  <span>{gap}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Key Information Summary */}
        <div className="px-6 pb-6 grid grid-cols-2 gap-4">
          <div className="bg-slate-50 p-3 rounded-lg">
            <div className="flex items-center gap-2 text-slate-600 mb-1">
              <DollarSign className="w-4 h-4" />
              <span className="text-xs font-semibold uppercase">Salaire</span>
            </div>
            <p className="font-bold text-slate-900">{job.salary}</p>
          </div>
          <div className="bg-slate-50 p-3 rounded-lg">
            <div className="flex items-center gap-2 text-slate-600 mb-1">
              <Briefcase className="w-4 h-4" />
              <span className="text-xs font-semibold uppercase">
                Expérience
              </span>
            </div>
            <p className="font-bold text-slate-900">{job.experience}</p>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="p-6 bg-slate-50 border-t border-slate-100 flex gap-3 justify-end">
          <Button variant="outline" onClick={onClose}>
            Fermer
          </Button>
          <Button asChild className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-6 text-lg rounded-xl shadow-lg shadow-blue-500/20 flex-1">
            <Link href={`/Offres/${job.id}`}>
              Voir l'offre complète <ExternalLink className="ml-2 w-5 h-5" />
            </Link>
          </Button>
        </div>
      </div>
    </div>
  );
};
