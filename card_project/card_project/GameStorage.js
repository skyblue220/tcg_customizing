// ============================================
// 카드 게임 에디터 - 저장소 관리
// ============================================

class GameStorage {
  constructor() {
    this.storageKey = 'rulesets';
  }

  // 모든 룰셋을 저장
  saveRuleSets(ruleSets) {
    try {
      const data = ruleSets.map(rs => rs.toJSON());
      localStorage.setItem(this.storageKey, JSON.stringify(data));
      return true;
    } catch (e) {
      console.error('저장 실패:', e);
      return false;
    }
  }

  // 모든 룰셋을 복원
  loadRuleSets() {
    try {
      const raw = localStorage.getItem(this.storageKey);
      if (!raw) return [];

      const data = JSON.parse(raw);
      return data.map(rs => {
        const ruleSet = new RuleSet(rs.name);
        ruleSet.id = rs.id;
        ruleSet.cards = rs.cards.map(c => new Card(c));
        return ruleSet;
      });
    } catch (e) {
      console.error('복원 실패:', e);
      return [];
    }
  }

  // 저장소 초기화 (테스트 용도)
  clear() {
    localStorage.removeItem(this.storageKey);
  }
}

const storage = new GameStorage();
