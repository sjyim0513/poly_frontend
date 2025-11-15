"use client";

import { useState } from "react";
import Card from "@/components/ui/Card";
import Badge from "@/components/ui/Badge";
import { formatNumber, formatPrice, formatDate } from "@/utils/format";
import { MarketPosition } from "@/types/market";

// 임시 포지션 데이터 (나중에 API로 대체)
const mockPositions: (MarketPosition & {
  question: string;
  currentPrice: number;
  totalValue: number;
  profitLoss: number;
  profitLossPercent: number;
})[] = [
  {
    marketId: "1",
    question: "2024년 미국 대선에서 누가 승리할까요?",
    outcomeId: "yes",
    shares: 100,
    averagePrice: 0.48,
    currentPrice: 0.52,
    totalValue: 52,
    profitLoss: 4,
    profitLossPercent: 8.33,
  },
  {
    marketId: "2",
    question: "비트코인이 2024년 말까지 $100,000를 넘을까요?",
    outcomeId: "yes",
    shares: 50,
    averagePrice: 0.6,
    currentPrice: 0.65,
    totalValue: 32.5,
    profitLoss: 2.5,
    profitLossPercent: 8.33,
  },
  {
    marketId: "3",
    question: "다음 올림픽에서 한국이 금메달 10개 이상을 획득할까요?",
    outcomeId: "no",
    shares: 75,
    averagePrice: 0.55,
    currentPrice: 0.58,
    totalValue: 43.5,
    profitLoss: 2.25,
    profitLossPercent: 5.45,
  },
];

const mockTradeHistory = [
  {
    id: "1",
    marketId: "1",
    question: "2024년 미국 대선에서 누가 승리할까요?",
    outcomeId: "yes",
    shares: 100,
    price: 0.48,
    type: "buy",
    timestamp: new Date("2024-01-20"),
  },
  {
    id: "2",
    marketId: "2",
    question: "비트코인이 2024년 말까지 $100,000를 넘을까요?",
    outcomeId: "yes",
    shares: 50,
    price: 0.6,
    type: "buy",
    timestamp: new Date("2024-01-18"),
  },
  {
    id: "3",
    marketId: "3",
    question: "다음 올림픽에서 한국이 금메달 10개 이상을 획득할까요?",
    outcomeId: "no",
    shares: 75,
    price: 0.55,
    type: "buy",
    timestamp: new Date("2024-01-15"),
  },
];

export default function PortfolioPage() {
  const [activeTab, setActiveTab] = useState<"positions" | "history">(
    "positions"
  );

  const totalValue = mockPositions.reduce(
    (sum, pos) => sum + pos.totalValue,
    0
  );
  const totalProfitLoss = mockPositions.reduce(
    (sum, pos) => sum + pos.profitLoss,
    0
  );
  const totalProfitLossPercent =
    mockPositions.reduce((sum, pos) => sum + pos.totalValue, 0) > 0
      ? (totalProfitLoss / totalValue) * 100
      : 0;

  return (
    <div className="container mx-auto px-4 py-8">
      {/* 헤더 */}
      <div className="mb-8">
        <h1 className="mb-4 text-4xl font-bold text-gray-900 dark:text-white">
          포트폴리오
        </h1>
        <p className="text-gray-600 dark:text-gray-400">
          내 포지션과 거래 내역을 확인하세요
        </p>
      </div>

      {/* 통계 카드 */}
      <div className="mb-8 grid gap-6 md:grid-cols-3">
        <Card>
          <div className="text-sm text-gray-600 dark:text-gray-400">
            총 포트폴리오 가치
          </div>
          <div className="mt-2 text-3xl font-bold text-gray-900 dark:text-white">
            {formatNumber(totalValue)} USDC
          </div>
        </Card>
        <Card>
          <div className="text-sm text-gray-600 dark:text-gray-400">
            총 손익
          </div>
          <div
            className={`mt-2 text-3xl font-bold ${
              totalProfitLoss >= 0 ? "text-green-600" : "text-red-600"
            }`}
          >
            {totalProfitLoss >= 0 ? "+" : ""}
            {formatNumber(totalProfitLoss)} USDC (
            {totalProfitLossPercent >= 0 ? "+" : ""}
            {totalProfitLossPercent.toFixed(2)}%)
          </div>
        </Card>
        <Card>
          <div className="text-sm text-gray-600 dark:text-gray-400">
            활성 포지션
          </div>
          <div className="mt-2 text-3xl font-bold text-gray-900 dark:text-white">
            {mockPositions.length}개
          </div>
        </Card>
      </div>

      {/* 탭 */}
      <div className="mb-6 border-b border-gray-200 dark:border-gray-700">
        <div className="flex gap-4">
          <button
            onClick={() => setActiveTab("positions")}
            className={`border-b-2 px-4 py-2 font-medium transition-colors ${
              activeTab === "positions"
                ? "border-blue-600 text-blue-600 dark:border-blue-400 dark:text-blue-400"
                : "border-transparent text-gray-600 hover:text-gray-900 dark:text-gray-400 dark:hover:text-gray-300"
            }`}
          >
            내 포지션
          </button>
          <button
            onClick={() => setActiveTab("history")}
            className={`border-b-2 px-4 py-2 font-medium transition-colors ${
              activeTab === "history"
                ? "border-blue-600 text-blue-600 dark:border-blue-400 dark:text-blue-400"
                : "border-transparent text-gray-600 hover:text-gray-900 dark:text-gray-400 dark:hover:text-gray-300"
            }`}
          >
            거래 내역
          </button>
        </div>
      </div>

      {/* 포지션 탭 */}
      {activeTab === "positions" && (
        <div className="space-y-4">
          {mockPositions.length > 0 ? (
            mockPositions.map((position) => (
              <Card key={position.marketId} hover>
                <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                  <div className="flex-1">
                    <h3 className="mb-2 text-lg font-semibold text-gray-900 dark:text-white">
                      {position.question}
                    </h3>
                    <div className="flex flex-wrap gap-2">
                      <Badge
                        variant={
                          position.outcomeId === "yes" ? "success" : "error"
                        }
                      >
                        {position.outcomeId === "yes" ? "예" : "아니오"}
                      </Badge>
                      <Badge variant="info">
                        평균 가격: {formatPrice(position.averagePrice)}
                      </Badge>
                      <Badge variant="default">
                        현재 가격: {formatPrice(position.currentPrice)}
                      </Badge>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="mb-1 text-sm text-gray-600 dark:text-gray-400">
                      보유 주식
                    </div>
                    <div className="mb-2 text-xl font-bold text-gray-900 dark:text-white">
                      {position.shares}주
                    </div>
                    <div className="mb-1 text-sm text-gray-600 dark:text-gray-400">
                      총 가치
                    </div>
                    <div className="mb-2 text-lg font-semibold text-gray-900 dark:text-white">
                      {formatNumber(position.totalValue)} USDC
                    </div>
                    <div
                      className={`text-sm font-medium ${
                        position.profitLoss >= 0
                          ? "text-green-600"
                          : "text-red-600"
                      }`}
                    >
                      {position.profitLoss >= 0 ? "+" : ""}
                      {formatNumber(position.profitLoss)} USDC (
                      {position.profitLossPercent >= 0 ? "+" : ""}
                      {position.profitLossPercent.toFixed(2)}%)
                    </div>
                  </div>
                </div>
              </Card>
            ))
          ) : (
            <Card>
              <div className="py-12 text-center">
                <p className="text-gray-600 dark:text-gray-400">
                  현재 보유 중인 포지션이 없습니다.
                </p>
              </div>
            </Card>
          )}
        </div>
      )}

      {/* 거래 내역 탭 */}
      {activeTab === "history" && (
        <Card>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-200 dark:border-gray-700">
                  <th className="px-4 py-3 text-left text-sm font-medium text-gray-700 dark:text-gray-300">
                    마켓
                  </th>
                  <th className="px-4 py-3 text-left text-sm font-medium text-gray-700 dark:text-gray-300">
                    결과
                  </th>
                  <th className="px-4 py-3 text-left text-sm font-medium text-gray-700 dark:text-gray-300">
                    타입
                  </th>
                  <th className="px-4 py-3 text-right text-sm font-medium text-gray-700 dark:text-gray-300">
                    주식 수
                  </th>
                  <th className="px-4 py-3 text-right text-sm font-medium text-gray-700 dark:text-gray-300">
                    가격
                  </th>
                  <th className="px-4 py-3 text-right text-sm font-medium text-gray-700 dark:text-gray-300">
                    날짜
                  </th>
                </tr>
              </thead>
              <tbody>
                {mockTradeHistory.map((trade) => (
                  <tr
                    key={trade.id}
                    className="border-b border-gray-100 dark:border-gray-800 hover:bg-gray-50 dark:hover:bg-gray-800"
                  >
                    <td className="px-4 py-3 text-sm text-gray-900 dark:text-white">
                      {trade.question}
                    </td>
                    <td className="px-4 py-3">
                      <Badge
                        variant={
                          trade.outcomeId === "yes" ? "success" : "error"
                        }
                        size="sm"
                      >
                        {trade.outcomeId === "yes" ? "예" : "아니오"}
                      </Badge>
                    </td>
                    <td className="px-4 py-3">
                      <Badge
                        variant={trade.type === "buy" ? "success" : "error"}
                        size="sm"
                      >
                        {trade.type === "buy" ? "구매" : "판매"}
                      </Badge>
                    </td>
                    <td className="px-4 py-3 text-right text-sm text-gray-900 dark:text-white">
                      {trade.shares}주
                    </td>
                    <td className="px-4 py-3 text-right text-sm text-gray-900 dark:text-white">
                      {formatPrice(trade.price)}
                    </td>
                    <td className="px-4 py-3 text-right text-sm text-gray-600 dark:text-gray-400">
                      {formatDate(trade.timestamp)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      )}
    </div>
  );
}
