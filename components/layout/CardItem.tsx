import Link from "next/link";
import Card from "../ui/Card";
import { formatNumber, formatRelativeTime } from "@/utils/format";
import { CardProps } from "@/interface/Cards.interface";
import { getMarketOutcomes } from "@/utils/marketHelpers";

export default function CardItem({ market }: { market: CardProps }) {
  const outcomes = getMarketOutcomes(market as any);
  const isMultiple = market.type === "multiple";
  const isYesNo = market.type === "yesno";

  // Yes/No 타입일 때 가장 높은 확률 찾기
  const highestProbability = isYesNo
    ? Math.max(...outcomes.map((o) => o.price))
    : 0;

  return (
    <Card key={market.id} hover className="cursor-pointer flex flex-col h-full">
      <Link href={`/markets/${market.id}`} className="flex flex-col h-full">
        <div className="flex-1">
          <div className="mb-2 flex items-center justify-between">
            <span className="inline-block rounded-full bg-blue-100 px-2 py-1 text-xs font-medium text-blue-800 dark:bg-blue-900 dark:text-blue-200">
              {market.category}
            </span>
            <span className="text-xs text-gray-500 dark:text-gray-400">
              {formatRelativeTime(market.createdAt)}
            </span>
          </div>
          <div className="min-h-[3.5rem]">
            <h3 className="line-clamp-2 text-lg font-semibold text-gray-900 dark:text-white leading-tight">
              {market.question}
            </h3>
          </div>
          {market.description && (
            <p className="mb-6 line-clamp-2 text-sm text-gray-600 dark:text-gray-400">
              {market.description}
            </p>
          )}

          {isYesNo && (
            <div className="mt-10">
              <div className="flex gap-2">
                <button
                  onClick={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                  }}
                  className="flex-1 rounded-lg bg-green-600 px-4 py-2.5 text-sm font-medium text-white hover:bg-green-700 transition-colors"
                >
                  Yes
                </button>
                <button
                  onClick={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                  }}
                  className="flex-1 rounded-lg bg-red-600 px-4 py-2.5 text-sm font-medium text-white hover:bg-red-700 transition-colors"
                >
                  No
                </button>
              </div>
            </div>
          )}

          {isMultiple && (
            <div className="mb-4 space-y-3">
              {outcomes.map((outcome, index) => (
                <div
                  key={outcome.id}
                  className="flex items-center justify-between gap-3"
                >
                  <span className="text-sm text-gray-900 dark:text-white flex-1">
                    {outcome.label}
                  </span>
                  <span className="text-lg font-bold text-gray-900 dark:text-white">
                    {Math.round(outcome.price * 100)}%
                  </span>
                  <div className="flex gap-1">
                    <button
                      onClick={(e) => {
                        e.preventDefault();
                        e.stopPropagation();
                      }}
                      className="rounded bg-green-600 px-3 py-1 text-xs font-medium text-white hover:bg-green-700 transition-colors"
                    >
                      Yes
                    </button>
                    <button
                      onClick={(e) => {
                        e.preventDefault();
                        e.stopPropagation();
                      }}
                      className="rounded bg-red-600 px-3 py-1 text-xs font-medium text-white hover:bg-red-700 transition-colors"
                    >
                      No
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* 거래량, 유동성, 종료일 - 하단 고정 */}
        <div className="mt-auto border-t border-gray-200 pt-4 dark:border-gray-700">
          <div className="flex justify-between text-xs text-gray-500 dark:text-gray-400">
            <div>
              <span className="font-medium">거래량:</span>{" "}
              {formatNumber(market.volume)}
            </div>
            <div>
              <span className="font-medium">유동성:</span>{" "}
              {formatNumber(market.liquidity)}
            </div>
          </div>
          <div className="mt-2 text-xs text-gray-500 dark:text-gray-400">
            종료: {market.endDate.toLocaleDateString("ko-KR")}
          </div>
        </div>
      </Link>
    </Card>
  );
}
