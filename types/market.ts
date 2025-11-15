// 마켓 관련 타입 정의

// 선택지(Outcome) 타입 - Polymarket 방식
export interface MarketOutcome {
  id: string; // 선택지 고유 ID (예: "yes", "no", "option-1", "option-2")
  label: string; // 선택지 라벨 (예: "예", "아니오", "2025-12-31", "도날드 트럼프")
  price: number; // 현재 가격 (0-1 사이의 값)
  volume?: number; // 해당 선택지의 거래량
  liquidity?: number; // 해당 선택지의 유동성
}

export interface Market {
  id: string;
  question: string;
  description?: string;
  category: string;
  endDate: Date;
  volume: number;
  liquidity: number;
  imageUrl?: string;
  createdAt: Date;
  status: "open" | "closed" | "resolved";

  // 다중 선택지 마켓 지원
  type: "yesno" | "multiple"; // 마켓 타입
  outcomes: MarketOutcome[]; // 선택지 배열 (모든 가격의 합은 1이어야 함)

  // 하위 호환성을 위한 레거시 필드 (yesno 타입에서만 사용)
  yesPrice?: number; // 0-1 사이의 값 (deprecated: outcomes 사용 권장)
  noPrice?: number; // 0-1 사이의 값 (deprecated: outcomes 사용 권장)
}

export interface MarketPosition {
  marketId: string;
  outcomeId: string; // 선택지 ID (예: "yes", "no", "option-1")
  shares: number;
  averagePrice: number;
}

export interface MarketTrade {
  id: string;
  marketId: string;
  outcomeId: string; // 선택지 ID
  shares: number;
  price: number;
  timestamp: Date;
  type: "buy" | "sell";
}
