import { UserManager } from "./bad";
import { User, UserValidator, UserLogger, UserMailer } from "./good";

console.log("=".repeat(60));
console.log("S — Single Responsibility Principle");
console.log("=".repeat(60));

console.log("\n❌ MAUVAIS : une seule classe fait tout\n");
const mgr = new UserManager("Alice", "alice@example.com");
mgr.sendWelcomeEmail();

const badMgr = new UserManager("Bob", "bob-sans-arobase");
badMgr.sendWelcomeEmail();

console.log("\n" + "-".repeat(60));
console.log("\n✅ BON : responsabilités séparées\n");

const validator = new UserValidator();
const logger = new UserLogger();
const mailer = new UserMailer(validator, logger);

const alice = new User("Alice", "alice@example.com");
mailer.sendWelcomeEmail(alice);

const bob = new User("Bob", "bob-sans-arobase");
mailer.sendWelcomeEmail(bob);
