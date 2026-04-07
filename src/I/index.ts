import { HumanWorker as BadHuman, RobotWorker as BadRobot } from "./bad";
import { HumanWorker, RobotWorker, makeWork, feedAndRest } from "./good";

console.log("=".repeat(60));
console.log("I — Interface Segregation Principle");
console.log("=".repeat(60));

console.log("\n❌ MAUVAIS : interface Worker trop grosse imposée à tous\n");
const badHuman = new BadHuman();
badHuman.work();
badHuman.eat();
badHuman.sleep();

const badRobot = new BadRobot();
badRobot.work();
try {
  badRobot.eat(); // explose
} catch (e) {
  console.log(`  💥 badRobot.eat() → ${(e as Error).message}`);
}
try {
  badRobot.sleep(); // explose
} catch (e) {
  console.log(`  💥 badRobot.sleep() → ${(e as Error).message}`);
}

console.log("\n" + "-".repeat(60));
console.log("\n✅ BON : interfaces séparées, chacun implémente ce qui le concerne\n");

const human = new HumanWorker();
const robot = new RobotWorker();

console.log("  Tout le monde peut travailler :");
makeWork(human);
makeWork(robot);

console.log("  Seul l'humain mange et dort :");
feedAndRest(human);
// feedAndRest(robot) → erreur TypeScript à la compilation, pas au runtime !
console.log("  ✅  Le robot n'a pas de méthodes eat/sleep inutiles");
