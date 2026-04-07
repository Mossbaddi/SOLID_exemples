/**
 * ✅ BON — Respect du Dependency Inversion Principle
 *
 * Les modules de haut niveau (OrderService) ET de bas niveau (MySQLDatabase,
 * PostgreSQLDatabase) dépendent tous deux d'une ABSTRACTION (Database).
 *
 * Avantages :
 * - OrderService ne connaît pas l'implémentation concrète
 * - On peut injecter un faux en test (InMemoryDatabase)
 * - On peut switcher la BDD sans toucher à OrderService
 */

export interface Database {
  save(data: string): void;
  find(id: string): string;
}

export class MySQLDatabase implements Database {
  save(data: string): void {
    console.log(`  [MySQL] Sauvegarde : "${data}"`);
  }
  find(id: string): string {
    console.log(`  [MySQL] Lecture id=${id}`);
    return `mysql-order#${id}`;
  }
}

export class PostgreSQLDatabase implements Database {
  save(data: string): void {
    console.log(`  [PostgreSQL] Sauvegarde : "${data}"`);
  }
  find(id: string): string {
    console.log(`  [PostgreSQL] Lecture id=${id}`);
    return `pg-order#${id}`;
  }
}

// Fausse BDD pour les tests — aucune connexion réelle nécessaire
export class InMemoryDatabase implements Database {
  private store: Record<string, string> = {};

  save(data: string): void {
    this.store[data] = data;
    console.log(`  [InMemory] Sauvegarde : "${data}"`);
  }
  find(id: string): string {
    console.log(`  [InMemory] Lecture id=${id}`);
    return this.store[id] ?? "non trouvé";
  }
}

export class OrderService {
  // La dépendance est injectée depuis l'extérieur → couplage faible
  constructor(private readonly db: Database) {}

  placeOrder(item: string): void {
    console.log(`  Commande passée pour : ${item}`);
    this.db.save(item);
  }

  getOrder(id: string): string {
    return this.db.find(id);
  }
}
