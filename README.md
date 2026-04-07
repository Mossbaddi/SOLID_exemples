# SOLID — Exemples TypeScript

Cinq principes, cinq dossiers, deux fichiers chacun : `bad.ts` (violation) et `good.ts` (respect).  
Chaque principe est accompagné d'un `index.ts` exécutable qui affiche le contraste en console.

---

## Prérequis

```bash
node >= 18
npm install
```

---

## Lancer un exemple

```bash
npm run S   # Single Responsibility
npm run O   # Open/Closed
npm run L   # Liskov Substitution
npm run I   # Interface Segregation
npm run D   # Dependency Inversion
```

---

## Les 5 principes

### S — Single Responsibility Principle
> *Une classe ne doit avoir qu'une seule raison de changer.*

| Fichier | Ce qu'il montre |
|---------|-----------------|
| `bad.ts` | `UserManager` gère les données, la validation, les logs ET l'email |
| `good.ts` | `User` / `UserValidator` / `UserLogger` / `UserMailer` — chacun une responsabilité |

**Règle pratique :** si vous décrivez la classe avec le mot "et", c'est un signal de violation.

---

### O — Open/Closed Principle
> *Une classe doit être ouverte à l'extension, fermée à la modification.*

| Fichier | Ce qu'il montre |
|---------|-----------------|
| `bad.ts` | `DiscountCalculator` avec `if/else` — modifié à chaque nouveau type de remise |
| `good.ts` | Interface `DiscountStrategy` — ajouter "vip" = nouvelle classe, zéro modification |

**Règle pratique :** si ajouter un comportement oblige à modifier du code existant testé, OCP est violé.

---

### L — Liskov Substitution Principle
> *Si S hérite de T, partout où T est utilisé, S doit pouvoir le remplacer sans changer le comportement.*

| Fichier | Ce qu'il montre |
|---------|-----------------|
| `bad.ts` | `Square` hérite de `Rectangle` — `setHeight` modifie aussi `width` → aire 100 au lieu de 50 |
| `good.ts` | `Rectangle` et `Square` implémentent `Shape` indépendamment, sans surprise |

**Règle pratique :** si une sous-classe lève des exceptions sur des méthodes héritées, LSP est violé.

---

### I — Interface Segregation Principle
> *Aucune classe ne devrait être forcée à implémenter des méthodes qu'elle n'utilise pas.*

| Fichier | Ce qu'il montre |
|---------|-----------------|
| `bad.ts` | Interface `Worker` trop grosse — `RobotWorker` forcé d'implémenter `eat()` et `sleep()` |
| `good.ts` | `Workable` / `Eatable` / `Sleepable` séparées — le robot implémente uniquement `Workable` |

**Règle pratique :** si une implémentation lève `throw new Error("not supported")`, ISP est violé.

---

### D — Dependency Inversion Principle
> *Les modules de haut niveau ne doivent pas dépendre des modules de bas niveau. Les deux doivent dépendre d'abstractions.*

| Fichier | Ce qu'il montre |
|---------|-----------------|
| `bad.ts` | `OrderService` instancie `new MySQLDatabase()` en dur — couplage fort, non testable |
| `good.ts` | Interface `Database` injectée — MySQL, PostgreSQL ou InMemory sans toucher à `OrderService` |

**Règle pratique :** si vous ne pouvez pas tester un module sans infrastructure réelle, DIP est violé.

---

## Structure du projet

```
src/
├── S/          Single Responsibility
│   ├── bad.ts
│   ├── good.ts
│   └── index.ts
├── O/          Open/Closed
├── L/          Liskov Substitution
├── I/          Interface Segregation
└── D/          Dependency Inversion
```

---

## Historique Git pédagogique

Chaque commit correspond à un principe :

```
feat(D): Dependency Inversion Principle
feat(I): Interface Segregation Principle
feat(L): Liskov Substitution Principle
feat(O): Open/Closed Principle
feat(S): Single Responsibility Principle
chore:   initialisation du projet TypeScript SOLID
```

Vous pouvez explorer l'évolution avec `git log --oneline`.
