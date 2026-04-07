/**
 * ❌ MAUVAIS — Violation du Liskov Substitution Principle
 *
 * LSP : si S hérite de T, alors partout où T est utilisé,
 * on doit pouvoir substituer S sans changer le comportement du programme.
 *
 * Ici Square hérite de Rectangle, mais surcharge setWidth/setHeight
 * de manière à casser le contrat implicite de Rectangle.
 * Une fonction qui attend un Rectangle sera surprise par un Square.
 */

export class Rectangle {
  protected width: number = 0;
  protected height: number = 0;

  setWidth(w: number): void {
    this.width = w;
  }

  setHeight(h: number): void {
    this.height = h;
  }

  area(): number {
    return this.width * this.height;
  }
}

export class Square extends Rectangle {
  // Un carré force width === height → il brise le contrat de Rectangle
  setWidth(w: number): void {
    this.width = w;
    this.height = w; // effet de bord inattendu !
  }

  setHeight(h: number): void {
    this.width = h; // effet de bord inattendu !
    this.height = h;
  }
}

// Cette fonction suppose qu'on peut changer width et height indépendamment
export function resizeAndPrint(rect: Rectangle): void {
  rect.setWidth(5);
  rect.setHeight(10);
  const expected = 50;
  const actual = rect.area();
  console.log(`  aire = ${actual} (attendu : ${expected}) → ${actual === expected ? "✅ OK" : "❌ CASSÉ"}`);
}
