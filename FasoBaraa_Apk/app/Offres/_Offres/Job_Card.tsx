import { useProfileStore } from "@/app/Candidat/Mon_Profile/_profile/_Core/useProfileStore";
import { calculateMatchingScore, getScoreColor } from "@/lib/ai/matchingScore";
import { cn } from "@/lib/utils/utils";
import { useApplicationStore } from "@/lib/zustand/ApplicationStore";
import {
  Briefcase,
  Calendar,
  CheckCircle,
  Clock,
  DollarSign,
  Globe,
  Heart,
  MapPin,
  TrendingUp,
  Users
} from "lucide-react";
import { useMemo } from "react";
import { jobType } from "./Type";
export const JobCard = ({
  job,
  className,
}: {
  job: jobType;
  className?: string;
}) => {
  const { setOffrejobOpen, setOffreModalState } = useApplicationStore();
  const profile = useProfileStore();

  const score = useMemo(() => calculateMatchingScore(job, profile), [job, profile]);
  const scoreColor = getScoreColor(score);

  return (<div
    onClick={() => { setOffrejobOpen(job); setOffreModalState(true) }}
    className={cn(
      "bg-white border border-slate-200 rounded-xl p-5 hover:shadow-xl hover:border-blue-300 transition-all cursor-pointer group relative",
      className
    )}
  >
    {/* {job.sponsored && (
      <div className="absolute -top-2 -right-2 bg-gradient-to-r from-yellow-400 to-orange-400 text-white text-xs font-bold px-3 py-1 rounded-full shadow-lg">
        ⭐ SPONSORISÉ
      </div>
    )} */}

    <div className="flex items-start gap-3 sm:gap-4">
      <div className="flex-1 px-0.5 sm:px-1 min-w-0 ">
        <div className="flex gap-3 sm:gap-4">
          <div className="text-2xl sm:text-4xl bg-linear-to-br from-blue-50 to-blue-100 w-12 h-12 sm:w-16 sm:h-16 rounded-lg sm:rounded-xl flex items-center justify-center shrink-0 group-hover:scale-105 sm:group-hover:scale-110 transition-transform">
            {job.logo}
          </div>
          <div className="flex items-start justify-between mb-2 flex-1 min-w-0">
            <div className="flex-1 min-w-0 pr-2">
              <div className="flex flex-wrap items-center gap-1.5 sm:gap-2 mb-1">
                <h3 className="text-base sm:text-lg font-bold text-slate-900 group-hover:text-blue-600 transition-colors truncate">
                  {job.title}
                </h3>
                {job.verified && (
                  <CheckCircle className="w-4 h-4 sm:w-5 sm:h-5 text-green-500 shrink-0" />
                )}
                {(job as any).isCustom && (
                  <span className="bg-linear-to-r from-purple-600 to-pink-600 text-white text-[9px] sm:text-xs font-black px-2 py-0.5 sm:px-3 sm:py-1 rounded-full whitespace-nowrap">
                    PERSO
                  </span>
                )}
                {job.urgent && (
                  <span className="bg-red-100 text-red-700 text-[9px] sm:text-xs font-black px-1.5 py-0.5 sm:px-2 sm:py-1 rounded">
                    URGENT
                  </span>
                )}
              </div>
              <p className="text-xs sm:text-slate-600 font-medium truncate">{job.company}</p>
            </div>

            <div className="flex items-center gap-1 sm:gap-2 shrink-0">
              <button
                className="p-1.5 sm:p-2 bg-slate-50 text-slate-400 rounded-lg hover:bg-red-50 hover:text-red-500 transition-colors"
                onClick={(e) => e.stopPropagation()}
              >
                <Heart className="w-4 h-4 sm:w-5 sm:h-5" />
              </button>
            </div>
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-2 sm:gap-3 mb-3">
          <span className="flex items-center gap-1 text-[11px] sm:text-sm text-slate-600 font-medium">
            <MapPin className="w-3.5 h-3.5" />
            {job.location}
          </span>
          <span className="flex items-center gap-1 px-2.5 py-1 bg-blue-50 text-blue-700 rounded-full text-[11px] sm:text-xs font-bold uppercase tracking-tight">
            <Briefcase className="w-3.5 h-3.5" />
            {job.type}
          </span>
          <span className="flex items-center gap-1 px-2.5 py-1 bg-green-50 text-green-700 rounded-full text-[11px] sm:text-xs font-bold uppercase tracking-tight">
            <DollarSign className="w-3.5 h-3.5" />
            {job.salary}
          </span>
          {job.remote !== "Sur site" && (
            <span className="flex items-center gap-1 px-2.5 py-1 bg-purple-50 text-purple-700 rounded-full text-[11px] sm:text-xs font-bold uppercase tracking-tight">
              <Globe className="w-3.5 h-3.5" />
              {job.remote}
            </span>
          )}
        </div>

        <p className="text-slate-600 text-sm mb-3 line-clamp-2">
          {job.description}
        </p>

        <div className="flex flex-wrap gap-2 mb-3">
          {job &&
            job.skills?.slice(0, 4).map((skill, idx) => (
              <span
                key={idx}
                className="px-3 py-1 bg-slate-100 text-slate-700 rounded-lg text-xs font-medium"
              >
                {skill}
              </span>
            ))}
          {job?.skills && job.skills.length > 4 && (
            <span className="px-3 py-1 bg-slate-100 text-slate-700 rounded-lg text-xs font-medium">
              +{job.skills?.length - 4}
            </span>
          )}
        </div>

        <div className="flex flex-col xs:flex-row items-stretch xs:items-center justify-between pt-3 border-t border-slate-100 gap-3">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-2 text-[10px] sm:text-xs text-slate-500 font-bold uppercase tracking-tight">
            <span className="flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5 text-blue-500" />
              {job.published}
            </span>
            <span className="flex items-center gap-1.5">
              <Users className="w-3.5 h-3.5 text-blue-500" />
              {job.applicants} post.
            </span>
            <span className="flex items-center gap-1.5 text-orange-600">
              <Calendar className="w-3.5 h-3.5" />
              {job.deadline}
            </span>
          </div>

          {/* Score de compatibilité dynamique */}
          {score > 0 && (
            <div className={`flex items-center justify-center gap-2 px-3 py-1.5 rounded-lg border shadow-sm ${scoreColor}`}>
              <TrendingUp className="w-3.5 h-3.5" />
              <span className="text-[11px] sm:text-xs font-black uppercase tracking-tight">
                {score}% Compatible
              </span>
            </div>
          )}
        </div>
      </div>
    </div>
  </div>
  )

}
