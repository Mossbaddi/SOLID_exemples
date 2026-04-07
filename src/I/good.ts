/**
 * ✅ BON — Respect de l'Interface Segregation Principle
 *
 * On décompose la grosse interface en interfaces spécifiques.
 * Chaque classe implémente UNIQUEMENT ce dont elle a besoin.
 *
 * HumanWorker implémente Workable + Eatable + Sleepable.
 * RobotWorker implémente seulement Workable.
 *
 * Personne n'est forcé à implémenter des méthodes qui n'ont pas de sens.
 */

export interface Workable {
  work(): void;
}

export interface Eatable {
  eat(): void;
}

export interface Sleepable {
  sleep(): void;
}

export class HumanWorker implements Workable, Eatable, Sleepable {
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

export class RobotWorker implements Workable {
  work(): void {
    console.log("  🤖 Le robot travaille");
  }
  // Aucune méthode vide, aucune exception piège
}

// Fonctions qui n'acceptent que ce dont elles ont besoin
export function makeWork(worker: Workable): void {
  worker.work();
}

export function feedAndRest(entity: Eatable & Sleepable): void {
  entity.eat();
  entity.sleep();
}
