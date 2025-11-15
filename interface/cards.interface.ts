import { MarketOutcome } from "@/types/market";

export interface CardProps {
  id: string;
  type: "yesno" | "multiple"; // 마켓 타입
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
  outcomes?: MarketOutcome[]; // 선택지 배열 (모든 가격의 합은 1이어야 함)

  // 하위 호환성을 위한 레거시 필드 (yesno 타입에서만 사용)
  yesPrice?: number; // 0-1 사이의 값 (deprecated: outcomes 사용 권장)
  noPrice?: number; // 0-1 사이의 값 (deprecated: outcomes 사용 권장)
}

export interface CardDetailProps {
  id: string;
  type: "yesno" | "multiple"; // 마켓 타입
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
  outcomes?: MarketOutcome[]; // 선택지 배열 (모든 가격의 합은 1이어야 함)

  // 하위 호환성을 위한 레거시 필드 (yesno 타입에서만 사용)
  yesPrice?: number; // 0-1 사이의 값 (deprecated: outcomes 사용 권장)
  noPrice?: number; // 0-1 사이의 값 (deprecated: outcomes 사용 권장)
}
