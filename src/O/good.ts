/**
 * ✅ BON — Respect du Open/Closed Principle
 *
 * La classe DiscountCalculator est FERMÉE à la modification :
 * on ne la touche plus jamais.
 *
 * Elle est OUVERTE à l'extension :
 * pour ajouter "vip" ou "staff", on crée simplement
 * une nouvelle classe qui implémente DiscountStrategy.
 *
 * Le code existant et ses tests restent intacts.
 */

export interface DiscountStrategy {
  apply(price: number): number;
}

export class NoDiscount implements DiscountStrategy {
  apply(price: number): number {
    return price;
  }
}

export class StudentDiscount implements DiscountStrategy {
  apply(price: number): number {
    return price * 0.8; // -20%
  }
}

export class PremiumDiscount implements DiscountStrategy {
  apply(price: number): number {
    return price * 0.7; // -30%
  }
}

export class BlackFridayDiscount implements DiscountStrategy {
  apply(price: number): number {
    return price * 0.5; // -50%
  }
}

// ✨ Nouveau type ajouté SANS toucher aux classes ci-dessus
export class VipDiscount implements DiscountStrategy {
  apply(price: number): number {
    return price * 0.6; // -40%
  }
}

// Cette classe ne change JAMAIS, peu importe les nouveaux types de remise
export class DiscountCalculator {
  calculate(price: number, strategy: DiscountStrategy): number {
    return strategy.apply(price);
  }
}
