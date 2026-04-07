/**
 * ✅ BON — Open/Closed Principle via Jump Table (dispatch table)
 *
 * DiscountRegistry est FERMÉ à la modification :
 * sa logique de dispatch ne change jamais.
 *
 * Il est OUVERT à l'extension :
 * on enregistre de nouveaux handlers via `register()`
 * sans toucher à une seule ligne existante.
 *
 * Contrairement à une table statique (objet littéral fixe),
 * la registration dynamique garantit le vrai OCP :
 * un nouveau module peut s'enregistrer de l'extérieur.
 */

type DiscountHandler = (price: number) => number;

export class DiscountRegistry {
  private readonly table: Map<string, DiscountHandler> = new Map();

  register(type: string, handler: DiscountHandler): void {
    this.table.set(type, handler);
  }

  calculate(price: number, type: string): number {
    const handler = this.table.get(type);
    if (!handler) throw new Error(`Type de remise inconnu : "${type}"`);
    return handler(price);
  }

  knownTypes(): string[] {
    return [...this.table.keys()];
  }
}

// --- Handlers déclarés indépendamment, sans modifier DiscountRegistry ---

export const discountHandlers: Record<string, DiscountHandler> = {
  none:          (p) => p,
  student:       (p) => p * 0.8,  // -20%
  premium:       (p) => p * 0.7,  // -30%
  "black-friday":(p) => p * 0.5,  // -50%
};

// ✨ Extension : ajout de "vip" sans toucher à ce qui précède
export const vipHandler: DiscountHandler = (p) => p * 0.6; // -40%
