import { Zap } from "lucide-react";

export default function AlertAddCard() {
  return (
    <div className="mt-6 bg-gradient-to-br from-blue-50 to-indigo-50 rounded-lg p-4 border border-blue-200">
      <Zap className="w-8 h-8 text-blue-600 mb-2" />
      <h4 className="font-semibold text-slate-900 mb-1">Créer une alerte</h4>
      <p className="text-xs text-slate-600 mb-3">
        Recevez les nouvelles offres par email
      </p>
      <button className="w-full bg-blue-600 text-white text-sm py-2 rounded-lg hover:bg-blue-700 transition-colors font-medium">
        Créer une alerte
      </button>
    </div>
  );
}
