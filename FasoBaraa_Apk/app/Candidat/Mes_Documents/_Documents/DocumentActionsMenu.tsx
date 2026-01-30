"use client";

import { Button } from "@/components/ui/button";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Edit2, FolderInput, MoreVertical, Trash2 } from "lucide-react";
import { useState } from "react";
import { MoveDocumentModal } from "./MoveDocumentModal";
import { RenameDocumentModal } from "./RenameDocumentModal";

interface DocumentActionsMenuProps {
    document: any;
    onDelete: (id: string | number) => void;
    className?: string; // Ajout de className optionnel
}

export const DocumentActionsMenu = ({ document, onDelete, className }: DocumentActionsMenuProps) => {
    const [isRenameOpen, setIsRenameOpen] = useState(false);
    const [isMoveOpen, setIsMoveOpen] = useState(false);

    return (
        <>
            <DropdownMenu>
                <DropdownMenuTrigger asChild onClick={(e) => e.stopPropagation()}>
                    <Button variant="ghost" className={`h-8 w-8 p-0 hover:bg-slate-100 rounded-full ${className}`}>
                        <MoreVertical className="h-4 w-4 text-slate-400" />
                        <span className="sr-only">Actions</span>
                    </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-[160px] rounded-xl">
                    <DropdownMenuItem onClick={(e) => {
                        e.stopPropagation();
                        setIsRenameOpen(true);
                    }} className="font-medium text-slate-600 focus:text-blue-600 focus:bg-blue-50 cursor-pointer">
                        <Edit2 className="mr-2 h-4 w-4" />
                        Renommer
                    </DropdownMenuItem>
                    <DropdownMenuItem onClick={(e) => {
                        e.stopPropagation();
                        setIsMoveOpen(true);
                    }} className="font-medium text-slate-600 focus:text-blue-600 focus:bg-blue-50 cursor-pointer">
                        <FolderInput className="mr-2 h-4 w-4" />
                        Déplacer
                    </DropdownMenuItem>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem onClick={(e) => {
                        e.stopPropagation();
                        onDelete(document.id);
                    }} className="font-medium text-red-600 focus:text-red-700 focus:bg-red-50 cursor-pointer">
                        <Trash2 className="mr-2 h-4 w-4" />
                        Supprimer
                    </DropdownMenuItem>
                </DropdownMenuContent>
            </DropdownMenu>

            <RenameDocumentModal
                isOpen={isRenameOpen}
                onClose={() => setIsRenameOpen(false)}
                document={document}
            />

            <MoveDocumentModal
                isOpen={isMoveOpen}
                onClose={() => setIsMoveOpen(false)}
                document={document}
            />
        </>
    );
};
