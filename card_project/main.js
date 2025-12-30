// ============================================
// 카드 게임 에디터 - 메인 애플리케이션
// ============================================

class CardGameApp {
  constructor() {
    this.ruleSets = [];
    this.currentRuleSet = null;

    this.initializeElements();
    this.loadData();
    this.attachEventListeners();
  }

  // ============ DOM 요소 초기화 ============
  initializeElements() {
    // 룰셋 관련
    this.ruleSetSelect = document.getElementById('rulesetSelect');
    this.addRuleSetBtn = document.getElementById('addRuleSetBtn');
    this.removeRuleSetBtn = document.getElementById('removeRuleSetBtn');
    this.newRuleSetName = document.getElementById('newRuleSetName');

    // 카드 관련
    this.cardsContainer = document.getElementById('cardsContainer');
    this.cardForm = document.getElementById('cardForm');
    this.cardNameInput = document.getElementById('cardName');
    this.cardEffectInput = document.getElementById('cardEffect');
    this.cardNumbersInput = document.getElementById('cardNumbers');
    this.cardColorInput = document.getElementById('cardColor');
    this.addCardBtn = document.getElementById('addCardBtn');

    // 상태 표시
    this.statusText = document.getElementById('statusText');
  }

  // ============ 이벤트 리스너 ============
  attachEventListeners() {
    this.ruleSetSelect.addEventListener('change', () => this.onRuleSetChanged());
    this.addRuleSetBtn.addEventListener('click', () => this.onAddRuleSet());
    this.removeRuleSetBtn.addEventListener('click', () => this.onRemoveRuleSet());
    this.addCardBtn.addEventListener('click', () => this.onAddCard());
    this.cardForm.addEventListener('submit', (e) => {
      e.preventDefault();
      this.onAddCard();
    });
  }

  // ============ 데이터 관리 ============
  loadData() {
    this.ruleSets = storage.loadRuleSets();
    this.renderRuleSetSelect();

    if (this.ruleSets.length > 0) {
      this.ruleSetSelect.value = this.ruleSets[0].id;
      this.currentRuleSet = this.ruleSets[0];
    }

    this.renderCards();
  }

  saveData() {
    storage.saveRuleSets(this.ruleSets);
    this.updateStatus('저장됨');
  }

  // ============ 룰셋 관리 ============
  onRuleSetChanged() {
    const selectedId = this.ruleSetSelect.value;
    this.currentRuleSet = this.ruleSets.find(rs => rs.id === selectedId);
    this.renderCards();
    this.updateStatus(`"${this.currentRuleSet?.name}" 선택됨`);
  }

  onAddRuleSet() {
    const name = this.newRuleSetName.value.trim();

    if (!name) {
      this.updateStatus('⚠️ 룰셋 이름을 입력하세요');
      return;
    }

    const newRuleSet = new RuleSet(name);
    this.ruleSets.push(newRuleSet);
    this.newRuleSetName.value = '';

    this.renderRuleSetSelect();
    this.ruleSetSelect.value = newRuleSet.id;
    this.currentRuleSet = newRuleSet;

    this.saveData();
    this.renderCards();
    this.updateStatus(`✅ 룰셋 "${name}" 생성됨`);
  }

  onRemoveRuleSet() {
    if (!this.currentRuleSet) {
      this.updateStatus('⚠️ 선택된 룰셋이 없습니다');
      return;
    }

    const name = this.currentRuleSet.name;
    this.ruleSets = this.ruleSets.filter(rs => rs.id !== this.currentRuleSet.id);

    if (this.ruleSets.length > 0) {
      this.currentRuleSet = this.ruleSets[0];
    } else {
      this.currentRuleSet = null;
    }

    this.renderRuleSetSelect();
    this.saveData();
    this.renderCards();
    this.updateStatus(`✅ 룰셋 "${name}" 삭제됨`);
  }

  renderRuleSetSelect() {
    this.ruleSetSelect.innerHTML = '';

    this.ruleSets.forEach(rs => {
      const option = document.createElement('option');
      option.value = rs.id;
      option.textContent = `${rs.name} (${rs.cards.length}장)`;
      this.ruleSetSelect.appendChild(option);
    });

    this.removeRuleSetBtn.disabled = this.ruleSets.length === 0;
  }

  // ============ 카드 관리 ============
  onAddCard() {
    if (!this.currentRuleSet) {
      this.updateStatus('먼저 룰셋을 선택하세요');
      return;
    }

    const name = this.cardNameInput.value.trim();
    const effect = this.cardEffectInput.value.trim();

    if (!name) {
      this.updateStatus('카드 이름을 입력하세요');
      return;
    }

    // numbers 파싱
    let numbers = {};
    try {
      const numbersText = this.cardNumbersInput.value.trim();
      if (numbersText) {
        numbers = JSON.parse(numbersText);
      }
    } catch (e) {
      this.updateStatus('numbers JSON 형식이 잘못되었습니다');
      return;
    }

    // RGB 색상 변환
    const colorHex = this.cardColorInput.value || '#cccccc';
    const color = this.hexToRgb(colorHex);

    // 카드 생성 및 추가
    const card = new Card({
      name,
      effect,
      numbers,
      color
    });

    this.currentRuleSet.addCard(card);
    this.saveData();
    this.renderCards();

    // 폼 초기화
    this.cardNameInput.value = '';
    this.cardEffectInput.value = '';
    this.cardNumbersInput.value = '{}';
    this.cardColorInput.value = '#cccccc';

    this.updateStatus(`✅ 카드 "${name}" 추가됨`);
  }

  onRemoveCard(cardId) {
    if (!this.currentRuleSet) return;

    const card = this.currentRuleSet.getCard(cardId);
    if (!card) return;

    const name = card.name;
    this.currentRuleSet.removeCard(cardId);
    this.saveData();
    this.renderCards();

    this.updateStatus(`✅ 카드 "${name}" 삭제됨`);
  }

  renderCards() {
    this.cardsContainer.innerHTML = '';

    if (!this.currentRuleSet || this.currentRuleSet.cards.length === 0) {
      this.cardsContainer.innerHTML = '<p style="color: #999; text-align: center;">카드가 없습니다</p>';
      return;
    }

    this.currentRuleSet.cards.forEach(card => {
      const cardElement = this.createCardElement(card);
      this.cardsContainer.appendChild(cardElement);
    });
  }

  createCardElement(card) {
    const div = document.createElement('div');
    div.className = 'card-item';
    div.style.borderLeftColor = card.getColorString();
    div.style.borderLeftWidth = '5px';

    const colorStyle = card.getColorString();

    div.innerHTML = `
      <div class="card-header">
        <h3>${this.escapeHtml(card.name)}</h3>
        <button class="btn-delete" onclick="app.onRemoveCard('${card.id}')">삭제</button>
      </div>
      <p class="card-effect">${this.escapeHtml(card.effect)}</p>
      <div class="card-numbers">
        <strong>스탯:</strong> <code>${JSON.stringify(card.numbers)}</code>
      </div>
      <div class="card-color">
        <span style="display: inline-block; width: 20px; height: 20px; background-color: ${colorStyle}; border: 1px solid #999;"></span>
        ${colorStyle}
      </div>
      <p style="font-size: 0.85em; color: #999;">ID: ${card.id}</p>
    `;

    return div;
  }

  // ============ 유틸 ============
  hexToRgb(hex) {
    const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
    if (result) {
      return {
        r: parseInt(result[1], 16),
        g: parseInt(result[2], 16),
        b: parseInt(result[3], 16)
      };
    }
    return { r: 200, g: 200, b: 200 };
  }

  escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
  }

  updateStatus(message) {
    this.statusText.textContent = message;
    setTimeout(() => {
      this.statusText.textContent = '준비 완료';
    }, 3000);
  }
}

// ============ 애플리케이션 초기화 ============
let app;

document.addEventListener('DOMContentLoaded', () => {
  app = new CardGameApp();
  console.log('카드 게임 에디터 시작됨');
});
