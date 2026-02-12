# Habit Tracker - Technical Specification

> 기반 문서: [prd.md](./prd.md)

---

## 1. 기술 스택 (Tech Stack)

| 구분 | 기술 | 버전 |
|------|------|------|
| 프레임워크 | React | 19.x |
| 언어 | TypeScript | 5.x |
| 빌드 도구 | Vite | 6.x |
| UI 라이브러리 | shadcn/ui | latest |
| 스타일링 | Tailwind CSS | 4.x |
| 유틸리티 | date-fns | 4.x |
| 아이콘 | Lucide React | latest |
| 저장소 | localStorage | - |

---

## 1.1 관련 파일 검토 결과 (2026-02-11)

주간/월간 분리 요구를 기준으로 현재 구현 상태를 점검했다.

| 파일 | 현재 상태 (As-Is) | 변경 방향 (To-Be) |
|------|-------------------|-------------------|
| `src/App.tsx` | `MonthlyTracker`를 직접 사용 | 주/월 통합 트래커(`HabitTracker`)로 교체 |
| `src/components/tracker/MonthlyTracker.tsx` | `monthYear` 상태만 관리 | `viewMode + weekStart + monthYear` 통합 관리 |
| `src/components/tracker/MonthNavigator.tsx` | 월 이동 전용 UI | 주/월 공용 네비게이터로 확장(또는 `PeriodNavigator` 신설) |
| `src/components/tracker/TrackerGrid.tsx` | 월 날짜 헤더(1~말일)만 지원 | 주(월~일 7열)/월(1~말일) 헤더 분기 |
| `src/components/tracker/TrackerRow.tsx` | `monthlyRate`만 표시 | `rate` 기반 주간/월간 공통 표시 |
| `src/hooks/useCheckRecords.ts` | `getMonthlyRate`만 제공 | `getWeeklyRate` 추가 |
| `src/lib/date-utils.ts` | 월간 유틸리티 중심 | 주간 유틸리티(주 시작일/주 날짜/주간 경과일) 추가 |

---

## 2. 디자인 시스템 (Design System)

### 2.1 디자인 컨셉

레퍼런스 이미지 기반의 **모노크롬 미니멀** 디자인을 적용한다.

- **컬러 팔레트**: 무채색 중심 (흰색, 회색, 검정)
- **셀 스타일**: 둥근 모서리의 정사각형 (rounded-lg)
- **체크 표시**: X 마크 아이콘 (Lucide `X` icon)
- **레이아웃**: 카드 기반 섹션 분리
- **타이포그래피**: 헤더는 굵은 큰 텍스트, 본문은 깔끔한 산세리프

### 2.2 컬러 토큰

```
--background:       #FFFFFF     (앱 배경)
--foreground:       #0A0A0A     (기본 텍스트)
--card:             #FFFFFF     (카드 배경)
--card-foreground:  #0A0A0A     (카드 텍스트)
--muted:            #F5F5F5     (비활성 셀 배경)
--muted-foreground: #A3A3A3     (비활성 텍스트)
--border:           #E5E5E5     (테두리)
--primary:          #171717     (체크 완료 셀 배경)
--primary-foreground:#FAFAFA    (체크 완료 셀 아이콘)
--accent:           #F5F5F5     (오늘 날짜 하이라이트)
--destructive:      #DC2626     (삭제 관련)
```

### 2.3 사용할 shadcn/ui 컴포넌트

| 컴포넌트 | 용도 |
|----------|------|
| `Card`, `CardHeader`, `CardContent` | 습관 추가 영역, 습관 트래커 섹션 |
| `Button` | 추가, 삭제, 월 이동 버튼 |
| `Input` | 습관 이름 입력 |
| `Dialog`, `DialogTrigger`, `DialogContent` | 습관 삭제 확인 |
| `Progress` | 습관별 주간/월간 달성률 바 |
| `Tooltip` | 날짜 셀 호버 시 날짜 정보 표시 |

---

## 3. 프로젝트 구조 (Project Structure)

```
src/
├── App.tsx                        # 루트 컴포넌트
├── components/
│   ├── ui/                        # shadcn/ui 컴포넌트 (auto-generated)
│   │   ├── button.tsx
│   │   ├── card.tsx
│   │   ├── dialog.tsx
│   │   ├── input.tsx
│   │   ├── progress.tsx
│   │   └── tooltip.tsx
│   ├── layout/
│   │   └── Header.tsx             # 앱 헤더 (타이틀)
│   ├── habit/
│   │   ├── HabitForm.tsx          # 습관 추가 폼
│   │   └── HabitDeleteDialog.tsx  # 습관 삭제 확인 다이얼로그
│   ├── dashboard/
│   │   ├── DashboardSection.tsx   # 대시보드 2×2 그리드 컨테이너
│   │   └── StatCard.tsx           # 개별 통계 카드
│   └── tracker/
│       ├── MonthlyTracker.tsx     # 현재 월별 전용 컨테이너 (리팩터링 대상)
│       ├── MonthNavigator.tsx     # 현재 월별 네비게이터 (리팩터링 대상)
│       ├── HabitTracker.tsx       # 목표: 주/월 모드 관리 컨테이너
│       ├── ViewModeToggle.tsx     # 목표: pill-style Weekly/Monthly 토글
│       ├── PeriodNavigator.tsx    # 목표: 주/월 네비게이션
│       ├── TrackerGrid.tsx        # 습관 x 날짜 그리드 테이블 (viewMode 지원)
│       ├── TrackerRow.tsx         # 개별 습관 행 (이름 + 셀들 + 달성률)
│       ├── TrackerCell.tsx        # 개별 날짜 셀 (체크/해제 토글)
│       └── ProgressBar.tsx        # 달성률 표시 바
├── hooks/
│   ├── useHabits.ts               # 습관 CRUD 로직
│   ├── useCheckRecords.ts         # 체크 기록 토글/조회 로직 (getWeeklyRate 포함)
│   ├── useDashboardStats.ts       # 대시보드 통계 계산 훅
│   └── useLocalStorage.ts         # localStorage 동기화 훅
├── lib/
│   ├── utils.ts                   # cn() 등 shadcn 유틸리티
│   ├── constants.ts               # MAX_HABITS, STORAGE_KEY_VIEW_MODE 등 상수
│   └── date-utils.ts              # 주별/월별 날짜 계산 유틸리티
├── types/
│   └── index.ts                   # Habit, CheckRecord 타입 정의
├── index.css                      # Tailwind + shadcn 글로벌 스타일
└── main.tsx                       # 엔트리 포인트
```

---

## 4. 타입 정의 (Type Definitions)

### types/index.ts

```typescript
export interface Habit {
  id: string;
  name: string;
  createdAt: string; // ISO 8601
}

export interface CheckRecord {
  habitId: string;
  date: string; // "YYYY-MM-DD"
}

// 보기 모드
export type ViewMode = 'weekly' | 'monthly';

// 주 범위
export interface WeekRange {
  start: string; // "YYYY-MM-DD" (Monday)
  end: string;   // "YYYY-MM-DD" (Sunday)
}

// 월별 트래커에서 사용하는 현재 월 상태
export interface MonthYear {
  year: number;
  month: number; // 0-indexed (0 = January)
}

// 동기부여 대시보드 통계
export interface DashboardStats {
  avgComplete: number;    // 월평균 완료 습관 수 (소수점 1자리)
  avgIncomplete: number;  // 월평균 미완료 습관 수 (소수점 1자리)
  longestStreak: number;  // 최장 연속 일수 (정수, 전체 기간)
  currentStreak: number;  // 현재 연속 일수 (정수)
}
```

---

## 5. 핵심 훅 설계 (Custom Hooks)

### 5.1 useLocalStorage<T>

```typescript
function useLocalStorage<T>(key: string, initialValue: T): [T, (value: T | ((prev: T) => T)) => void]
```

- localStorage에서 값을 읽어 초기 상태를 설정한다.
- 상태가 변경될 때마다 localStorage에 동기화한다.
- JSON 직렬화/역직렬화를 내부에서 처리한다.

### 5.2 useHabits

```typescript
function useHabits(): {
  habits: Habit[];
  addHabit: (name: string) => { success: boolean; error?: string };
  deleteHabit: (id: string) => void;
  canAddMore: boolean; // habits.length < MAX_HABITS
}
```

- 내부적으로 `useLocalStorage<Habit[]>("habits", [])`를 사용한다.
- `addHabit`: 이름 중복 검사 + 최대 개수 검사 후 추가. UUID 생성에는 `crypto.randomUUID()`를 사용한다.
- `deleteHabit`: 습관 삭제 시 해당 habitId의 체크 기록도 함께 삭제한다.

### 5.3 useCheckRecords

```typescript
function useCheckRecords(): {
  checkRecords: CheckRecord[];
  toggleCheck: (habitId: string, date: string) => void;
  isChecked: (habitId: string, date: string) => boolean;
  getMonthlyRate: (habitId: string, year: number, month: number) => number;
  getWeeklyRate: (habitId: string, weekStart: string, elapsedDays: number) => number;
  deleteRecordsByHabitId: (habitId: string) => void;
}
```

- `toggleCheck`: 해당 habitId + date 조합이 존재하면 제거, 없으면 추가한다.
- `isChecked`: 특정 습관-날짜 조합의 체크 여부를 반환한다.
- `getMonthlyRate`: 해당 월의 달성률(%)을 계산한다.
  - 현재 월: 분모 = 오늘 날짜 (1일~오늘)
  - 과거 월: 분모 = 해당 월의 총 일수
  - 미래 월: 0%
- `getWeeklyRate`: 해당 주의 달성률(%)을 계산한다.
  - `weekStart`: 주의 월요일 날짜 ("YYYY-MM-DD")
  - `elapsedDays`: `date-utils.getWeekElapsedDays(weekStart)`로 계산한 분모 값
  - 현재 주: 분모 = 월요일~오늘 (경과 일수)
  - 과거 주: 분모 = 7
  - 미래 주: 0%

### 5.4 useDashboardStats

```typescript
function useDashboardStats(habits: Habit[], checkRecords: CheckRecord[]): DashboardStats
```

- 입력: `habits` (전체 습관 목록), `checkRecords` (전체 체크 기록)
- 출력: `DashboardStats` 객체
- 내부적으로 `useMemo`를 사용하여 habits/checkRecords가 변경될 때만 재계산한다.

**통계 계산 로직:**

1. **avgComplete (월평균 완료)**
   - 현재 월의 각 경과일(1일~오늘)에 대해, 해당 날짜에 체크된 습관 수를 합산한다.
   - 합산값 ÷ 경과 일수 = 월평균 완료 (소수점 1자리 반올림).
   - 경과 일수가 0이면 0을 반환한다.

2. **avgIncomplete (월평균 미완료)**
   - 전체 습관 수 − avgComplete (소수점 1자리 반올림).
   - 습관이 0개이면 0을 반환한다.

3. **longestStreak (최장 연속)**
   - 전체 기간의 모든 날짜를 탐색한다.
   - 어떤 날에 모든 습관이 체크되었으면 연속 카운트를 증가시키고, 그렇지 않으면 리셋한다.
   - 최대값을 기록한다. 습관이 0개이면 0을 반환한다.

4. **currentStreak (현재 연속)**
   - 오늘 날짜에 모든 습관이 체크되었으면 오늘부터, 그렇지 않으면 어제부터 과거 방향으로 탐색한다.
   - 모든 습관이 체크된 연속 일수를 카운트한다.
   - 습관이 0개이면 0을 반환한다.

---

## 6. 컴포넌트 상세 설계 (Component Specs)

### 6.1 App.tsx

최상위 컨테이너. 모든 상태(habits, checkRecords)를 관리하고 자식에게 전달한다.

```
<main className="min-h-screen bg-background">
  <div className="mx-auto max-w-4xl p-4 md:p-8">
    <Header />
    <HabitForm />
    <DashboardSection />
    <HabitTracker />
  </div>
</main>
```

### 6.2 HabitForm

| Props | 타입 | 설명 |
|-------|------|------|
| onAdd | (name: string) => { success: boolean; error?: string } | 습관 추가 콜백 |
| canAddMore | boolean | 추가 가능 여부 |

- shadcn `Input` + `Button` 조합.
- 10개 도달 시 입력 필드 비활성화 + "최대 10개까지 등록 가능합니다" 안내.
- Enter 키로도 추가 가능.
- 이름 중복 시 인라인 에러 메시지 표시.

### 6.3 HabitTracker

주/월 보기 모드를 관리하는 트래커 컨테이너 컴포넌트 (MonthlyTracker 대체).

| Props | 타입 | 설명 |
|-------|------|------|
| habits | Habit[] | 습관 목록 |
| checkRecords | CheckRecord[] | 체크 기록 |
| onToggleCheck | (habitId: string, date: string) => void | 체크 토글 |
| onDeleteHabit | (id: string) => void | 습관 삭제 |

- 내부에서 `viewMode` (기본값: `'weekly'`), `weekStart` (현재 주 월요일), `monthYear` (현재 년/월) 상태를 관리한다.
- `ViewModeToggle` + `PeriodNavigator` + `TrackerGrid`를 렌더링한다.
- 모드 전환 시 맥락 유지:
  - Weekly → Monthly: 현재 `weekStart` 월요일이 속한 월로 `monthYear` 설정.
  - Monthly → Weekly: 이번 주(오늘 기준)로 `weekStart` 리셋.

### 6.4 ViewModeToggle

pill-style Weekly/Monthly 토글 컴포넌트.

| Props | 타입 | 설명 |
|-------|------|------|
| viewMode | ViewMode | 현재 보기 모드 |
| onViewModeChange | (mode: ViewMode) => void | 모드 변경 콜백 |

- Weekly / Monthly 두 개의 pill 버튼으로 구성.
- 활성 pill: `bg-primary text-primary-foreground` (검정 배경, 흰색 텍스트).
- 비활성 pill: `bg-muted text-muted-foreground`.
- 둥근 모서리 pill 형태 (`rounded-full`).

### 6.5 PeriodNavigator

주/월 네비게이션 컴포넌트 (MonthNavigator 대체).

| Props | 타입 | 설명 |
|-------|------|------|
| viewMode | ViewMode | 현재 보기 모드 |
| monthYear | MonthYear | 현재 표시 중인 년/월 (월별 모드) |
| weekStart | string | 현재 표시 중인 주의 월요일 "YYYY-MM-DD" (주별 모드) |
| onPrev | () => void | 이전 기간 이동 |
| onNext | () => void | 다음 기간 이동 |

- Weekly 모드: "2월 3일 - 2월 9일" 형태로 주 범위 표시.
- Monthly 모드: "2026년 2월" 형태로 표시.
- `<` `>` 버튼은 shadcn `Button` variant="ghost" + Lucide `ChevronLeft` / `ChevronRight`.

### 6.6 TrackerGrid

습관 x 날짜 그리드 테이블. `viewMode`에 따라 헤더와 열 구성이 달라진다.

| Props | 타입 | 설명 |
|-------|------|------|
| habits | Habit[] | 습관 목록 |
| viewMode | ViewMode | 보기 모드 |
| monthYear | MonthYear | 표시할 년/월 (월별 모드) |
| weekStart | string | 주 시작일 "YYYY-MM-DD" (주별 모드) |
| dates | string[] | 표시할 날짜 배열 (주별: 7개, 월별: 28~31개) |
| checkRecords | CheckRecord[] | 체크 기록 |
| onToggleCheck | (habitId: string, date: string) => void | 체크 토글 |
| onDeleteHabit | (id: string) => void | 습관 삭제 |

**주별 레이아웃:**

```
┌─────────────┬───────────────────────┬────────┐
│  습관 이름    │  월  화  수  목  금  토  일 │ 달성률  │
├─────────────┼───────────────────────┼────────┤
│  TrackerRow  │  TrackerCell × 7     │ Progress│
└─────────────┴───────────────────────┴────────┘
```

**월별 레이아웃:**

```
┌─────────────┬─────────────────────────────────┬────────┐
│  습관 이름    │  1  2  3  4  ... 28  29  30  31 │ 달성률  │
├─────────────┼─────────────────────────────────┼────────┤
│  TrackerRow  │  TrackerCell × N               │ Progress│
└─────────────┴─────────────────────────────────┴────────┘
```

- **헤더 행**: 주별=요일(월~일), 월별=날짜(1~말일).
- **수평 스크롤**: 월별 모드에서 모바일 시 `overflow-x-auto` 적용. 주별 모드는 7열이므로 스크롤 불필요.
- **오늘 날짜 열**: 헤더에 하이라이트 배경 적용.

### 6.7 TrackerRow

| Props | 타입 | 설명 |
|-------|------|------|
| habit | Habit | 해당 습관 |
| dates | string[] | 표시할 날짜 배열 |
| checkRecords | CheckRecord[] | 이 습관의 체크 기록 |
| onToggleCheck | (date: string) => void | 체크 토글 |
| onDelete | () => void | 삭제 콜백 |
| rate | number | 달성률 (0~100, 주간 또는 월간) |

- 첫 번째 열: 습관 이름 + 삭제 버튼 (Lucide `Trash2` 아이콘, hover 시 노출).
- 중간 열들: `TrackerCell` 컴포넌트 × 해당 월 일수.
- 마지막 열: `Progress` 바 + 퍼센트 텍스트.

### 6.8 TrackerCell

| Props | 타입 | 설명 |
|-------|------|------|
| checked | boolean | 체크 여부 |
| isToday | boolean | 오늘 날짜 여부 |
| isFuture | boolean | 미래 날짜 여부 |
| onClick | () => void | 클릭 핸들러 |

**셀 상태별 스타일** (레퍼런스 이미지 기반):

| 상태 | 배경색 | 아이콘 | 비고 |
|------|--------|--------|------|
| 미체크 (과거/오늘) | `bg-muted` (밝은 회색) | 없음 | 클릭 가능 |
| 체크 완료 | `bg-primary` (검정) | `X` 아이콘 (흰색) | 클릭으로 해제 가능 |
| 미래 날짜 | `bg-muted/50` (연한 회색) | 없음 | 클릭 비활성화, `opacity-30` |
| 오늘 (미체크) | `ring-2 ring-primary` | 없음 | 테두리로 강조 |

- 셀 크기: `w-8 h-8 md:w-9 md:h-9` (모바일 32px, 데스크탑 36px).
- 모서리: `rounded-md`.
- 전환 효과: `transition-colors duration-150`.

### 6.9 HabitDeleteDialog

| Props | 타입 | 설명 |
|-------|------|------|
| habitName | string | 삭제할 습관 이름 |
| open | boolean | 다이얼로그 열림 상태 |
| onOpenChange | (open: boolean) => void | 열림 상태 변경 |
| onConfirm | () => void | 삭제 확인 콜백 |

- shadcn `Dialog` 사용.
- "'{습관이름}'을(를) 삭제하시겠습니까? 모든 기록이 함께 삭제됩니다." 메시지.
- "취소" + "삭제" 버튼 (삭제 버튼은 `variant="destructive"`).

### 6.10 ProgressBar

| Props | 타입 | 설명 |
|-------|------|------|
| value | number | 달성률 (0~100) |

- shadcn `Progress` 컴포넌트 래핑.
- 프로그레스 바 색상: 검정 (`bg-primary`).
- 옆에 퍼센트 텍스트: `{value}%`.

### 6.11 DashboardSection

동기부여 대시보드의 2×2 그리드 컨테이너.

| Props | 타입 | 설명 |
|-------|------|------|
| stats | DashboardStats | 대시보드 통계 객체 |

- shadcn `Card`로 전체 섹션을 감싼다.
- 내부에 2×2 CSS Grid (`grid grid-cols-2 gap-4`)로 4개의 `StatCard`를 배치한다.
- 카드 순서: 월평균 완료 → 월평균 미완료 → 최장 연속 → 현재 연속.

### 6.12 StatCard

개별 통계 카드.

| Props | 타입 | 설명 |
|-------|------|------|
| label | string | 통계 레이블 (예: "월평균 완료") |
| value | number | 통계 값 |
| unit | string | 단위 (예: "%", "일") |

- shadcn `Card` 기반.
- 레이아웃: 상단에 `label` (muted 텍스트), 하단에 `value` + `unit` (큰 볼드 텍스트).
- 모노크롬 스타일 유지 (배경 흰색, 텍스트 검정, 테두리 `border`).

---

## 7. 유틸리티 함수 (Utility Functions)

### lib/date-utils.ts

```typescript
// 해당 월의 총 일수를 반환
function getDaysInMonth(year: number, month: number): number

// 해당 월의 날짜 배열을 반환 ["2026-02-01", "2026-02-02", ...]
function getMonthDates(year: number, month: number): string[]

// 날짜 문자열이 오늘인지 확인
function isToday(dateStr: string): boolean

// 날짜 문자열이 미래인지 확인
function isFutureDate(dateStr: string): boolean

// "YYYY-MM-DD" 형식으로 날짜 포맷
function formatDate(year: number, month: number, day: number): string

// 해당 월의 경과 일수 (달성률 분모 계산용)
// - 현재 월: 오늘 날짜
// - 과거 월: 해당 월의 총 일수
// - 미래 월: 0
function getElapsedDays(year: number, month: number): number

// === 주별 유틸리티 ===

// 해당 날짜가 포함된 주의 월요일을 반환 (기본값: 오늘)
function getWeekStart(date?: Date): string // "YYYY-MM-DD"

// 해당 주의 일요일을 반환
function getWeekEnd(weekStartStr: string): string // "YYYY-MM-DD"

// 해당 주의 7일 날짜 배열을 반환 (월~일)
function getWeekDates(weekStartStr: string): string[] // ["YYYY-MM-DD", ...]

// 이전 주의 월요일을 반환
function getPrevWeekStart(weekStartStr: string): string

// 다음 주의 월요일을 반환
function getNextWeekStart(weekStartStr: string): string

// 주간 달성률 분모 (경과 일수)
// - 현재 주: 월요일~오늘 (1~7)
// - 과거 주: 7
// - 미래 주: 0
function getWeekElapsedDays(weekStartStr: string): number

// 주 범위를 한국어로 포맷 (예: "2월 3일 - 2월 9일")
function formatWeekRange(weekStartStr: string): string

// 날짜의 요일 한국어 레이블 반환 (예: "월", "화", ...)
function getDayOfWeekLabel(dateStr: string): string
```

### lib/constants.ts

```typescript
export const MAX_HABITS = 10;
export const STORAGE_KEY_HABITS = "habits";
export const STORAGE_KEY_CHECK_RECORDS = "checkRecords";
export const STORAGE_KEY_VIEW_MODE = "viewMode";
```

---

## 8. localStorage 스키마 (Storage Schema)

### 키: `"habits"`

```json
[
  {
    "id": "550e8400-e29b-41d4-a716-446655440000",
    "name": "운동하기",
    "createdAt": "2026-02-01T09:00:00.000Z"
  }
]
```

### 키: `"checkRecords"`

```json
[
  {
    "habitId": "550e8400-e29b-41d4-a716-446655440000",
    "date": "2026-02-03"
  },
  {
    "habitId": "550e8400-e29b-41d4-a716-446655440000",
    "date": "2026-02-05"
  }
]
```

---

## 9. 반응형 설계 (Responsive Design)

### 브레이크포인트

| 구간 | 범위 | 동작 |
|------|------|------|
| 모바일 | < 768px | 트래커 그리드 수평 스크롤, 셀 32px |
| 데스크탑 | >= 768px | 전체 그리드 표시, 셀 36px |

### 모바일 대응 전략

- **주별 보기 (기본)**: 7열만 표시되므로 수평 스크롤 없이 모바일에서 깔끔하게 표시.
- **월별 보기**: `overflow-x-auto`로 가로 스크롤 적용.
- **습관 이름 열**: `sticky left-0`으로 고정하여 스크롤 시에도 표시.
- **달성률 열**: `sticky right-0`으로 고정.
- **습관 추가 폼**: 전체 너비 사용 (flex-col → flex-row on md).

---

## 10. 개발 단계 (Implementation Phases)

### Phase 1: 타입/상수 확장

1. `src/types/index.ts`에 `ViewMode ('weekly' | 'monthly')`, `WeekRange` 추가
2. `src/lib/constants.ts`에 `STORAGE_KEY_VIEW_MODE` 추가 (모드 저장 정책 적용 시)
3. 기존 타입/상수와의 호환성 확인 (`MonthYear`, `CheckRecord`)

### Phase 2: 날짜 유틸리티 확장

1. `src/lib/date-utils.ts`에 주간 함수 추가:
   `getWeekStart`, `getWeekEnd`, `getWeekDates`, `getPrevWeekStart`, `getNextWeekStart`
2. 주간 달성률 분모 계산 함수 추가: `getWeekElapsedDays`
3. 네비게이터 표시용 함수 추가: `formatWeekRange`, `getDayOfWeekLabel`

### Phase 3: 데이터 훅 확장

1. `src/hooks/useCheckRecords.ts`에 `getWeeklyRate` 추가
2. 기존 `getMonthlyRate` 로직 유지 및 공통 계산 규칙 정리
3. 체크 토글/삭제 로직 회귀 확인 (기존 월별 동작 유지)

### Phase 4: 트래커 컨테이너 및 네비게이터 리팩터링

1. `src/components/tracker/ViewModeToggle.tsx` 신규 작성
2. `src/components/tracker/MonthNavigator.tsx`를 주/월 공용 네비게이터로 확장하거나
   `src/components/tracker/PeriodNavigator.tsx`를 신규 작성
3. `src/components/tracker/MonthlyTracker.tsx`를
   `viewMode + weekStart + monthYear`를 관리하는 컨테이너로 리팩터링
4. `src/App.tsx`에서 통합 트래커를 사용하도록 연결

### Phase 5: 그리드/행 렌더링 분기

1. `src/components/tracker/TrackerGrid.tsx`에 모드별 헤더/날짜 배열 분기 추가
2. `src/components/tracker/TrackerRow.tsx`의 `monthlyRate`를 공통 `rate`로 전환
3. 주간 모드(7열)는 무스크롤, 월간 모드는 수평 스크롤 정책 적용
4. 오늘 하이라이트/미래 날짜 비활성화 규칙을 두 모드에 동일 적용

### Phase 6: 검증 및 문서 동기화

1. UC 기준 시나리오 점검: 보기 전환, 주/월 이동, 체크/해제, 달성률 갱신
2. 반응형/접근성 점검: 360px 모바일, 키보드 탐색
3. `prd.md`, `spec.md`, `use-cases/*` 최종 동기화

---

## 11. 주요 인터랙션 흐름 (Interaction Flows)

### 11.1 습관 추가

```
사용자: 이름 입력 → 추가 버튼 클릭 (or Enter)
  └→ 빈 문자열? → 에러: "습관 이름을 입력해주세요"
  └→ 중복 이름? → 에러: "이미 등록된 습관입니다"
  └→ 10개 초과? → 버튼 비활성화 상태 (도달 전에 안내)
  └→ 성공 → 목록에 추가 + 입력 필드 초기화 + localStorage 저장
```

### 11.2 보기 모드 전환

```
사용자: pill 토글에서 Monthly 클릭 (현재 Weekly)
  └→ viewMode 상태 변경: 'weekly' → 'monthly'
  └→ monthYear 설정: 현재 weekStart 월요일이 속한 월
  └→ PeriodNavigator 표시 변경: "2월 3일 - 2월 9일" → "2026년 2월"
  └→ TrackerGrid 재렌더링: 요일 헤더 → 날짜 헤더, 달성률 갱신

사용자: pill 토글에서 Weekly 클릭 (현재 Monthly)
  └→ viewMode 상태 변경: 'monthly' → 'weekly'
  └→ weekStart 설정: 이번 주 월요일 (오늘 기준)
  └→ PeriodNavigator 표시 변경: "2026년 2월" → "2월 3일 - 2월 9일"
  └→ TrackerGrid 재렌더링: 날짜 헤더 → 요일 헤더, 달성률 갱신
```

### 11.3 체크 토글

```
사용자: 트래커 셀 클릭
  └→ 미래 날짜? → 무시 (비활성화)
  └→ 미체크 상태? → 체크 추가 (셀 검정 + X 아이콘) + localStorage 저장
  └→ 체크 상태? → 체크 해제 (셀 회색) + localStorage 저장
  └→ 달성률 자동 갱신 (현재 보기 모드에 따라 주간/월간)
```

### 11.4 습관 삭제

```
사용자: 습관 행의 삭제 버튼 클릭
  └→ 확인 다이얼로그 표시
  └→ "취소" 클릭 → 다이얼로그 닫기
  └→ "삭제" 클릭 → 습관 + 관련 체크 기록 삭제 + localStorage 저장
```

### 11.5 대시보드 통계 확인

```
앱 로드 (또는 habits/checkRecords 변경 시)
  └→ useDashboardStats 훅이 통계 재계산
  └→ DashboardSection이 2×2 카드 그리드 렌더링
      ├→ 월평균 완료: X.X개
      ├→ 월평균 미완료: X.X개
      ├→ 최장 연속: N일
      └→ 현재 연속: N일
  └→ 체크 토글 시 → 통계 즉시 갱신
  └→ 습관 추가/삭제 시 → 통계 즉시 갱신
```
