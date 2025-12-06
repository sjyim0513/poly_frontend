import { MarketOutcome } from "@/types/market";

export interface ProbabilityDataPoint {
  time: string;
  [outcomeId: string]: string | number;
}

/**
 * 마켓의 시간에 따른 확률 데이터를 생성합니다.
 * 실제 환경에서는 API에서 가져온 데이터를 사용해야 합니다.
 */
export function generateProbabilityData(
  outcomes: MarketOutcome[],
  days: number = 7,
  dataPoints: number = 50
): ProbabilityDataPoint[] {
  const data: ProbabilityDataPoint[] = [];
  const now = new Date();
  const startDate = new Date(now.getTime() - days * 24 * 60 * 60 * 1000);

  // 각 선택지의 초기 가격을 시작점으로 사용
  const initialPrices = outcomes.reduce(
    (acc, outcome) => {
      acc[outcome.id] = outcome.price;
      return acc;
    },
    {} as Record<string, number>
  );

  // 시간 간격 계산
  const timeInterval = (days * 24 * 60 * 60 * 1000) / dataPoints;

  for (let i = 0; i < dataPoints; i++) {
    const timestamp = new Date(startDate.getTime() + i * timeInterval);
    const timeStr = timestamp.toISOString();

    const point: ProbabilityDataPoint = { time: timeStr };

    // 각 선택지의 확률을 랜덤하게 변동시키되, 합이 1이 되도록 조정
    const prices: Record<string, number> = {};
    let total = 0;

    outcomes.forEach((outcome) => {
      // 초기 가격을 기준으로 랜덤 변동 (-0.1 ~ +0.1)
      const variation = (Math.random() - 0.5) * 0.2;
      const basePrice = initialPrices[outcome.id] || 1 / outcomes.length;
      const newPrice = Math.max(0.01, Math.min(0.99, basePrice + variation));
      prices[outcome.id] = newPrice;
      total += newPrice;
    });

    // 정규화하여 합이 1이 되도록 조정
    outcomes.forEach((outcome) => {
      point[outcome.id] = prices[outcome.id] / total;
    });

    data.push(point);
  }

  // 마지막 데이터 포인트는 현재 가격과 일치하도록
  const lastPoint = data[data.length - 1];
  outcomes.forEach((outcome) => {
    lastPoint[outcome.id] = outcome.price;
  });

  return data;
}

