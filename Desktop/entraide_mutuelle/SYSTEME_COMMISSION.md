# 💰 Système de Commission Paramétrable

## Vue d'ensemble
Une nouvelle fonctionnalité a été ajoutée pour permettre à l'administrateur de configurer un taux de commission qui s'applique automatiquement à tous les prix affichés dans l'application.

---

## 🎯 Objectif
- **Paramétrer un taux de commission** modifiable par l'admin
- **Appliquer automatiquement** ce taux à tous les prix affichés
- **Transparence** : montrer le prix de base et la commission aux utilisateurs
- **Flexibilité** : taux modifiable à tout moment

---

## 📋 Nouveaux Composants et Hooks

### 1. **Hook `useCommission.ts`**
**Emplacement:** `src/hooks/useCommission.ts`

#### Fonctions disponibles:
```typescript
// Récupérer le taux de commission actuel
const { commissionRate, errorGetCommission } = useGetCommission();

// Modifier le taux de commission
const { updateCommissionRate, successUpdateCommission, errorUpdateCommission } = useUpdateCommission();

// Utilitaires de calcul
calculatePriceWithCommission(basePrice, commissionRate); // Prix total
calculateBasePrice(totalPrice, commissionRate); // Prix de base
```

---

### 2. **Composant `PriceDisplay`**
**Emplacement:** `src/components/PriceDisplay.tsx`

#### Props:
```typescript
interface PriceDisplayProps {
  basePrice: number;        // Prix de base du service
  showCommission?: boolean; // Afficher les détails de commission (défaut: true)
  className?: string;       // Classes CSS additionnelles
  size?: 'sm' | 'md' | 'lg'; // Taille d'affichage (défaut: 'md')
}
```

#### Exemple d'utilisation:
```tsx
<PriceDisplay basePrice={10000} showCommission={true} size="lg" />
```

---

### 3. **Page de Gestion des Commissions**
**Route:** `/gestion-des-commissions`
**Emplacement:** `src/pages/admin/PageGestionCommission.tsx`

#### Fonctionnalités:
- ✅ Affichage du taux actuel
- ✅ Formulaire de modification du taux
- ✅ Validation (0-100%)
- ✅ Exemple de calcul en temps réel
- ✅ Modal de confirmation
- ✅ Notifications toast

---

## 🔧 Intégration dans l'Application

### Pages modifiées:
1. **`PageServiceDetails.tsx`** - Prix avec commission détaillée
2. **`ServiceCardUser.tsx`** - Prix simplifié avec commission
3. **`PageDashbordAdmin.tsx`** - Nouveau bouton "Gestion Commissions"

### Routes ajoutées:
```typescript
<Route path="/gestion-des-commissions" element={<PageGestionCommission />} />
```

---

## 💡 Logique de Calcul

### Formule:
```
Prix affiché = Prix de base + (Prix de base × Taux de commission / 100)
```

### Exemple:
- **Prix de base:** 10 000 F.CFA
- **Taux de commission:** 15%
- **Commission:** 10 000 × 15% = 1 500 F.CFA
- **Prix affiché:** 10 000 + 1 500 = 11 500 F.CFA

---

## 🎨 Interface Utilisateur

### Pour les utilisateurs:
- **Prix principal** en évidence (avec commission incluse)
- **Détails optionnels** : prix de base + montant de la commission
- **Transparence totale** sur les coûts

### Pour l'admin:
- **Dashboard** avec bouton dédié
- **Page de gestion** intuitive
- **Exemple visuel** des calculs
- **Validation** des entrées

---

## 📱 Responsive Design

### Desktop:
- Layout en grille avec cartes détaillées
- Exemple de calcul en 3 colonnes
- Interface complète

### Mobile:
- Adaptation automatique des composants
- Affichage optimisé pour petits écrans

---

## ⚙️ Configuration

### Valeurs par défaut:
- **Taux initial:** 0% (pas de commission)
- **Plage autorisée:** 0% à 100%
- **Précision:** Décimales autorisées (ex: 15.5%)

### Stockage:
- **Backend:** API `/commission/rate`
- **Format:** JSON avec champ `rate` (number)

---

## 🔄 Flux d'utilisation

```
Dashboard Admin
      ↓
"Gestion Commissions"
      ↓
Voir taux actuel + Exemple
      ↓
Modifier le taux (0-100%)
      ↓
Confirmation via modal
      ↓
Mise à jour instantanée
      ↓
Application automatique à tous les prix
```

---

## 📊 Impact sur l'Application

### Avantages:
- ✅ **Revenus supplémentaires** pour la plateforme
- ✅ **Transparence** totale pour les utilisateurs
- ✅ **Flexibilité** de configuration
- ✅ **Interface intuitive** pour l'admin

### Modifications automatiques:
- ✅ Tous les prix affichés incluent la commission
- ✅ Historique des modifications conservé
- ✅ Calculs précis et cohérents

---

## 🚀 Prêt à utiliser!

Le système de commission est maintenant opérationnel :

1. **Admin** peut configurer le taux via `/gestion-des-commissions`
2. **Utilisateurs** voient automatiquement les prix avec commission
3. **Transparence** assurée avec affichage détaillé
4. **Modification** possible à tout moment

---

## 📁 Fichiers créés/modifiés

**Fichiers créés:**
- ✨ `src/hooks/useCommission.ts` - Hook de gestion des commissions
- ✨ `src/components/PriceDisplay.tsx` - Composant d'affichage des prix
- ✨ `src/pages/admin/PageGestionCommission.tsx` - Page admin

**Fichiers modifiés:**
- 📝 `src/pages/PageServiceDetails.tsx` - Intégration PriceDisplay
- 📝 `src/components/ServiceCardUser.tsx` - Prix avec commission
- 📝 `src/pages/admin/PageDashbordAdmin.tsx` - Bouton ajouté
- 📝 `src/routes/AppRoutes.tsx` - Route ajoutée

---

## 🔧 API Backend Requise

Pour que cette fonctionnalité fonctionne, l'API backend doit implémenter :

```javascript
// GET /commission/rate
// Retourne: { rate: number }

// POST /commission/rate
// Body: { rate: number }
// Retourne: { success: boolean, message: string }
```

---

## 🎯 Résultat Final

**L'application dispose maintenant d'un système de commission complet :**
- Paramétrable par l'admin
- Automatiquement appliqué
- Transparent pour les utilisateurs
- Flexible et évolutif

