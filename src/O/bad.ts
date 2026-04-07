/**
 * ❌ MAUVAIS — Violation du Open/Closed Principle
 *
 * Pour ajouter un nouveau type de remise (ex: "vip", "staff"),
 * on doit MODIFIER cette classe existante.
 * Chaque modification risque de casser les cas déjà testés.
 * La classe n'est pas fermée à la modification.
 */

export type DiscountType = "none" | "student" | "premium" | "black-friday";

export class DiscountCalculator {
  calculate(price: number, type: DiscountType): number {
    // À chaque nouveau type → on ouvre cette classe et on la modifie
    if (type === "none") {
      return price;
    } else if (type === "student") {
      return price * 0.8; // -20%
    } else if (type === "premium") {
      return price * 0.7; // -30%
    } else if (type === "black-friday") {
      return price * 0.5; // -50%
    }
    // Si on oublie un cas → comportement silencieusement incorrect
    return price;
  }
}
