// ============================================
// 덱 클래스 - 룰셋의 카드들로 만드는 덱
// ============================================

class Deck {
  constructor(name = "덱") {
    this.id = crypto.randomUUID();
    this.name = name;
    this.cards = []; // {cardId, card, count} 형태로 저장
  }

  // 카드를 덱에 추가 (같은 카드면 개수 증가)
  addCard(card) {
    const existing = this.cards.find(dc => dc.cardId === card.id);
    
    if (existing) {
      existing.count += 1;
    } else {
      this.cards.push({
        cardId: card.id,
        card: card,
        count: 1
      });
    }
  }

  // 카드를 덱에서 제거
  removeCard(cardId, count = 1) {
    const index = this.cards.findIndex(dc => dc.cardId === cardId);
    
    if (index !== -1) {
      this.cards[index].count -= count;
      
      if (this.cards[index].count <= 0) {
        this.cards.splice(index, 1);
      }
      return true;
    }
    
    return false;
  }

  // 덱에서 특정 카드 찾기
  getCard(cardId) {
    return this.cards.find(dc => dc.cardId === cardId);
  }

  // 덱의 모든 카드 개수
  getTotalCardCount() {
    return this.cards.reduce((sum, dc) => sum + dc.count, 0);
  }

  // 덱의 카드 종류 개수
  getCardTypeCount() {
    return this.cards.length;
  }

  // 덱 초기화
  clear() {
    this.cards = [];
  }

  // 직렬화 (저장용)
  toJSON() {
    return {
      id: this.id,
      name: this.name,
      cards: this.cards.map(dc => ({
        cardId: dc.cardId,
        count: dc.count
      }))
    };
  }
}
