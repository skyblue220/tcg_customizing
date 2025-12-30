# 카드 게임 에디터

> 룰셋별 카드 편집 시스템

## 📋 프로젝트 구조

```
card_project/
├── index.html          # 메인 HTML
├── style.css           # 스타일시트
├── main.js             # 메인 앱 로직
├── Card.js             # Card 클래스
├── RuleSet.js          # RuleSet 클래스
├── GameStorage.js      # 저장소 관리 (LocalStorage)
├── demo.js             # 데모 데이터 로드 (선택)
└── README.md           # 이 파일
```

## 🚀 빠른 시작

### 1. 브라우저에서 열기
```bash
# 윈도우 탐색기에서 index.html을 더블클릭하거나,
# Live Server 같은 확장으로 열기
```

### 2. 기본 사용법

#### 🎮 룰셋 생성
- 입력창에 룰셋 이름 입력 (예: "내 카드게임")
- "+ 생성" 버튼 클릭

#### 📇 카드 추가
1. 룰셋 선택
2. 카드 정보 입력:
   - **카드 이름**: 텍스트
   - **효과**: 카드 설명
   - **스탯** (JSON): `{"level": 5, "hp": 100, "cost": 3}`
   - **색상**: 색상 선택기
3. "🔵 카드 추가" 클릭

#### 🗑️ 카드 삭제
- 카드의 "삭제" 버튼 클릭

### 3. 데모 데이터 로드 (선택)
HTML에 다음을 추가하면:
```html
<script src="demo.js"></script>
```

브라우저 콘솔에서:
```js
loadDemoData()
```

## 📚 클래스 설명

### Card 클래스
```js
new Card({
  id,           // UUID (자동 생성 또는 지정)
  name,         // string: 카드 이름
  effect,       // string: 카드 효과 설명
  numbers,      // object: {level, hp, cost, ...} 자유형식
  color         // object: {r, g, b}
})
```

**특징:**
- `numbers`는 자유로운 형식 (게임 규칙에 맞게)
- `color`는 RGB로 저장, 나중에 CSS에 적용 가능
- `effect`는 텍스트만 저장 (실행 로직 아님)

### RuleSet 클래스
```js
const ruleset = new RuleSet('게임이름');
ruleset.addCard(card);        // 카드 추가
ruleset.removeCard(cardId);   // 카드 삭제
ruleset.getCard(cardId);      // 카드 조회
ruleset.getAllCards();        // 모든 카드 조회
```

**특징:**
- 각 룰셋은 고유한 ID를 가짐
- 카드는 반드시 특정 RuleSet에 속함

### GameStorage 클래스
```js
storage.saveRuleSets(ruleSets);    // LocalStorage에 저장
storage.loadRuleSets();             // LocalStorage에서 복원
storage.clear();                    // 저장소 초기화
```

**특징:**
- LocalStorage 기반 (브라우저 로컬 저장)
- 자동 직렬화/역직렬화

## 🎨 JSON 스탯 예제

### 디지몬 스타일
```json
{"level": 3, "hp": 75, "attack": 40, "cost": 2}
```

### 유희왕 스타일
```json
{"level": 6, "atk": 2500, "def": 2100}
```

### 포켓몬 TCG
```json
{"hp": 60, "damage": 30, "retreat_cost": 1}
```

→ 자유롭게 정의 가능!

## 💾 데이터 저장

- **저장 위치**: 브라우저 LocalStorage
- **저장 형식**: JSON
- **자동 저장**: 카드 추가/삭제 시 자동으로 저장됨
- **복원**: 페이지 새로고침 시 자동으로 복원됨

## 🔧 개발자 팁

### 브라우저 콘솔에서 데이터 확인
```js
// 모든 룰셋 보기
console.log(app.ruleSets);

// 현재 선택된 룰셋
console.log(app.currentRuleSet);

// LocalStorage 직접 접근
console.log(JSON.parse(localStorage.getItem('rulesets')));
```

### 프로그래밍으로 카드 추가
```js
const card = new Card({
  name: '테스트 카드',
  effect: '이것은 테스트',
  numbers: {level: 1, hp: 10},
  color: {r: 255, g: 0, b: 0}
});

app.currentRuleSet.addCard(card);
app.saveData();
app.renderCards();
```

## 📝 라이센스

자유롭게 수정/사용 가능

## 🎯 다음 단계 (예정)

- [ ] 룰셋별 필드 정의 (numbers 필드 커스터마이징)
- [ ] 카드 이미지 업로드
- [ ] 카드 상세 편집 모달
- [ ] CSV 내보내기/가져오기
- [ ] 클라우드 동기화 (Firebase 등)
