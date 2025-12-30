// ============================================
// 데모 데이터 로드 (개발 테스트용)
// ============================================

function loadDemoData() {
  // 기존 데이터 제거
  storage.clear();

  // 룰셋 1: 디지몬 카드게임
  const digimonSet = new RuleSet('디지몬 카드게임');
  
  digimonSet.addCard(new Card({
    name: '아구몬',
    effect: '공격력이 높은 초급 디지몬',
    numbers: { level: 2, hp: 50, attack: 30, cost: 1 },
    color: { r: 255, g: 127, b: 0 }
  }));

  digimonSet.addCard(new Card({
    name: '그레이몬',
    effect: '아구몬의 진화형, 중급 디지몬',
    numbers: { level: 4, hp: 100, attack: 60, cost: 3 },
    color: { r: 255, g: 80, b: 0 }
  }));

  digimonSet.addCard(new Card({
    name: '워그레이몬',
    effect: '궁극체 디지몬, 매우 강력함',
    numbers: { level: 6, hp: 200, attack: 120, cost: 7 },
    color: { r: 200, g: 0, b: 0 }
  }));

  // 룰셋 2: 유희왕 스타일
  const yugiohSet = new RuleSet('유희왕 스타일');
  
  yugiohSet.addCard(new Card({
    name: '블루아イズ 화이트 드래곤',
    effect: '전설적인 드래곤 몬스터',
    numbers: { level: 8, atk: 3000, def: 2500 },
    color: { r: 100, g: 149, b: 237 }
  }));

  yugiohSet.addCard(new Card({
    name: '어둠의 마술사',
    effect: '기본 마술사 몬스터',
    numbers: { level: 7, atk: 2500, def: 2100 },
    color: { r: 75, g: 0, b: 130 }
  }));

  // 룰셋 3: 포켓몬 TCG
  const pokemonSet = new RuleSet('포켓몬 TCG');
  
  pokemonSet.addCard(new Card({
    name: '피카츄',
    effect: '전기 타입, 인기 포켓몬',
    numbers: { hp: 40, damage: 20, retreat_cost: 1 },
    color: { r: 255, g: 206, b: 0 }
  }));

  pokemonSet.addCard(new Card({
    name: '라이츄',
    effect: '피카츄의 진화',
    numbers: { hp: 80, damage: 50, retreat_cost: 2 },
    color: { r: 255, g: 165, b: 0 }
  }));

  // 저장
  const allSets = [digimonSet, yugiohSet, pokemonSet];
  storage.saveRuleSets(allSets);

  console.log('✅ 데모 데이터 로드 완료');
  location.reload();
}

// 콘솔에서 호출 가능
console.log('💡 팁: loadDemoData() 호출하면 샘플 데이터가 로드됩니다.');
