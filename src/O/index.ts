import { DiscountCalculator as BadCalculator, DiscountType } from "./bad";
import {
  DiscountCalculator,
  StudentDiscount,
  PremiumDiscount,
  BlackFridayDiscount,
  VipDiscount,
  NoDiscount,
} from "./good";
import { DiscountRegistry, discountHandlers, vipHandler } from "./good-jump-table";

const price = 100;

console.log("=".repeat(60));
console.log("O — Open/Closed Principle");
console.log("=".repeat(60));

console.log("\n❌ MAUVAIS : if/else qu'on modifie à chaque nouveau type\n");
const bad = new BadCalculator();
const types: DiscountType[] = ["none", "student", "premium", "black-friday"];
for (const t of types) {
  console.log(`  ${t.padEnd(14)} → ${bad.calculate(price, t).toFixed(2)} €`);
}
console.log("  ⚠️  Pour ajouter 'vip' → on ouvre et modifie cette classe");

console.log("\n" + "-".repeat(60));
console.log("\n✅ BON : nouvelle stratégie = nouvelle classe, rien de cassé\n");

const calc = new DiscountCalculator();
const strategies = [
  { label: "none         ", strategy: new NoDiscount() },
  { label: "student      ", strategy: new StudentDiscount() },
  { label: "premium      ", strategy: new PremiumDiscount() },
  { label: "black-friday ", strategy: new BlackFridayDiscount() },
  { label: "vip (nouveau)", strategy: new VipDiscount() },
];
for (const { label, strategy } of strategies) {
  console.log(`  ${label} → ${calc.calculate(price, strategy).toFixed(2)} €`);
}
console.log("  ✅  'vip' ajouté sans modifier DiscountCalculator");

console.log("\n" + "-".repeat(60));
console.log("\n✅ BON (jump table) : registration dynamique, dispatch sans if/else\n");

const registry = new DiscountRegistry();

// Enregistrement des handlers existants — DiscountRegistry ne sait rien d'eux
for (const [type, handler] of Object.entries(discountHandlers)) {
  registry.register(type, handler);
}

// ✨ Extension : "vip" enregistré de l'extérieur, sans modifier DiscountRegistry
registry.register("vip (nouveau)", vipHandler);

for (const type of registry.knownTypes()) {
  console.log(`  ${type.padEnd(14)} → ${registry.calculate(price, type).toFixed(2)} €`);
}
console.log("  ✅  'vip' enregistré sans modifier DiscountRegistry");
