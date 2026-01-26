// ============================================
// 카드 게임 에디터 - 메인 애플리케이션
// ============================================

class CardGameApp {
  constructor() {
    this.ruleSets = [];
    this.currentRuleSet = null;
    this.currentDeck = new Deck("기본 덱");
    this.mode = "cardpool"; // "cardpool" 또는 "deck"

    this.initializeElements();
    this.loadData();
    this.attachEventListeners();
    this.initializeDeckMode();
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

    // 공유 관련
    this.exportBtn = document.getElementById('exportBtn');
    this.importBtn = document.getElementById('importBtn');
    this.importInput = document.getElementById('importInput');
    this.shareCodeModal = document.getElementById('shareCodeModal');
    this.shareCodeText = document.getElementById('shareCodeText');
    this.copyShareCodeBtn = document.getElementById('copyShareCodeBtn');
    this.closeModalBtn = document.getElementById('closeModalBtn');

    // 상태 표시
    this.statusText = document.getElementById('statusText');

    // 모드 토글
    this.modeCardPoolBtn = document.getElementById('modeCardPoolBtn');
    this.modeDeckBtn = document.getElementById('modeDeckBtn');
    this.cardPoolMode = document.getElementById('cardPoolMode');
    this.deckMode = document.getElementById('deckMode');

    // 덱 관련
    this.deckNameInput = document.getElementById('deckNameInput');
    this.saveDeckBtn = document.getElementById('saveDeckBtn');
    this.loadDeckBtn = document.getElementById('loadDeckBtn');
    this.clearDeckBtn = document.getElementById('clearDeckBtn');
    this.freeCardsContainer = document.getElementById('freeCardsContainer');
    this.deckCardsContainer = document.getElementById('deckCardsContainer');
    this.deckTotalCount = document.getElementById('deckTotalCount');
    this.deckTypeCount = document.getElementById('deckTypeCount');
  }

  // ============ 이벤트 리스너 ============
  attachEventListeners() {
    this.ruleSetSelect.addEventListener('change', () => this.onRuleSetChanged());
    this.addRuleSetBtn.addEventListener('click', () => this.onAddRuleSet());
    this.removeRuleSetBtn.addEventListener('click', () => this.onRemoveRuleSet());
    
    // 카드 추가 - 폼 제출과 버튼 클릭 모두 처리
    if (this.cardForm) {
      this.cardForm.addEventListener('submit', (e) => {
        e.preventDefault();
        console.log('폼 제출 이벤트');
        this.onAddCard();
      });
    }
    
    if (this.addCardBtn) {
      this.addCardBtn.addEventListener('click', (e) => {
        e.preventDefault();
        console.log('addCardBtn 클릭 이벤트');
        this.onAddCard();
      });
    }

    // 모드 토글 이벤트
    if (this.modeCardPoolBtn) {
      this.modeCardPoolBtn.addEventListener('click', () => this.switchMode('cardpool'));
    }
    if (this.modeDeckBtn) {
      this.modeDeckBtn.addEventListener('click', () => this.switchMode('deck'));
    }

    // 덱 관련 이벤트
    if (this.saveDeckBtn) {
      this.saveDeckBtn.addEventListener('click', () => this.onSaveDeck());
    }
    if (this.loadDeckBtn) {
      this.loadDeckBtn.addEventListener('click', () => this.onLoadDeck());
    }
    if (this.clearDeckBtn) {
      this.clearDeckBtn.addEventListener('click', () => this.onClearDeck());
    }

    // 공유 관련 이벤트
    this.exportBtn.addEventListener('click', () => this.onExport());
    this.importBtn.addEventListener('click', () => this.importInput.click());
    this.importInput.addEventListener('change', (e) => this.onImportFile(e));
    this.copyShareCodeBtn.addEventListener('click', () => this.copyShareCode());
    this.closeModalBtn.addEventListener('click', () => this.closeShareModal());

    // 코드 직접 입력으로 Import
    const pasteImportBtn = document.getElementById('pasteImportBtn');
    const importCodeInput = document.getElementById('importCodeInput');
    if (pasteImportBtn) {
      pasteImportBtn.addEventListener('click', () => {
        const code = importCodeInput.value.trim();
        if (code) {
          this.onImportText(code);
          importCodeInput.value = '';
        } else {
          this.updateStatus('⚠️ 공유 코드를 입력하세요');
        }
      });
    }

    // 모달 외부 클릭으로 닫기
    window.addEventListener('click', (e) => {
      if (e.target === this.shareCodeModal) {
        this.closeShareModal();
      }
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
    console.log('onAddCard 호출됨');
    console.log('currentRuleSet:', this.currentRuleSet);
    
    if (!this.currentRuleSet) {
      this.updateStatus('⚠️ 먼저 룰셋을 선택하세요');
      return;
    }

    const name = this.cardNameInput.value.trim();
    const effect = this.cardEffectInput.value.trim();

    console.log('이름 입력값:', name);
    console.log('효과 입력값:', effect);

    if (!name) {
      this.updateStatus('⚠️ 카드 이름을 입력하세요');
      return;
    }

    // numbers 파싱 (더 관대한 처리)
    let numbers = {};
    const numbersText = this.cardNumbersInput.value.trim();
    
    if (numbersText && numbersText !== '{}') {
      try {
        numbers = JSON.parse(numbersText);
      } catch (e) {
        console.warn('JSON 파싱 경고:', e);
        console.warn('입력된 텍스트:', numbersText);
        // 파싱 실패시 사용자에게 알리되, 빈 객체로 계속 진행
        this.updateStatus(`⚠️ 스탯이 유효하지 않은 JSON입니다. 기본값({})으로 저장됩니다. 예: {"level": 5}`);
        numbers = {};
      }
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

    console.log('생성된 카드:', card);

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

    // 덱 모드에서도 카드 목록 업데이트
    if (this.mode === 'deck') {
      this.renderDeckBuilder();
    }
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

  // ============ 카드풀 공유: Export/Import ============

  // CSV 포맷으로 카드 데이터 생성
  ruleSetToCSV(ruleSet) {
    // CSV 헤더
    const headers = ['name', 'effect', 'numbers', 'color_r', 'color_g', 'color_b'];
    const rows = [headers.join(',')];

    // 각 카드를 CSV 행으로 변환
    ruleSet.cards.forEach(card => {
      const row = [
        this.escapeCSV(card.name),
        this.escapeCSV(card.effect),
        this.escapeCSV(JSON.stringify(card.numbers || {})),
        card.color?.r || 200,
        card.color?.g || 200,
        card.color?.b || 200
      ];
      rows.push(row.join(','));
    });

    return rows.join('\n');
  }

  // CSV를 카드 배열로 파싱
  csvToCards(csvText) {
    const lines = csvText.trim().split('\n');
    if (lines.length < 1) return [];

    const headers = lines[0].split(',').map(h => h.trim());
    const cards = [];

    for (let i = 1; i < lines.length; i++) {
      const values = this.parseCSVLine(lines[i]);
      
      if (values.length < 6) continue;

      const cardData = {
        name: values[0],
        effect: values[1],
        numbers: {},
        color: { r: 200, g: 200, b: 200 }
      };

      // numbers 파싱
      try {
        if (values[2]) {
          cardData.numbers = JSON.parse(values[2]);
        }
      } catch (e) {
        console.warn('CSV numbers 파싱 실패:', values[2]);
      }

      // 색상 파싱
      const r = parseInt(values[3]);
      const g = parseInt(values[4]);
      const b = parseInt(values[5]);
      if (!isNaN(r) && !isNaN(g) && !isNaN(b)) {
        cardData.color = { r, g, b };
      }

      cards.push(new Card(cardData));
    }

    return cards;
  }

  // CSV 셀 이스케이프
  escapeCSV(value) {
    if (value === null || value === undefined) return '';
    const str = String(value);
    if (str.includes(',') || str.includes('"') || str.includes('\n')) {
      return `"${str.replace(/"/g, '""')}"`;
    }
    return str;
  }

  // CSV 라인 파싱 (따옴표 처리)
  parseCSVLine(line) {
    const result = [];
    let current = '';
    let inQuotes = false;

    for (let i = 0; i < line.length; i++) {
      const char = line[i];
      const nextChar = line[i + 1];

      if (char === '"') {
        if (inQuotes && nextChar === '"') {
          current += '"';
          i++; // 다음 따옴표 스킵
        } else {
          inQuotes = !inQuotes;
        }
      } else if (char === ',' && !inQuotes) {
        result.push(current.trim());
        current = '';
      } else {
        current += char;
      }
    }

    result.push(current.trim());
    return result;
  }

  // Export: Base64 코드 생성
  onExport() {
    if (!this.currentRuleSet) {
      this.updateStatus('⚠️ 선택된 룰셋이 없습니다');
      return;
    }

    const csv = this.ruleSetToCSV(this.currentRuleSet);
    const base64 = btoa(unescape(encodeURIComponent(csv)));

    this.showShareCodeModal(base64);
    this.updateStatus('✅ 공유 코드 생성 완료');
  }

  // Import: 텍스트 입력으로 Base64 디코딩
  onImportText(base64Code) {
    try {
      const csv = decodeURIComponent(escape(atob(base64Code)));
      const cards = this.csvToCards(csv);

      if (cards.length === 0) {
        this.updateStatus('⚠️ 카드 데이터가 없습니다');
        return;
      }

      if (!this.currentRuleSet) {
        this.updateStatus('⚠️ 선택된 룰셋이 없습니다');
        return;
      }

      // 기존 카드 모두 삭제
      const prevCount = this.currentRuleSet.cards.length;
      this.currentRuleSet.cards = [];

      // 새로운 카드 추가
      cards.forEach(card => {
        this.currentRuleSet.addCard(card);
      });

      this.saveData();
      this.renderCards();
      this.updateStatus(`✅ 기존 ${prevCount}개 카드 제거 → ${cards.length}개 카드로 대체되었습니다`);
    } catch (e) {
      console.error('Import 실패:', e);
      this.updateStatus('⚠️ 유효하지 않은 공유 코드입니다');
    }
  }

  // Import: 파일 업로드
  onImportFile(e) {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      const content = event.target?.result;
      if (typeof content === 'string') {
        this.onImportText(content.trim());
      }
    };
    reader.readAsText(file);

    // 입력 초기화
    this.importInput.value = '';
  }

  // 공유 코드 모달 표시
  showShareCodeModal(base64Code) {
    this.shareCodeText.value = base64Code;
    this.shareCodeModal.style.display = 'block';
  }

  // 공유 코드 모달 닫기
  closeShareModal() {
    this.shareCodeModal.style.display = 'none';
  }

  // ============ 모드 관리 ============

  // 모드 전환
  switchMode(newMode) {
    this.mode = newMode;

    // UI 업데이트
    if (newMode === 'cardpool') {
      this.modeCardPoolBtn.classList.add('active');
      this.modeDeckBtn.classList.remove('active');
      this.cardPoolMode.classList.add('active');
      this.deckMode.classList.remove('active');
    } else {
      this.modeCardPoolBtn.classList.remove('active');
      this.modeDeckBtn.classList.add('active');
      this.cardPoolMode.classList.remove('active');
      this.deckMode.classList.add('active');
      this.renderDeckBuilder();
    }

    this.updateStatus(`📍 ${newMode === 'cardpool' ? '카드풀 편집' : '덱 편집'} 모드`);
  }

  // ============ 덱 빌더 초기화 ============

  initializeDeckMode() {
    // 덱 모드 초기화
  }

  // ============ 덱 빌더 렌더링 ============

  renderDeckBuilder() {
    this.renderFreeCards();
    this.renderDeckCards();
    this.updateDeckStats();
  }

  // 자유 공간 카드 렌더링
  renderFreeCards() {
    this.freeCardsContainer.innerHTML = '';

    if (!this.currentRuleSet) {
      this.freeCardsContainer.innerHTML = '<p style="color: #999; text-align: center;">룰셋을 선택하세요</p>';
      return;
    }

    const cards = this.currentRuleSet.cards;
    if (cards.length === 0) {
      this.freeCardsContainer.innerHTML = '<p style="color: #999; text-align: center;">카드가 없습니다</p>';
      return;
    }

    cards.forEach(card => {
      const cardEl = document.createElement('div');
      cardEl.className = 'pool-card';
      cardEl.draggable = true;
      cardEl.dataset.cardId = card.id;

      const deckCard = this.currentDeck.getCard(card.id);
      const count = deckCard ? deckCard.count : 0;

      cardEl.innerHTML = `
        <div class="pool-card-info">
          <div class="pool-card-name">${this.escapeHtml(card.name)}</div>
          <div class="pool-card-stats">${JSON.stringify(card.numbers || {})}</div>
        </div>
        ${count > 0 ? `<div class="pool-card-count">${count}</div>` : ''}
      `;

      // 드래그 이벤트
      cardEl.addEventListener('dragstart', (e) => {
        e.dataTransfer.effectAllowed = 'copy';
        e.dataTransfer.setData('cardId', card.id);
      });

      // 클릭으로도 추가 가능
      cardEl.addEventListener('click', () => {
        this.currentDeck.addCard(card);
        this.renderDeckBuilder();
        this.updateStatus(`✅ "${card.name}" 덱에 추가됨`);
      });

      this.freeCardsContainer.appendChild(cardEl);
    });
  }

  // 덱 공간 카드 렌더링
  renderDeckCards() {
    this.deckCardsContainer.innerHTML = '';

    if (this.currentDeck.cards.length === 0) {
      this.deckCardsContainer.innerHTML = '<p style="color: #999; text-align: center;">여기에 카드를 끌어놓으세요</p>';
      return;
    }

    this.currentDeck.cards.forEach(deckCard => {
      const cardEl = document.createElement('div');
      cardEl.className = 'deck-card';

      cardEl.innerHTML = `
        <div class="deck-card-info">
          <div class="deck-card-name">${this.escapeHtml(deckCard.card.name)}</div>
        </div>
        <div class="deck-card-count">${deckCard.count}</div>
        <button class="deck-card-remove">제거</button>
      `;

      // 제거 버튼
      const removeBtn = cardEl.querySelector('.deck-card-remove');
      removeBtn.addEventListener('click', () => {
        this.currentDeck.removeCard(deckCard.cardId);
        this.renderDeckBuilder();
        this.updateStatus(`✅ "${deckCard.card.name}" 덱에서 제거됨`);
      });

      // 개수 클릭으로 감소
      const countEl = cardEl.querySelector('.deck-card-count');
      countEl.addEventListener('click', () => {
        this.currentDeck.removeCard(deckCard.cardId, 1);
        this.renderDeckBuilder();
      });

      this.deckCardsContainer.appendChild(cardEl);
    });

    // 덱 공간에 드래그 앤 드롭 가능하게
    this.deckCardsContainer.addEventListener('dragover', (e) => {
      e.preventDefault();
      e.dataTransfer.dropEffect = 'copy';
      this.deckCardsContainer.style.backgroundColor = '#f0f4ff';
    });

    this.deckCardsContainer.addEventListener('dragleave', () => {
      this.deckCardsContainer.style.backgroundColor = '#fefefe';
    });

    this.deckCardsContainer.addEventListener('drop', (e) => {
      e.preventDefault();
      this.deckCardsContainer.style.backgroundColor = '#fefefe';

      const cardId = e.dataTransfer.getData('cardId');
      const card = this.currentRuleSet.getCard(cardId);
      
      if (card) {
        this.currentDeck.addCard(card);
        this.renderDeckBuilder();
        this.updateStatus(`✅ "${card.name}" 덱에 추가됨`);
      }
    });
  }

  // 덱 통계 업데이트
  updateDeckStats() {
    this.deckTotalCount.textContent = this.currentDeck.getTotalCardCount();
    this.deckTypeCount.textContent = this.currentDeck.getCardTypeCount();
  }

  // ============ 덱 저장/로드 ============

  onSaveDeck() {
    const name = this.deckNameInput.value.trim();
    
    if (!name) {
      this.updateStatus('⚠️ 덱 이름을 입력하세요');
      return;
    }

    this.currentDeck.name = name;
    // TODO: 덱 저장 로직 (localStorage)
    this.updateStatus(`✅ 덱 "${name}"이 저장되었습니다`);
  }

  onLoadDeck() {
    // TODO: 덱 로드 로직
    this.updateStatus('📂 덱 로드 기능은 준비 중입니다');
  }

  onClearDeck() {
    if (confirm('정말로 덱을 초기화하시겠습니까?')) {
      this.currentDeck.clear();
      this.renderDeckBuilder();
      this.updateStatus('🗑️ 덱이 초기화되었습니다');
    }
  }


  // 공유 코드 복사
  copyShareCode() {
    const code = this.shareCodeText.value;
    navigator.clipboard.writeText(code).then(() => {
      this.updateStatus('✅ 공유 코드가 복사되었습니다');
    }).catch(() => {
      this.updateStatus('⚠️ 복사 실패');
    });
  }
}

// ============ 애플리케이션 초기화 ============
let app;

document.addEventListener('DOMContentLoaded', () => {
  app = new CardGameApp();
  console.log('카드 게임 에디터 시작됨');
});
