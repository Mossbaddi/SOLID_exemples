import { OrderService as BadOrderService } from "./bad";
import {
  OrderService,
  MySQLDatabase,
  PostgreSQLDatabase,
  InMemoryDatabase,
} from "./good";

console.log("=".repeat(60));
console.log("D — Dependency Inversion Principle");
console.log("=".repeat(60));

console.log("\n❌ MAUVAIS : OrderService crée lui-même MySQLDatabase\n");
const badService = new BadOrderService();
badService.placeOrder("Chaise en bois");
console.log("  ⚠️  Impossible de tester sans MySQL, impossible de changer de BDD");

console.log("\n" + "-".repeat(60));
console.log("\n✅ BON : la dépendance est injectée via une abstraction\n");

console.log("  → Avec MySQL :");
const mysqlService = new OrderService(new MySQLDatabase());
mysqlService.placeOrder("Bureau debout");

console.log("\n  → Avec PostgreSQL (0 modification d'OrderService) :");
const pgService = new OrderService(new PostgreSQLDatabase());
pgService.placeOrder("Lampe LED");

console.log("\n  → En test avec InMemory (pas de vraie BDD) :");
const testService = new OrderService(new InMemoryDatabase());
testService.placeOrder("Clavier mécanique");
const result = testService.getOrder("Clavier mécanique");
console.log(`  Résultat getOrder : "${result}"`);

console.log("\n  ✅  OrderService n'a pas changé d'une ligne entre les 3 cas");
