/**
 * ✅ BON — Respect du Liskov Substitution Principle
 *
 * On n'essaie plus de faire hériter Square de Rectangle.
 * Les deux partagent une interface commune Shape,
 * chacun avec sa propre logique interne.
 *
 * N'importe quelle Shape peut remplacer une autre Shape
 * sans surprendre le code appelant.
 */

export interface Shape {
  area(): number;
  describe(): string;
}

export class Rectangle implements Shape {
  constructor(
    private readonly width: number,
    private readonly height: number
  ) {}

  area(): number {
    return this.width * this.height;
  }

  describe(): string {
    return `Rectangle ${this.width}x${this.height}`;
  }
}

export class Square implements Shape {
  constructor(private readonly side: number) {}

  area(): number {
    return this.side * this.side;
  }

  describe(): string {
    return `Carré ${this.side}x${this.side}`;
  }
}

// Cette fonction fonctionne correctement avec TOUTE implémentation de Shape
export function printArea(shape: Shape): void {
  console.log(`  ${shape.describe()} → aire = ${shape.area()}`);
}
