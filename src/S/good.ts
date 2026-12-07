/**
 * ✅ BON — Respect du Single Responsibility Principle (version corrigée)
 *
 * Chaque classe a UNE seule raison de changer :
 *  - Email               → garantit qu'une adresse est bien formée (Value Object)
 *  - User                → modélise un utilisateur, toujours valide
 *  - RegistrationPolicy  → règles d'inscription propres à un TYPE d'utilisateur
 *  - UserMailer          → rédige l'email de bienvenue
 *  - UserLogger          → formate la ligne de log
 *  - RegistrationService → orchestre l'inscription (et rien d'autre)
 *
 * Les détails techniques (SMTP / Sendgrid, console, horloge) sont derrière
 * des interfaces : ils changent sans toucher au métier (DIP).
 *
 * Si demain le format d'email change   → on touche UNIQUEMENT Email.
 * Si les admins ont une nouvelle règle → on touche UNIQUEMENT AdminPolicy.
 * Si on passe de SMTP à Sendgrid       → on écrit un nouvel EmailSender.
 */

// ─── Value Object : la validité intrinsèque d'une adresse ───────────────────
// Valable pour TOUS les types d'utilisateurs : on ne la réécrit nulle part ailleurs.
export class Email {
  readonly #value: string;

  constructor(value: string) {
    const normalized = value.trim().toLowerCase();
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(normalized)) {
      throw new Error(`Email invalide : "${value}"`);
    }
    this.#value = normalized;
  }

  get value(): string {
    return this.#value;
  }

  get domain(): string {
    return this.#value.split("@")[1];
  }

  equals(other: Email): boolean {
    return this.#value === other.#value;
  }
}

// ─── Entité : un User qui existe est toujours valide ────────────────────────
export class User {
  constructor(
    public readonly name: string,
    public readonly email: Email, // plus une string : impossible d'oublier la validation
  ) {
    if (name.trim().length === 0) throw new Error("Le nom est vide");
  }
}

// ─── Règles de CONTEXTE : elles dépendent du type d'utilisateur ─────────────
// Elles reçoivent un Email déjà valide et n'ajoutent que leur propre règle.
// Elles DÉCIDENT (liste d'erreurs) sans rien afficher.
export interface RegistrationPolicy {
  check(user: User): string[];
}

export class StandardPolicy implements RegistrationPolicy {
  check(): string[] {
    return [];
  }
}

export class AdminPolicy implements RegistrationPolicy {
  constructor(private readonly allowedDomain: string) {}

  check(user: User): string[] {
    return user.email.domain === this.allowedDomain
      ? []
      : [`Un admin doit avoir une adresse @${this.allowedDomain}`];
  }
}

// ─── Ports : les détails techniques, vus depuis le métier ───────────────────
export interface EmailSender {
  send(to: Email, subject: string, body: string): void;
}

export interface Logger {
  info(message: string): void;
}

export interface Clock {
  now(): number;
}

// ─── Responsabilités métier, chacune dans sa classe ─────────────────────────
export class UserMailer {
  constructor(private readonly sender: EmailSender) {}

  sendWelcomeEmail(user: User): void {
    this.sender.send(user.email, "Bienvenue", `Bonjour ${user.name}, bienvenue !`);
  }
}

export class UserLogger {
  constructor(
    private readonly logger: Logger,
    private readonly clock: Clock,
  ) {}

  log(user: User): void {
    this.logger.info(`[USER] name=${user.name} | email=${user.email.value} | ts=${this.clock.now()}`);
  }
}

export class RegistrationRefused extends Error {
  constructor(public readonly reasons: string[]) {
    super(`Inscription refusée : ${reasons.join(", ")}`);
  }
}

// ─── Orchestration : l'enchaînement des étapes, et seulement lui ────────────
export class RegistrationService {
  constructor(
    private readonly policy: RegistrationPolicy,
    private readonly mailer: UserMailer,
    private readonly userLogger: UserLogger,
  ) {}

  register(user: User): void {
    const reasons = this.policy.check(user);
    if (reasons.length > 0) throw new RegistrationRefused(reasons); // on sait POURQUOI
    this.mailer.sendWelcomeEmail(user);
    this.userLogger.log(user);
  }
}

// ─── Implémentations concrètes (détails interchangeables) ───────────────────
export class ConsoleEmailSender implements EmailSender {
  send(to: Email, subject: string): void {
    console.log(`📧 ${subject} envoyé à ${to.value}`); // simulation SMTP / Sendgrid
  }
}

export class ConsoleLogger implements Logger {
  info(message: string): void {
    console.log(message);
  }
}

export const systemClock: Clock = { now: () => Date.now() };

// ─── Assemblage : le seul endroit qui connaît les classes concrètes ─────────
export function createAdminRegistration(): RegistrationService {
  return new RegistrationService(
    new AdminPolicy("ipssi.fr"),
    new UserMailer(new ConsoleEmailSender()),
    new UserLogger(new ConsoleLogger(), systemClock),
  );
}
