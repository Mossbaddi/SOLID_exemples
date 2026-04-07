/**
 * ❌ MAUVAIS — Violation du Single Responsibility Principle
 *
 * La classe UserManager fait TOUT :
 *  - elle stocke les données de l'utilisateur
 *  - elle valide ces données
 *  - elle formate les logs
 *  - elle envoie des emails
 *
 * Résultat : si la logique d'email change, si le format de log change,
 * ou si les règles de validation changent → on touche à la MÊME classe.
 * C'est une bombe à retardement pour la maintenance.
 */

export class UserManager {
  name: string;
  email: string;

  constructor(name: string, email: string) {
    this.name = name;
    this.email = email;
  }

  // Responsabilité 1 : validation
  validate(): boolean {
    if (!this.name || this.name.trim().length === 0) {
      console.log("Erreur : le nom est vide");
      return false;
    }
    if (!this.email.includes("@")) {
      console.log("Erreur : email invalide");
      return false;
    }
    return true;
  }

  // Responsabilité 2 : formatage de logs
  toLogString(): string {
    return `[USER] name=${this.name} | email=${this.email} | ts=${Date.now()}`;
  }

  // Responsabilité 3 : envoi d'email (simulé)
  sendWelcomeEmail(): void {
    if (!this.validate()) {
      console.log("Impossible d'envoyer : données invalides.");
      return;
    }
    // Simulation : en prod ici on appellerait un SMTP, Sendgrid, etc.
    console.log(`📧 Email de bienvenue envoyé à ${this.email}`);
    console.log(this.toLogString());
  }
}
