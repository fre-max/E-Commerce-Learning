"use client";
import { jobType } from "@/app/Offres/_Offres/Type";
import { useApplicationDocumentStore } from "@/lib/zustand/ApplicationDocumentStore";
import { useApplicationStore } from "@/lib/zustand/ApplicationStore";
import { useBaaraStore } from "@/lib/zustand/Job_Store/Baara_Store";
import { DotLottieReact } from "@lottiefiles/dotlottie-react";
import { AnimatePresence, motion } from "framer-motion";
import { useParams } from "next/navigation";
import { useState } from "react";
import { useBuildDos } from "../../_Core/Dossier_store";
import Step1 from "./_Email/_Step1/Step1";
import Step2 from "./_Email/_Step2/Step2";
import Step3 from "./_Email/_Step3/Step3";
import Step4 from "./_Email/_Step4/Step4";
import { ApplicationChecklist } from "./_Email/ApplicationChecklist";
import ApplicationNavigation from "./_Email/ApplicationNavigation";
import ApplicationStepIndicator from "./_Email/ApplicationStepIndicator";
import { BlockingIssuesModal, Issue } from "./_Email/BlockingIssuesModal";


export default function ApplicationOnboardingPage({
}: {
  }) {

  const { Baara } = useBaaraStore();

  const param = useParams();
  const jobId = Number(param.Job);

  const job = Baara.find((j: jobType) => j.id === jobId);


  const [step, setStep] = useState<number>(1);
  const { setJobId } = useApplicationStore();
  const { Doc, setIsProcessing } = useBuildDos();
  const { getApplicationDocuments } = useApplicationDocumentStore();

  const [isBlockingModalOpen, setIsBlockingModalOpen] = useState(false);
  const [validationIssues, setValidationIssues] = useState<Issue[]>([]);

  // Initialize jobId


  // Auto-save simulation
  // useEffect(() => {
  //   const timer = setTimeout(() => {
  //     setIsSaving(true);
  //     setTimeout(() => setIsSaving(false), 1000);
  //   }, 30000);

  //   return () => clearTimeout(timer);
  // }, [step]);

  const validateStep = (currentStep: number): Issue[] => {
    const issues: Issue[] = [];

    if (currentStep === 1) {
      // Validate CV
      if (!Doc.cv) {
        issues.push({
          id: 'cv-missing',
          title: 'CV Manquant',
          description: 'Vous devez sélectionner ou importer un CV pour continuer.',
          severity: 'error',
          actionLabel: 'Sélectionner un CV',
          onAction: () => { } // Just close modal, user is on step 1
        });
      }
    }

    if (currentStep === 2) {
      // Validate Letter (Optional usually, but warn if missing potentially?)
      // For now, let's assume it's optional unless specified.
    }

    if (currentStep === 3) {
      // Validate Documents
      const uploaded = getApplicationDocuments(jobId);
      const required = job?.required || []; // If defined in job

      // Simple check: if job has required list, check if all types are present
      // Note: simplistic check logic for now
      // required.forEach(req => {
      //    if (!uploaded.find(u => u.documentType === req.Type)) {
      //        issues.push({ ... })
      //    }
      // })

      // If we rely on generic "at least one document if required exists" or just trust the user?
      // Let's at least checking if "CV" matches the one selected in Step 1?
      // Actually Step 3 uploads *additional* docs.
      // Let's just warn if 0 docs uploaded but job has requirements?
      if (job?.required && job.required.length > 0 && uploaded.length < job.required.length) {
        issues.push({
          id: 'docs-incomplete',
          title: 'Documents manquants',
          description: `Il semble vous manquer des documents requis (${uploaded.length}/${job.required.length}).`,
          severity: 'warning', // Warning only, maybe they want to skip
          actionLabel: 'Voir les requis',
          onAction: () => { }
        });
      }
    }

    return issues;
  };

  const handleNext = () => {
    if (step < 4) {
      const issues = validateStep(step);
      if (issues.length > 0) {
        setValidationIssues(issues);
        setIsBlockingModalOpen(true);
        // Only stop if errors exist. If only warnings, we allow proceed via modal button.
        if (!issues.some(i => i.severity === 'error')) {
          // We show modal anyway to warn
        }
      } else {
        setStep(step + 1);
      }
    }
  };

  const handlePrevious = () => {
    if (step > 1) setStep(step - 1);
  };
  // console.log(jobId);

  return (
    <div className="min-h-screen bg-linear-to-br from-blue-50 via-white relative to-green-50">
      {/* Save Indicator */}
      {/* <AnimatePresence>
        {isSaving && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed top-4 right-4 z-50 bg-white shadow-lg rounded-lg px-4 py-2 flex items-center gap-2"
          >
            <Save className="w-4 h-4 text-green-600 animate-pulse" />
            <span className="text-sm text-gray-700">Sauvegarde...</span>
          </motion.div>
        )}
      </AnimatePresence> */}

      {/* Step Indicator */}
      <ApplicationStepIndicator currentStep={step} />

      {/* Main Content */}
      <div className="max-w-6xl mx-auto px-2 sm:px-4 pb-8">
        <AnimatePresence mode="wait">
          <motion.div
            key={step}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
            className="bg-white rounded-xl sm:rounded-2xl shadow-xl p-4 sm:p-8 mb-4 sm:mb-6 min-h-[400px] sm:min-h-[500px]"
          >
            {/* {job?.required?.find((item) => item.Type === "CV") && */ step === 1 && <Step1 />}
            {/* {job?.required?.find((item) => item.Type === "Lettre de motivation") && */ step === 2 && <Step2 />}
            {step === 3 && <Step3 Job_ID={param.Job as string} />}
            {step === 4 && <Step4 />}
          </motion.div>
        </AnimatePresence>

        {/* Navigation */}
        <ApplicationNavigation
          currentStep={step}
          totalSteps={4}
          onNext={handleNext}
          onPrevious={handlePrevious}
        />
      </div>

      {/* Fullscreen Lottie Animation */}
      <AnimatePresence>
        {Doc.isProcessing && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-blue-50/80 backdrop-blur-md z-999 flex items-center justify-center p-4"
          >
            <div className="w-full max-w-lg aspect-square">
              <DotLottieReact
                src="/lotties/Folder_Processing.lottie"
                autoplay
                speed={0.5}
                segment={[0, 40]}
                dotLottieRefCallback={(dotLottie) => {
                  dotLottie &&
                    dotLottie.addEventListener("complete", () => {
                      setIsProcessing(false);
                    });
                }}
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Real-time Checklist */}
      <ApplicationChecklist jobId={jobId} />

      {/* Blocking Issues Modal */}
      <BlockingIssuesModal
        isOpen={isBlockingModalOpen}
        onClose={() => setIsBlockingModalOpen(false)}
        issues={validationIssues}
        onProceedAnyway={() => {
          setIsBlockingModalOpen(false);
          setStep(step + 1);
        }}
      />
    </div>
  );
}

