import { Rectangle as BadRect, Square as BadSquare, resizeAndPrint } from "./bad";
import { Rectangle, Square, printArea } from "./good";

console.log("=".repeat(60));
console.log("L — Liskov Substitution Principle");
console.log("=".repeat(60));

console.log("\n❌ MAUVAIS : Square hérite de Rectangle et casse le contrat\n");
const rect = new BadRect();
console.log("  Avec un Rectangle :");
resizeAndPrint(rect);

const square = new BadSquare();
console.log("  Avec un Square (censé substituer Rectangle) :");
resizeAndPrint(square);
// Le Square donne 100 (10x10) au lieu de 50 (5x10) → contrat brisé

console.log("\n" + "-".repeat(60));
console.log("\n✅ BON : Rectangle et Square implémentent Shape indépendamment\n");

const shapes = [new Rectangle(5, 10), new Square(5)];
for (const shape of shapes) {
  printArea(shape);
}
console.log("  ✅  Les deux sont substituables sans surprise");
