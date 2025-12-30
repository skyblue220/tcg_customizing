class Card {
  constructor({
    id,
    name,
    effect,
    numbers,
    color
  }) {
    this.id = id ?? crypto.randomUUID();
    this.name = name;           // string
    this.effect = effect;       // string (설명용)
    this.numbers = numbers;     // object { level, hp, cost, ... }
    this.color = color;         // { r, g, b }
  }

  // RGB 색상을 CSS 문자열로 변환
  getColorString() {
    if (!this.color) return '#cccccc';
    const { r, g, b } = this.color;
    return `rgb(${r}, ${g}, ${b})`;
  }

  // 카드 정보를 표시용 객체로
  toJSON() {
    return {
      id: this.id,
      name: this.name,
      effect: this.effect,
      numbers: this.numbers,
      color: this.color
    };
  }
}
