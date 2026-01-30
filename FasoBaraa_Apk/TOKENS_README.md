# Système de Jetons - FasoBaraa

## 🎯 Vue d'ensemble

Système complet de jetons consommables pour monétiser les fonctionnalités premium de FasoBaraa.

## ✅ Fonctionnalités Implémentées

### Backend
- ✅ Configuration des tarifs ajustables (`tokenConfig.ts`)
- ✅ Types TypeScript complets (`tokens.ts`)
- ✅ Utilitaires Firestore avec transactions atomiques (`tokenFirestore.ts`)
- ✅ Rate limiting avec Upstash (`tokenRateLimit.ts`)
- ✅ 4 API routes sécurisées :
  - `GET /api/tokens/balance` - Récupération du solde
  - `POST /api/tokens/consume` - Consommation de jetons
  - `POST /api/tokens/add` - Ajout de jetons
  - `GET /api/tokens/history` - Historique des transactions

### Frontend
- ✅ Store Zustand (`TokenStore.ts`)
- ✅ Hook personnalisé (`useTokens.ts`)
- ✅ Composant d'affichage du solde (`TokenBalance.tsx`)
- ✅ Modale de confirmation (`TokenConfirmationModal.tsx`)
- ✅ Page d'historique (`/Candidat/Tokens/History`)
- ✅ Page d'achat (`/Candidat/Tokens/Purchase`)

### Sécurité
- ✅ Transactions atomiques Firestore
- ✅ Rate limiting Upstash (10 req/min consommation, 30 req/min solde)
- ✅ Validation côté serveur
- ✅ Métadonnées de sécurité (IP, user agent, timestamp)
- ✅ Cache Redis avec TTL de 5 minutes

## 📊 Tarification

| Fonctionnalité | Coût (jetons) |
|----------------|---------------|
| Génération CV avec IA | 10 |
| Génération lettre de motivation | 8 |
| Génération email de candidature | 5 |
| Téléchargement PDF premium | 3 |
| Analyse opportunités IA | 12 |
| Création CV pré-configuré | 15 |
| Utilisation CV pré-configuré | 8 |
| Création Mail pré-configuré | 10 |
| Utilisation Mail pré-configuré | 5 |
| Création Lettre pré-configurée | 12 |
| Utilisation Lettre pré-configurée | 6 |

## 💰 Packs d'Achat

| Pack | Prix (FCFA) | Bonus | Total |
|------|-------------|-------|-------|
| Starter | 2 500 | 0 | 100 jetons |
| Populaire | 10 000 | +50 | 550 jetons |
| Pro | 18 000 | +150 | 1 150 jetons |
| Premium | 40 000 | +500 | 3 000 jetons |

## 🎁 Bonus d'Inscription

**250 jetons gratuits** offerts à chaque nouvel utilisateur.

## 🚀 Démarrage Rapide

### 1. Installation

```bash
pnpm add @upstash/ratelimit
```

### 2. Configuration des Variables d'Environnement

```env
# Redis Upstash (déjà configuré)
UPSTASH_REDIS_REST_URL=your_url
UPSTASH_REDIS_REST_TOKEN=your_token

# Ligdicash (à configurer plus tard)
LIGDICASH_API_URL=https://api.ligdicash.com
LIGDICASH_MERCHANT_ID=your_merchant_id
LIGDICASH_API_KEY=your_api_key
LIGDICASH_CALLBACK_URL=https://your-domain.com/api/tokens/callback
```

### 3. Utilisation dans un Composant

```typescript
import { useTokens } from '@/hooks/useTokens';
import { TOKEN_COSTS, FeatureId } from '@/lib/config/tokenConfig';

const { balance, consume, canUseFeature } = useTokens();

// Vérifier le solde
if (canUseFeature(TOKEN_COSTS.CV_GENERATION)) {
  // Consommer les jetons
  const success = await consume(
    FeatureId.CV_GENERATION,
    TOKEN_COSTS.CV_GENERATION,
    'Génération de CV',
    { cvId: 'cv-123' }
  );
}
```

## 📁 Structure des Fichiers

```
lib/
├── config/
│   └── tokenConfig.ts          # Configuration des tarifs et constantes
├── Firebase/
│   └── tokenFirestore.ts       # Utilitaires Firestore
├── ratelimit/
│   └── tokenRateLimit.ts       # Configuration rate limiting
└── zustand/
    └── TokenStore.ts           # Store Zustand

Types/
└── tokens.ts                   # Types TypeScript

app/api/tokens/
├── balance/route.ts            # GET solde
├── consume/route.ts            # POST consommation
├── add/route.ts                # POST ajout
└── history/route.ts            # GET historique

components/Tokens/
├── TokenBalance.tsx            # Affichage solde
└── TokenConfirmationModal.tsx  # Modale confirmation

app/Candidat/Tokens/
├── History/page.tsx            # Page historique
└── Purchase/page.tsx           # Page achat

hooks/
└── useTokens.ts                # Hook personnalisé
```

## 🔒 Sécurité

### Transactions Atomiques
Toutes les opérations utilisent `runTransaction` de Firestore pour garantir la cohérence.

### Rate Limiting
- Consommation : 10 requêtes/minute
- Vérification solde : 30 requêtes/minute
- Ajout : 5 requêtes/minute

### Validation Serveur
**IMPORTANT :** Toutes les vérifications sont faites côté serveur. Ne jamais faire confiance au client.

## 📝 Prochaines Étapes

### À Faire
1. **Intégration avec fonctionnalités existantes**
   - [ ] Génération de CV
   - [ ] Génération de lettres
   - [ ] Génération d'emails
   - [ ] Analyse IA

2. **Paiement Ligdicash**
   - [ ] Créer endpoint callback
   - [ ] Gérer webhooks
   - [ ] Tests en sandbox

3. **Migration utilisateurs**
   - [ ] Script d'attribution 250 jetons
   - [ ] Notification aux utilisateurs

4. **Tests**
   - [ ] Tests unitaires
   - [ ] Tests d'intégration
   - [ ] Tests de sécurité

## 📚 Documentation

- [`implementation_plan.md`](file:///C:/Users/kiemd/.gemini/antigravity/brain/24f42b2a-af4c-44ce-ba7e-9e8cb0e80f74/implementation_plan.md) - Plan d'implémentation complet
- [`guide_utilisation.md`](file:///C:/Users/kiemd/.gemini/antigravity/brain/24f42b2a-af4c-44ce-ba7e-9e8cb0e80f74/guide_utilisation.md) - Guide d'utilisation détaillé
- [`TokenIntegrationExample.tsx`](file:///c:/Dev/Faso%20Bara/FasoBaraa/app/Candidat/_Examples/TokenIntegrationExample.tsx) - Exemple d'intégration

## 🎨 Composants UI

### TokenBalance
```tsx
<TokenBalance showPurchaseButton={true} />
```

### TokenConfirmationModal
```tsx
<TokenConfirmationModal
  isOpen={showModal}
  onClose={() => setShowModal(false)}
  onConfirm={handleConfirm}
  tokenCost={10}
  currentBalance={250}
  featureName="Génération de CV"
/>
```

## 🌐 API Endpoints

| Endpoint | Méthode | Description |
|----------|---------|-------------|
| `/api/tokens/balance` | GET | Récupérer le solde |
| `/api/tokens/consume` | POST | Consommer des jetons |
| `/api/tokens/add` | POST | Ajouter des jetons |
| `/api/tokens/history` | GET | Historique des transactions |

## 💡 Conseils

1. **Toujours vérifier le solde** avant d'afficher une action payante
2. **Afficher le coût** clairement à l'utilisateur
3. **Gérer les erreurs** gracieusement
4. **Utiliser la modale de confirmation** pour toutes les consommations
5. **Rafraîchir le solde** après chaque transaction

## 🐛 Dépannage

### Solde non mis à jour
```typescript
await refresh(); // Rafraîchir manuellement
```

### Rate limit dépassé
Attendre quelques secondes, le rate limit se réinitialise automatiquement.

### Transaction échouée
Vérifier :
1. Authentification Firebase
2. Connexion Firestore
3. Logs serveur

## 📞 Support

Pour toute question, consulter la documentation complète dans les artifacts.
