/**
 * ❌ MAUVAIS — Violation de l'Interface Segregation Principle
 *
 * L'interface Worker est trop grosse : elle force toutes les classes
 * à implémenter work(), eat() ET sleep().
 *
 * Un Robot ne mange pas et ne dort pas.
 * Il est pourtant forcé d'implémenter ces méthodes → il les laisse vides
 * ou lève une erreur, ce qui est trompeur et fragile.
 */

export interface Worker {
  work(): void;
  eat(): void;
  sleep(): void;
}

export class HumanWorker implements Worker {
  work(): void {
    console.log("  👷 L'humain travaille");
  }
  eat(): void {
    console.log("  🍎 L'humain mange");
  }
  sleep(): void {
    console.log("  💤 L'humain dort");
  }
}

export class RobotWorker implements Worker {
  work(): void {
    console.log("  🤖 Le robot travaille");
  }
  eat(): void {
    // Un robot ne mange pas → méthode vide, trompeuse
    throw new Error("Les robots ne mangent pas !");
  }
  sleep(): void {
    // Un robot ne dort pas → méthode vide, trompeuse
    throw new Error("Les robots ne dorment pas !");
  }
}
