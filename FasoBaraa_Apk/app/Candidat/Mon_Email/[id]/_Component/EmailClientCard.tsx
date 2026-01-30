import { EmailClient, emailClients } from "@/lib/utils/emailSignatureExport";
import { cn } from "@/lib/utils/utils";

interface EmailClientCardProps {
    client: EmailClient;
    selected: boolean;
    onClick: () => void;
}

export default function EmailClientCard({ client, selected, onClick }: EmailClientCardProps) {
    const clientInfo = emailClients[client];

    return (
        <button
            onClick={onClick}
            className={cn(
                "relative p-4 rounded-xl border-2 transition-all duration-200",
                "hover:shadow-lg hover:scale-105",
                "flex flex-col items-center gap-3",
                selected
                    ? "border-blue-600 bg-blue-50 shadow-md"
                    : "border-gray-200 bg-white hover:border-blue-300"
            )}
        >
            {/* Icon */}
            <div className={cn(
                "text-4xl transition-transform",
                selected && "scale-110"
            )}>
                {clientInfo.icon}
            </div>

            {/* Name */}
            <div className="text-center">
                <h3 className={cn(
                    "font-semibold text-sm",
                    selected ? "text-blue-600" : "text-gray-900"
                )}>
                    {clientInfo.name}
                </h3>
                <p className="text-xs text-gray-500 mt-1">
                    {clientInfo.method === 'copy' ? 'Copier' : 'Télécharger'}
                </p>
            </div>

            {/* Selected indicator */}
            {selected && (
                <div className="absolute top-2 right-2 w-5 h-5 bg-blue-600 rounded-full flex items-center justify-center">
                    <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                    </svg>
                </div>
            )}
        </button>
    );
}
