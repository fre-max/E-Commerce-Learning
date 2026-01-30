# StyleEditorDropdown - Guide d'utilisation

## Description

Le composant `StyleEditorDropdown` permet de personnaliser les styles de texte (couleur, taille, gras, italique, souligné) en utilisant React Hook Form pour la gestion de l'état.

## Type de données

Le composant gère un objet de type `FieldStyle` :

```typescript
export interface FieldStyle {
    color?: string;
    fontSize?: string;
    fontWeight?: string;
    fontStyle?: string;
    textDecoration?: string;
    fontFamily?: string;
}
```

## Utilisation

### Exemple de base

```tsx
import { useForm } from "react-hook-form";
import { StyleEditorDropdown } from "@/components/StyleEditorDropdown";

function MonFormulaire() {
    const { control, watch } = useForm({
        defaultValues: {
            titreStyle: {
                color: "#000000",
                fontSize: "16px",
                fontWeight: "normal",
                fontStyle: "normal",
                textDecoration: "none"
            }
        }
    });

    return (
        <div>
            <label>Style du titre</label>
            <StyleEditorDropdown 
                control={control} 
                name="titreStyle" 
            />
        </div>
    );
}
```

### Exemple avec plusieurs champs de style

```tsx
import { useForm } from "react-hook-form";
import { StyleEditorDropdown } from "@/components/StyleEditorDropdown";

function FormulaireCV() {
    const { control, watch, handleSubmit } = useForm({
        defaultValues: {
            nomStyle: {},
            titreStyle: {},
            descriptionStyle: {}
        }
    });

    const onSubmit = (data) => {
        console.log("Styles:", data);
        // data.nomStyle, data.titreStyle, data.descriptionStyle contiennent les styles
    };

    return (
        <form onSubmit={handleSubmit(onSubmit)}>
            <div>
                <label>Style du nom</label>
                <StyleEditorDropdown control={control} name="nomStyle" />
            </div>

            <div>
                <label>Style du titre</label>
                <StyleEditorDropdown control={control} name="titreStyle" />
            </div>

            <div>
                <label>Style de la description</label>
                <StyleEditorDropdown control={control} name="descriptionStyle" />
            </div>

            <button type="submit">Enregistrer</button>
        </form>
    );
}
```

### Récupérer les valeurs

```tsx
// Récupérer les valeurs en temps réel
const titreStyle = watch("titreStyle");

// Appliquer les styles à un élément
<h1 style={{
    color: titreStyle?.color,
    fontSize: titreStyle?.fontSize,
    fontWeight: titreStyle?.fontWeight,
    fontStyle: titreStyle?.fontStyle,
    textDecoration: titreStyle?.textDecoration
}}>
    Mon Titre
</h1>
```

## Migration depuis l'ancienne version

### Avant (avec fieldId et store Zustand)

```tsx
<StyleEditorDropdown fieldId="titre" />
```

### Après (avec React Hook Form)

```tsx
const { control } = useForm();

<StyleEditorDropdown control={control} name="titreStyle" />
```

## Props

| Prop | Type | Description |
|------|------|-------------|
| `control` | `Control<any>` | L'objet control de React Hook Form |
| `name` | `string` | Le nom du champ dans le formulaire |

## Valeurs par défaut

Si aucune valeur n'est définie, le composant utilise les valeurs par défaut suivantes :
- `color`: `#000000` (noir)
- `fontSize`: `14px`
- `fontWeight`: `normal`
- `fontStyle`: `normal`
- `textDecoration`: `none`
