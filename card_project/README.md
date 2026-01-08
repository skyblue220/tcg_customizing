# 카드 게임 에디터

> 로컬 저장 기반 카드 풀 편집 및 공유 시스템
> 저작권을 피하며 각 컴퓨터에서 독립적으로 관리되는 카드풀을 Base64로 인코딩하여 공유

## 📋 프로젝트 구조

```
card_project/
├── index.html          # 메인 HTML
├── style.css           # 스타일시트 (반응형 디자인)
├── main.js             # 메인 애플리케이션 로직
├── Card.js             # Card 클래스 (6가지 속성)
├── RuleSet.js          # RuleSet 클래스 (카드풀 관리)
├── GameStorage.js      # 저장소 관리 (LocalStorage)
├── demo.js             # 데모 데이터 로드 스크립트
└── README.md           # 이 파일
```

## 🚀 빠른 시작

### 1. 브라우저에서 열기

**방법 1: 직접 열기**
```bash
# 윈도우 탐색기에서 index.html을 더블클릭
```

**방법 2: 로컬 서버 사용 (권장)**
```bash
cd c:\Users\USER\Desktop\card_project
python -m http.server 8000
# 브라우저에서 http://localhost:8000 접속
```

### 2. 기본 사용법

#### 🎮 룰셋 생성
1. 화면 상단 "🎮 룰셋 관리" 섹션으로 이동
2. 룰셋 이름 입력 (예: "내 카드게임", "디지몬")
3. "+ 생성" 버튼 클릭

#### 📇 카드 추가
1. 화면 상단의 select 박스에서 룰셋 선택
2. "➕ 카드 추가" 섹션에서 카드 정보 입력:
   - **카드 이름** ⭐ 필수: `파이어드래곤`, `어둠의 마술사` 등
   - **효과**: 카드 설명 (선택사항)
   - **스탯** (JSON): `{"level": 5, "hp": 100}` 또는 `{"atk": 50, "def": 40}`
   - **색상**: 색상 선택기로 RGB 지정
3. "🔵 카드 추가" 버튼 클릭

#### 🗑️ 카드 삭제
- 각 카드 오른쪽의 "삭제" 버튼 클릭

#### 📤📥 카드풀 공유

**Export (공유 코드 생성)**
1. "📥 Export" 버튼 클릭
2. 나타난 모달에서 Base64 코드 표시
3. "📋 코드 복사" 버튼으로 복사
4. 다른 사람에게 공유

**Import (카드풀 가져오기)**
방법 1: 파일 업로드
- "📤 Import" 버튼 → Base64 파일 선택

방법 2: 코드 직접 입력
- 공유받은 Base64 코드를 "코드 직접 입력" 텍스트박스에 붙여넣기
- "🔗 코드에서 Import" 버튼 클릭
- ⚠️ **기존 카드 모두 삭제 후 새 카드로 대체됨**

### 3. 데모 데이터 로드

HTML에 이미 `<script src="demo.js"></script>`이 포함되어 있습니다.

브라우저 콘솔 (F12)에서:
```js
loadDemoData()
```

입력하면 샘플 데이터 (디지몬, 유희왕, 포켓몬 스타일 카드)가 로드됩니다.

## 📚 클래스 설명

### Card 클래스
```js
new Card({
  id,           // UUID (자동 생성 또는 지정)
  name,         // string: 카드 이름 (필수)
  effect,       // string: 카드 효과 설명 (선택사항)
  numbers,      // object: {level, hp, cost, ...} 자유형식 (선택사항)
  color         // object: {r, g, b} RGB 색상 (선택사항)
})
```

**특징:**
- `numbers`는 **완전히 자유로운 형식** (게임 규칙에 맞게 정의)
  - JSON 파싱에 실패하면 자동으로 `{}`로 대체 (카드 생성 계속됨)
  - 숫자, 문자열, 배열, 중첩 객체 모두 가능
- `color`는 RGB로 저장, 카드 디자인에 자동 반영
- `effect`는 텍스트만 저장 (저작권 안전성)
- `id`는 UUID로 자동 생성되어 고유성 보장

**메서드:**
```js
card.getColorString()  // RGB 색상을 CSS 문자열로 변환
card.toJSON()          // 직렬화 (저장/공유 용도)
```

### RuleSet 클래스
```js
const ruleset = new RuleSet('게임이름');
ruleset.addCard(card);           // 카드 추가
ruleset.removeCard(cardId);      // 카드 ID로 삭제 (반환: 성공 여부)
ruleset.getCard(cardId);         // 카드 ID로 조회
ruleset.getAllCards();           // 모든 카드 배열 반환 (사본)
```

**특징:**
- 각 RuleSet은 고유한 ID를 가짐
- 카드는 **반드시 특정 RuleSet에만 속함** (중복 불가)
- RuleSet 삭제 시 포함된 모든 카드도 함께 삭제

**메서드:**
```js
ruleset.toJSON()  // 직렬화 (저장/공유 용도)
```

### GameStorage 클래스
```js
storage.saveRuleSets(ruleSets)     // LocalStorage에 저장 (JSON 형식)
storage.loadRuleSets()              // LocalStorage에서 복원 (배열 반환)
storage.clear()                     // 저장소 초기화 (테스트 용도)
```

**특징:**
- **LocalStorage 기반** (브라우저 로컬 저장만 지원)
- 자동 직렬화/역직렬화 (JSON ↔ 객체)
- 페이지 새로고침 후에도 데이터 유지
- 저장소 키: `"rulesets"`

## 🎨 JSON 스탯 형식 가이드

### 필수 형식
- JSON은 **유효한 형식**이어야 합니다
- **큰따옴표("")** 사용 (작은따옴표 불가)
- 예시: `{"key": "value"}`, `{"level": 5}`

### 지원하는 데이터 타입
```json
// 숫자
{"level": 5, "hp": 100, "cost": 3}

// 문자열
{"name": "파이어드래곤", "type": "화염"}

// 불린 (true/false)
{"active": true, "passive": false}

// 배열
{"skills": ["공격", "방어", "회복"]}

// 중첩 객체
{"stats": {"hp": 100, "atk": 50}, "level": 5}

// 혼합
{"name": "드래곤", "level": 5, "is_legendary": true, "elements": ["불", "비행"]}
```

### 게임별 예시

**디지몬 카드게임**
```json
{"level": 3, "hp": 75, "attack": 40, "cost": 2}
```

**유희왕**
```json
{"level": 6, "atk": 2500, "def": 2100}
```

**포켓몬 TCG**
```json
{"hp": 60, "damage": 30, "retreat_cost": 1}
```

**커스텀 게임**
```json
{"element": "물", "rarity": "레어", "abilities": ["파도타기", "기원의파도"]}
```

### JSON 입력 시 주의사항
- ⚠️ **유효하지 않은 JSON은 자동으로 `{}`로 처리됩니다**
- 예: `{마법}` → 경고 메시지 표시 후 `{}` 사용

## 💾 데이터 저장 및 복원

### 저장 방식
- **위치**: 브라우저 LocalStorage
- **저장 형식**: JSON
- **저장 시점**: 카드 추가/삭제 시 자동
- **저장소 키**: `"rulesets"`

### 데이터 구조
```json
[
  {
    "id": "uuid-1",
    "name": "디지몬",
    "cards": [
      {
        "id": "uuid-card-1",
        "name": "아구몬",
        "effect": "공격력이 높음",
        "numbers": {"level": 2, "hp": 50},
        "color": {"r": 255, "g": 127, "b": 0}
      }
    ]
  }
]
```

### 복원
- 페이지 새로고침 시 **자동으로 복원**
- 브라우저 캐시 삭제 시 데이터 손실 주의

## 📤 Export/Import (카드풀 공유)

### Export 흐름
1. 룰셋 선택
2. "📥 Export" 버튼 클릭
3. 모달에서 Base64 코드 표시
4. "📋 코드 복사" 버튼으로 복사
5. 다른 사람에게 공유

### Import 흐름
1. 룰셋 선택
2. 공유받은 Base64 코드 준비
3. "📤 Import" 버튼으로:
   - 파일 업로드 (또는)
   - 코드 직접 입력 후 "🔗 코드에서 Import" 클릭
4. **기존 카드 모두 삭제 → 새 카드로 대체**

### 공유 방식
- **Base64 인코딩**: UTF-8 문자 완벽 지원
- **형식**: CSV → Base64 변환
- **장점**: 
  - 각 컴퓨터 독립적 저장 (저작권 안전)
  - 복사/붙여넣기만으로 공유 가능
  - 파일 포맷에 구애받지 않음

## 🔧 개발자 팁

### 브라우저 콘솔 디버깅 (F12)

**현재 상태 확인**
```js
// 모든 룰셋 보기
console.log(app.ruleSets);

// 현재 선택된 룰셋
console.log(app.currentRuleSet);

// 현재 룰셋의 모든 카드
console.log(app.currentRuleSet.cards);

// LocalStorage 직접 접근
console.log(JSON.parse(localStorage.getItem('rulesets')));
```

**저장소 초기화**
```js
storage.clear();
location.reload();
```

### 프로그래밍으로 카드 추가
```js
const card = new Card({
  name: '테스트 카드',
  effect: '이것은 테스트 카드입니다',
  numbers: {level: 1, hp: 10, custom: "데이터"},
  color: {r: 255, g: 0, b: 0}
});

app.currentRuleSet.addCard(card);
app.saveData();
app.renderCards();
```

### 프로그래밍으로 카드 삭제
```js
const cardId = app.currentRuleSet.cards[0].id;
app.currentRuleSet.removeCard(cardId);
app.saveData();
app.renderCards();
```

### Export/Import 프로그래밍 제어
```js
// Export: Base64 코드 생성
const csv = app.ruleSetToCSV(app.currentRuleSet);
const base64 = btoa(unescape(encodeURIComponent(csv)));
console.log(base64); // 공유 코드 출력

// Import: Base64 코드에서 카드 가져오기
app.onImportText(base64);
```

### 데모 데이터 로드
```js
loadDemoData(); // 콘솔에서 실행
```

## 🐛 트러블슈팅

### 카드가 추가되지 않음
1. 룰셋이 선택되었는지 확인
2. 카드 이름이 입력되었는지 확인
3. 브라우저 콘솔(F12)에서 오류 메시지 확인

### JSON 스탯 오류
- ⚠️ **자동 처리됨**: 유효하지 않은 JSON은 `{}`로 대체
- 유효한 형식: `{"key": "value"}` (큰따옴표 필수)

### Import 후 기존 카드가 남음
- **예상된 동작**: Import 시 기존 카드는 **모두 삭제**
- 특정 카드만 유지하려면 Export 전에 카드를 미리 정리할 것

### 데이터가 저장되지 않음
1. LocalStorage가 활성화되었는지 확인
2. 브라우저 개인정보 보호 모드 해제 시도
3. 콘솔에서 `app.saveData()` 수동 실행

## 📝 라이센스

자유롭게 수정/사용 가능합니다.

## 🎯 향후 계획

### 예정된 기능 (미구현)
- [ ] 룰셋별 필드 정의 (numbers 필드 커스터마이징)
- [ ] 카드 이미지 업로드
- [ ] 카드 상세 편집 모달
- [ ] CSV 파일 직접 다운로드
- [ ] 검색/필터 기능
- [ ] 클라우드 동기화 (Firebase 등)
- [ ] 덱 빌딩 기능

### 설계 철학
- **저작권 안전성**: 카드 텍스트만 저장 (이미지 없음)
- **독립성**: 각 컴퓨터에서 독립적 관리
- **공유 가능성**: Base64 코드로 간단히 공유
- **확장성**: JSON 형식으로 모든 게임 규칙 지원
