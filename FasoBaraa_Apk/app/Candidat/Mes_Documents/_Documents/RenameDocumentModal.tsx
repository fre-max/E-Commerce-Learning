"use client";

import { Button } from "@/components/ui/button";
import {
    Dialog,
    DialogContent,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { useState } from "react";
import { toast } from "react-toastify";
import { useDocumentStore } from "./_Core/useDocumentStore";

interface RenameDocumentModalProps {
    isOpen: boolean;
    onClose: () => void;
    document: any;
}

export const RenameDocumentModal = ({ isOpen, onClose, document }: RenameDocumentModalProps) => {
    const { updateDocument } = useDocumentStore();
    const [newName, setNewName] = useState(document.name);

    // Mettre à jour le nom quand le document change
    // Note: On pourrait utiliser un useEffect si le document change alors que la modale est ouverte,
    // mais ici la modale est recréée à chaque ouverture via la liste. 
    // Initialiser avec useState(document.name) est suffisant.

    const handleRename = () => {
        if (!newName.trim()) {
            toast.warning("Le nom ne peut pas être vide");
            return;
        }

        if (newName === document.name) {
            onClose();
            return;
        }

        // Garder l'extension si elle a été supprimée accidentellement (optionnel, mais bonne pratique)
        let finalName = newName;
        const originalExt = document.name.split('.').pop();
        const newExt = newName.split('.').pop();

        // Si l'utilisateur a supprimé l'extension, on la remet (sauf si le nom original n'en avait pas)
        if (originalExt && originalExt !== newExt && !newName.endsWith(`.${originalExt}`)) {
            // On présume que l'utilisateur veut juste changer le nom, pas le type
            // Mais c'est un choix UX. Pour simplifier, on autorise le rename libre.
            // Ou on peut forcer l'extension.
        }

        updateDocument(document.id, { name: finalName });
        toast.success("Document renommé");
        onClose();
    };

    return (
        <Dialog open={isOpen} onOpenChange={onClose}>
            <DialogContent className="sm:max-w-[425px] rounded-4xl">
                <DialogHeader>
                    <DialogTitle>Renommer le document</DialogTitle>
                </DialogHeader>
                <div className="grid gap-4 py-4">
                    <Input
                        id="name"
                        value={newName}
                        onChange={(e) => setNewName(e.target.value)}
                        className="col-span-3 rounded-xl border-2 border-slate-200 focus-visible:ring-blue-500"
                        autoFocus
                    />
                </div>
                <DialogFooter>
                    <Button variant="ghost" onClick={onClose} className="rounded-xl font-bold">Annuler</Button>
                    <Button onClick={handleRename} className="bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-bold">Enregistrer</Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    );
};
