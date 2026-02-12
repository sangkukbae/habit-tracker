# UC-7: 데이터 영속성 (localStorage)

> PRD 참조: US-7 | Spec 참조: useLocalStorage

---

## 개요

사용자가 브라우저를 닫았다 다시 열어도 습관 목록과 체크 기록이 유지된다.

## 액터

- 사용자

## 사전 조건

- 이전 세션에서 습관 추가 및 체크 기록이 존재

## 기본 흐름 (Happy Path)

| 단계 | 사용자 행동 | 시스템 반응 |
|------|-----------|-----------|
| 1 | 습관 추가 / 체크 기록 등의 조작 수행 | 각 조작마다 localStorage에 즉시 저장 |
| 2 | 브라우저 탭 닫기 | - |
| 3 | 브라우저 다시 열고 앱 접속 | - |
| 4 | - | localStorage에서 `"habits"` 읽기 → JSON 파싱 |
| 5 | - | localStorage에서 `"checkRecords"` 읽기 → JSON 파싱 |
| 6 | - | 이전 세션의 습관 목록과 체크 기록이 복원됨 |
| 7 | - | 현재 월 기준으로 트래커 그리드 렌더링 |

## 대안 흐름

### A1: 첫 방문 (저장된 데이터 없음)

| 단계 | 사용자 행동 | 시스템 반응 |
|------|-----------|-----------|
| 4a | - | localStorage에 `"habits"` 키 없음 |
| 4b | - | 빈 배열 `[]`로 초기화 |
| 4c | - | 빈 상태 안내 메시지 표시 |

### A2: localStorage 데이터 손상

| 단계 | 사용자 행동 | 시스템 반응 |
|------|-----------|-----------|
| 4a | - | JSON 파싱 실패 (유효하지 않은 데이터) |
| 4b | - | 해당 키를 초기값(빈 배열)으로 리셋 |
| 4c | - | 콘솔에 경고 로그 출력 |

### A3: 페이지 새로고침

| 단계 | 사용자 행동 | 시스템 반응 |
|------|-----------|-----------|
| 1a | F5 또는 브라우저 새로고침 버튼 클릭 | 앱 재로드 |
| 1b | - | localStorage에서 데이터 복원 (기본 흐름과 동일) |

## 저장 시점

| 사용자 동작 | 저장되는 데이터 | localStorage 키 |
|------------|---------------|----------------|
| 습관 추가 | habits 배열 | `"habits"` |
| 습관 삭제 | habits 배열 + checkRecords 배열 | `"habits"`, `"checkRecords"` |
| 체크 토글 | checkRecords 배열 | `"checkRecords"` |

## 저장 메커니즘

```
useLocalStorage 훅 동작:

1. 초기화:
   const stored = localStorage.getItem(key)
   state = stored ? JSON.parse(stored) : initialValue

2. 상태 변경 시:
   setState(newValue)
   localStorage.setItem(key, JSON.stringify(newValue))

3. 에러 처리:
   try { JSON.parse(stored) }
   catch { return initialValue }  // 손상 데이터 → 초기값 복원
```

## 관련 컴포넌트

- `useLocalStorage<T>` → 모든 저장/복원 로직 담당
- `useHabits` → `useLocalStorage<Habit[]>("habits", [])` 사용
- `useCheckRecords` → `useLocalStorage<CheckRecord[]>("checkRecords", [])` 사용

## localStorage 상태 예시

```json
// localStorage["habits"]
[
  { "id": "550e8400-...", "name": "운동하기", "createdAt": "2026-02-01T09:00:00.000Z" },
  { "id": "6ba7b810-...", "name": "독서 30분", "createdAt": "2026-02-01T09:05:00.000Z" }
]

// localStorage["checkRecords"]
[
  { "habitId": "550e8400-...", "date": "2026-02-01" },
  { "habitId": "550e8400-...", "date": "2026-02-03" },
  { "habitId": "6ba7b810-...", "date": "2026-02-02" }
]
```

## 검증 조건 (Acceptance Criteria)

- [ ] 습관 추가 후 새로고침해도 습관이 유지된다
- [ ] 체크 기록 후 새로고침해도 체크 상태가 유지된다
- [ ] 습관 삭제 후 새로고침해도 삭제된 상태가 유지된다
- [ ] 브라우저를 완전히 닫았다 다시 열어도 데이터가 유지된다
- [ ] 첫 방문 시 빈 상태로 정상 동작한다
- [ ] localStorage 데이터가 손상되어도 앱이 크래시되지 않고 초기 상태로 복원된다
- [ ] 모든 데이터 변경은 즉시 localStorage에 반영된다 (지연 저장 없음)
