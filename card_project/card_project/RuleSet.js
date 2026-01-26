class RuleSet {
  constructor(name) {
    this.id = crypto.randomUUID();
    this.name = name;
    this.cards = [];
  }

  addCard(card) {
    if (!(card instanceof Card)) {
      throw new Error('Invalid card object');
    }
    this.cards.push(card);
  }

  removeCard(cardId) {
    const initialLength = this.cards.length;
    this.cards = this.cards.filter(c => c.id !== cardId);
    return this.cards.length < initialLength;
  }

  getCard(cardId) {
    return this.cards.find(c => c.id === cardId);
  }

  getAllCards() {
    return [...this.cards];
  }

  // 직렬화 용
  toJSON() {
    return {
      id: this.id,
      name: this.name,
      cards: this.cards.map(c => c.toJSON())
    };
  }
}
