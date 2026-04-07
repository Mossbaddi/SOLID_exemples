/**
 * ✅ BON — Respect du Single Responsibility Principle
 *
 * Chaque classe a UNE seule raison de changer :
 *  - User        → modélise les données
 *  - UserValidator → valide les données
 *  - UserLogger    → formate les logs
 *  - UserMailer    → envoie les emails
 *
 * Si demain la validation change → on touche UNIQUEMENT UserValidator.
 * Si le provider email change → on touche UNIQUEMENT UserMailer.
 * Les autres classes restent intactes.
 */

export class User {
  constructor(
    public readonly name: string,
    public readonly email: string
  ) {}
}

export class UserValidator {
  validate(user: User): boolean {
    if (!user.name || user.name.trim().length === 0) {
      console.log("Erreur : le nom est vide");
      return false;
    }
    if (!user.email.includes("@")) {
      console.log("Erreur : email invalide");
      return false;
    }
    return true;
  }
}

export class UserLogger {
  log(user: User): void {
    console.log(`[USER] name=${user.name} | email=${user.email} | ts=${Date.now()}`);
  }
}

export class UserMailer {
  constructor(
    private readonly validator: UserValidator,
    private readonly logger: UserLogger
  ) {}

  sendWelcomeEmail(user: User): void {
    if (!this.validator.validate(user)) {
      console.log("Impossible d'envoyer : données invalides.");
      return;
    }
    // Simulation SMTP / Sendgrid / etc.
    console.log(`📧 Email de bienvenue envoyé à ${user.email}`);
    this.logger.log(user);
  }
}
