"use client";

import { Button } from "@/components/ui/button";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger
} from "@/components/ui/dropdown-menu";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue
} from "@/components/ui/select";
import { Bold, Italic, Palette, Underline } from "lucide-react";
import { Controller } from "react-hook-form";

// Type pour les styles de champ
export interface FieldStyle {
    color?: string;
    fontSize?: string;
    fontWeight?: string;
    fontStyle?: string;
    textDecoration?: string;
    fontFamily?: string;
}

interface StyleEditorDropdownProps {
    control: any; // Control de React Hook Form
    name: string; // Nom du champ dans le formulaire
}

export function StyleEditorDropdown({ control, name }: StyleEditorDropdownProps) {

    return (
        <Controller<any, any>
            control={control}
            name={name}
            defaultValue={{} as FieldStyle} // Valeur par défaut vide
            render={({ field }: { field: any }) => {
                const currentStyle: FieldStyle = field.value || {};

                // Fonction pour mettre à jour une propriété de style
                const updateStyle = (updates: Partial<FieldStyle>) => {
                    field.onChange({ ...currentStyle, ...updates });
                };

                // Gestion du changement de couleur
                const handleColorChange = (e: React.ChangeEvent<HTMLInputElement>) => {
                    updateStyle({ color: e.target.value });
                };

                // Gestion du changement de taille de police
                const handleFontSizeChange = (value: string) => {
                    updateStyle({ fontSize: value });
                };

                // Toggle pour les styles (gras, italique, souligné)
                const toggleStyle = (key: "fontWeight" | "fontStyle" | "textDecoration", value: string) => {
                    const currentValue = currentStyle[key];
                    updateStyle({ [key]: currentValue === value ? "normal" : value });
                };

                return (
                    <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                            <Button variant="ghost" size="icon-sm" className="h-6 w-6">
                                <Palette className="h-3.5 w-3.5" />
                            </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent className="w-56">
                            <DropdownMenuLabel>Personnaliser le style</DropdownMenuLabel>
                            <DropdownMenuSeparator />

                            <div className="p-2 gap-4 flex flex-col">
                                {/* Color Picker */}
                                <div className="flex items-center justify-between">
                                    <Label className="text-xs">Couleur</Label>
                                    <div className="flex items-center gap-2">
                                        <Input
                                            type="color"
                                            value={currentStyle.color || "#000000"}
                                            onChange={handleColorChange}
                                            className="h-6 w-8 p-0 border-none"
                                        />
                                    </div>
                                </div>

                                {/* Font Size */}
                                <div className="flex items-center justify-between">
                                    <Label className="text-xs">Taille</Label>
                                    <Select
                                        value={currentStyle.fontSize || "14px"}
                                        onValueChange={handleFontSizeChange}
                                    >
                                        <SelectTrigger className="h-7 w-24 text-xs">
                                            <SelectValue placeholder="Taille" />
                                        </SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value="12px">12px</SelectItem>
                                            <SelectItem value="14px">14px</SelectItem>
                                            <SelectItem value="16px">16px</SelectItem>
                                            <SelectItem value="18px">18px</SelectItem>
                                            <SelectItem value="20px">20px</SelectItem>
                                            <SelectItem value="24px">24px</SelectItem>
                                        </SelectContent>
                                    </Select>
                                </div>

                                {/* Style Toggles */}
                                <div className="flex items-center justify-between gap-1">
                                    <Button
                                        variant={currentStyle.fontWeight === "bold" ? "default" : "outline"}
                                        size="icon-sm"
                                        onClick={() => toggleStyle("fontWeight", "bold")}
                                        title="Gras"
                                    >
                                        <Bold className="h-3.5 w-3.5" />
                                    </Button>
                                    <Button
                                        variant={currentStyle.fontStyle === "italic" ? "default" : "outline"}
                                        size="icon-sm"
                                        onClick={() => toggleStyle("fontStyle", "italic")}
                                        title="Italique"
                                    >
                                        <Italic className="h-3.5 w-3.5" />
                                    </Button>
                                    <Button
                                        variant={currentStyle.textDecoration === "underline" ? "default" : "outline"}
                                        size="icon-sm"
                                        onClick={() => toggleStyle("textDecoration", "underline")}
                                        title="Souligné"
                                    >
                                        <Underline className="h-3.5 w-3.5" />
                                    </Button>
                                </div>
                            </div>
                        </DropdownMenuContent>
                    </DropdownMenu>
                );
            }}
        />
    );
}
