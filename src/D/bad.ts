/**
 * ❌ MAUVAIS — Violation du Dependency Inversion Principle
 *
 * OrderService (module de haut niveau) dépend DIRECTEMENT de
 * MySQLDatabase (module de bas niveau).
 *
 * Problèmes :
 * - impossible de tester OrderService sans une vraie BDD MySQL
 * - impossible de switcher vers PostgreSQL sans modifier OrderService
 * - fort couplage entre les couches
 */

export class MySQLDatabase {
  save(data: string): void {
    // Simulation d'un appel MySQL réel
    console.log(`  [MySQL] Sauvegarde : "${data}"`);
  }

  find(id: string): string {
    console.log(`  [MySQL] Lecture id=${id}`);
    return `order#${id}`;
  }
}

export class OrderService {
  // OrderService crée lui-même sa dépendance → couplage fort
  private db = new MySQLDatabase();

  placeOrder(item: string): void {
    console.log(`  Commande passée pour : ${item}`);
    this.db.save(item);
  }

  getOrder(id: string): string {
    return this.db.find(id);
  }
}
