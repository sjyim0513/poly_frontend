import { Market, MarketOutcome } from "@/types/market";

/**
 * 마켓의 모든 선택지 가격 합계가 1인지 검증
 */
export function validateMarketOutcomes(outcomes: MarketOutcome[]): boolean {
  const totalPrice = outcomes.reduce((sum, outcome) => sum + outcome.price, 0);
  return Math.abs(totalPrice - 1) < 0.01; // 부동소수점 오차 허용
}

/**
 * Yes/No 마켓인지 확인
 */
export function isYesNoMarket(market: Market): boolean {
  return market.type === "yesno" || market.outcomes.length === 2;
}

/**
 * 다중 선택지 마켓인지 확인
 */
export function isMultipleChoiceMarket(market: Market): boolean {
  return market.type === "multiple" && market.outcomes.length > 2;
}

/**
 * 레거시 yesPrice/noPrice를 outcomes로 변환
 */
export function convertLegacyPricesToOutcomes(
  yesPrice: number,
  noPrice: number
): MarketOutcome[] {
  return [
    { id: "yes", label: "예", price: yesPrice },
    { id: "no", label: "아니오", price: noPrice },
  ];
}

/**
 * 마켓의 outcomes를 가져오거나 레거시 필드에서 생성
 */
export function getMarketOutcomes(market: Market): MarketOutcome[] {
  if (market.outcomes && market.outcomes.length > 0) {
    return market.outcomes;
  }
  
  // 하위 호환성: 레거시 yesPrice/noPrice 사용
  if (market.yesPrice !== undefined && market.noPrice !== undefined) {
    return convertLegacyPricesToOutcomes(market.yesPrice, market.noPrice);
  }
  
  // 기본값
  return [
    { id: "yes", label: "예", price: 0.5 },
    { id: "no", label: "아니오", price: 0.5 },
  ];
}

/**
 * 선택지 ID로 선택지 찾기
 */
export function findOutcomeById(
  outcomes: MarketOutcome[],
  outcomeId: string
): MarketOutcome | undefined {
  return outcomes.find((outcome) => outcome.id === outcomeId);
}

/**
 * 선택지 가격을 센트 단위로 포맷팅
 */
export function formatOutcomePrice(price: number): string {
  return (price * 100).toFixed(1) + "¢";
}

