import { Download, Edit2, Eye, File, FileText, Trash2 } from "lucide-react";

type info = {
  id: number;
  name: string;
  type: string;
  size: string;
  date: string;
  verified: boolean;
  expiry?: string;
};

export default function Doc_card({
  doc,
  viewMode,
  setter,
}: {
  doc?: info;
  viewMode: "Desktop" | "Mobile";
  setter: () => void;
}) {
  if (!doc)
    return (
      <div
        onClick={setter}
        className="w-full flex group border p-4 flex gap-2 items-start border-slate-200 rounded-lg text-xl   hover:shadow-lg text-center hover:border-blue-300 transition-all cursor-pointer bg-white"
      >
        <div className="bg-gradient-to-br from-blue-50 to-blue-100 p-3 w-15 h-full rounded-lg">
          <FileText className="w-7 h-7 text-gray-400 mr-3" />

          {/* <File className="w-8 h-8 text-blue-600" /> */}
        </div>
        <div className=" flex flex-col justify-items-start items-start">
          <div className="text-gray-400 flex gap-4">
            <h5>Cliquer pour selectionné ou Importé un document</h5>
          </div>
        </div>
      </div>
    );

  return (
    <>
      {viewMode === "Desktop" ? (
        <div
          key={doc.id}
          className="group border border-slate-200 rounded-lg p-4 hover:shadow-lg hover:border-blue-300 transition-all cursor-pointer bg-white"
        >
          <div className="flex items-start justify-between mb-3">
            <div className="bg-gradient-to-br from-blue-50 to-blue-100 p-3 rounded-lg">
              <File className="w-8 h-8 text-blue-600" />
            </div>
            {/* {doc.verified ? (
              <CheckCircle className="w-5 h-5 text-green-500" />
            ) : (
              <AlertCircle className="w-5 h-5 text-amber-500" />
            )} */}
          </div>

          <h4 className="font-semibold text-slate-900 mb-1 text-sm line-clamp-2 group-hover:text-blue-600 transition-colors">
            {doc.name}
          </h4>

          <div className="flex items-center gap-2 text-xs text-slate-500 mb-3">
            <span className="px-2 py-0.5 bg-slate-100 rounded">{doc.type}</span>
            <span>•</span>
            <span>{doc.size}</span>
          </div>

          {doc.expiry && (
            <div className="mb-3 px-2 py-1 bg-amber-50 border border-amber-200 rounded text-xs text-amber-700">
              Expire: {new Date(doc.expiry).toLocaleDateString("fr-FR")}
            </div>
          )}

          <div className="text-xs text-slate-500 mb-3">
            Ajouté le {doc.date}
          </div>

          <div className="flex gap-1 opacity-0 group-hover:opacity-100  transition-opacity">
            <button className="flex-1 py-2 px-2 bg-blue-50 text-blue-600 rounded hover:bg-blue-100 transition-colors text-xs font-medium flex items-center justify-center gap-1">
              <Eye className="w-3 h-3" />
              Voir
            </button>
            <button className="py-2 px-2 bg-slate-50 text-slate-600 rounded hover:bg-slate-100 transition-colors">
              <Download className="w-3 h-3" />
            </button>
            <button className="py-2 px-2 bg-slate-50 text-slate-600 rounded hover:bg-slate-100 transition-colors">
              <Edit2 className="w-3 h-3" />
            </button>
            <button className="py-2 px-2 bg-red-50 text-red-600 rounded hover:bg-red-100 transition-colors">
              <Trash2 className="w-3 h-3" />
            </button>
          </div>
        </div>
      ) : (
        <div
          key={doc.id}
          className="flex items-center justify-between p-4 border border-slate-200 rounded-lg hover:bg-slate-50 hover:border-blue-300 transition-all cursor-pointer group"
        >
          <div className="flex items-center gap-4 flex-1">
            <div className="bg-gradient-to-br from-blue-50 to-blue-100 p-2 rounded-lg">
              <File className="w-6 h-6 text-blue-600" />
            </div>
            <div className="flex-1">
              <h4 className="font-semibold text-slate-900 group-hover:text-blue-600 transition-colors">
                {doc.name}
              </h4>
              <div className="flex items-center gap-3 text-xs text-slate-500 mt-1">
                <span className="px-2 py-0.5 bg-slate-100 rounded">
                  {doc.type}
                </span>
                <span>{doc.size}</span>
                <span>•</span>
                <span>{doc.date}</span>
                {doc.expiry && (
                  <>
                    <span>•</span>
                    <span className="text-amber-600">
                      Expire: {new Date(doc.expiry).toLocaleDateString("fr-FR")}
                    </span>
                  </>
                )}
              </div>
            </div>
            {/* {doc.verified ? (
              <CheckCircle className="w-5 h-5 text-green-500" />
            ) : (
              <AlertCircle className="w-5 h-5 text-amber-500" />
            )} */}
          </div>
          <div className="flex gap-2  transition-opacity ml-4">
            <button className="p-2 bg-blue-50 text-blue-600 rounded hover:bg-blue-100 transition-colors">
              <Eye className="w-4 h-4" />
            </button>
            <button className="p-2 bg-slate-50 text-slate-600 rounded hover:bg-slate-100 transition-colors">
              <Download className="w-4 h-4" />
            </button>
            <button className="p-2 bg-slate-50 text-slate-600 rounded hover:bg-slate-100 transition-colors">
              <Edit2 className="w-4 h-4" />
            </button>
            <button className="p-2 bg-red-50 text-red-600 rounded hover:bg-red-100 transition-colors">
              <Trash2 className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </>
  );
}
