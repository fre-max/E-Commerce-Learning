import { useEmailStore } from "@/lib/zustand/Email/EmailStore";
import { Email_Templates } from "@/Template Store/Templete_Import";
import { useEffect, useState } from "react";

export function EmailPreview({ id }: { id: string }) {
    const { sender, recipient, content } = useEmailStore();
    const [TemplateComponent, setTemplateComponent] = useState<React.ComponentType<any> | null>(null);

    useEffect(() => {
        const loadTemplate = async () => {
            const templateConfig = Email_Templates.find((t) => t.nom === id);
            if (templateConfig) {
                const mod = await templateConfig.adress();
                setTemplateComponent(() => mod.default);
            } else {
                // Fallback
                const mod = await import("@/Template Store/Email_Templates/Mail_1");
                setTemplateComponent(() => mod.default);
            }
        };
        loadTemplate();
    }, [id]);

    if (!TemplateComponent) {
        return <div>Chargement du modèle...</div>;
    }

    return (
        <div className="w-full h-full bg-white">
            <TemplateComponent
                sender={sender}
                recipient={recipient}
                content={content}
            />
        </div>
    );
}
