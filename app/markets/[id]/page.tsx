"use client";

import { useState, useMemo } from "react";
import { useParams } from "next/navigation";
import Card from "@/components/ui/Card";
import Button from "@/components/ui/Button";
import { formatNumber, formatDate, formatPrice } from "@/utils/format";
import { CardItemDetailsMock } from "@/utils/CardItemDetails";
import { getMarketOutcomes, isYesNoMarket } from "@/utils/marketHelpers";

export default function MarketDetailPage() {
  const params = useParams();
  const marketId = params.id as string;
  const market = CardItemDetailsMock.find((m) => m.id === marketId);

  const outcomes = market ? getMarketOutcomes(market as any) : [];
  const isYesNo = market ? isYesNoMarket(market as any) : false;

  const [selectedOutcomeId, setSelectedOutcomeId] = useState<string>(
    outcomes.length > 0 ? outcomes[0].id : ""
  );
  const [shares, setShares] = useState("");
  const [amount, setAmount] = useState("1");
  const [orderType, setOrderType] = useState<"buy" | "sell">("buy");

  if (!market) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="text-center">
          <h1 className="mb-4 text-2xl font-bold text-gray-900 dark:text-white">
            마켓을 찾을 수 없습니다
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            요청하신 마켓이 존재하지 않거나 삭제되었습니다.
          </p>
        </div>
      </div>
    );
  }

  const selectedOutcome = useMemo(
    () => outcomes.find((o) => o.id === selectedOutcomeId),
    [outcomes, selectedOutcomeId]
  );

  const handleTrade = () => {
    // 나중에 실제 거래 로직 구현
    const outcomeLabel = selectedOutcome?.label || "알 수 없음";
    alert(
      `${orderType === "buy" ? "구매" : "판매"}: ${shares}주 (${outcomeLabel})`
    );
  };

  const currentPrice = selectedOutcome?.price || 0;
  const totalCost = shares ? parseFloat(shares) * currentPrice : 0;

  // Buy 모드: amount를 기반으로 계산
  const buyAmount = amount ? parseFloat(amount) : 0;
  const sharesToBuy = buyAmount / currentPrice;
  const potentialWinnings = buyAmount / currentPrice; // Yes일 경우 $1당 받는 금액

  // Sell 모드: shares를 기반으로 계산
  const sellShares = shares ? parseFloat(shares) : 0;
  const receiveAmount = sellShares * currentPrice;

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="grid gap-8 lg:grid-cols-3">
        {/* 왼쪽: 마켓 정보 */}
        <div className="lg:col-span-2">
          {/* 마켓 헤더 */}
          <Card className="mb-6">
            <div className="mb-4 flex items-center justify-between">
              <span className="inline-block rounded-full bg-blue-100 px-3 py-1 text-sm font-medium text-blue-800 dark:bg-blue-900 dark:text-blue-200">
                {market.category}
              </span>
              <span
                className={`rounded-full px-3 py-1 text-sm font-medium ${
                  market.status === "open"
                    ? "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200"
                    : "bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-200"
                }`}
              >
                {market.status === "open" ? "진행 중" : "종료"}
              </span>
            </div>
            <h1 className="mb-4 text-3xl font-bold text-gray-900 dark:text-white">
              {market.question}
            </h1>
            {market.description && (
              <p className="mb-6 text-gray-600 dark:text-gray-400">
                {market.description}
              </p>
            )}
            <div className="grid grid-cols-2 gap-4 border-t border-gray-200 pt-6 dark:border-gray-700">
              <div>
                <div className="text-sm text-gray-500 dark:text-gray-400">
                  거래량
                </div>
                <div className="text-xl font-bold text-gray-900 dark:text-white">
                  {formatNumber(market.volume)}
                </div>
              </div>
              <div>
                <div className="text-sm text-gray-500 dark:text-gray-400">
                  유동성
                </div>
                <div className="text-xl font-bold text-gray-900 dark:text-white">
                  {formatNumber(market.liquidity)}
                </div>
              </div>
              <div>
                <div className="text-sm text-gray-500 dark:text-gray-400">
                  생성일
                </div>
                <div className="text-lg text-gray-900 dark:text-white">
                  {formatDate(market.createdAt)}
                </div>
              </div>
              <div>
                <div className="text-sm text-gray-500 dark:text-gray-400">
                  종료일
                </div>
                <div className="text-lg text-gray-900 dark:text-white">
                  {formatDate(market.endDate)}
                </div>
              </div>
            </div>
          </Card>

          {/* 가격 차트 영역 (나중에 실제 차트 구현) */}
          <Card className="mb-6">
            <h2 className="mb-4 text-xl font-bold text-gray-900 dark:text-white">
              가격 차트
            </h2>
            <div className="flex h-64 items-center justify-center rounded-lg bg-gray-100 dark:bg-gray-800">
              <p className="text-gray-500 dark:text-gray-400">
                차트 영역 (구현 예정)
              </p>
            </div>
          </Card>

          {/* 선택지 가격 표시 */}
          <Card>
            <h2 className="mb-4 text-xl font-bold text-gray-900 dark:text-white">
              선택지 가격
            </h2>
            <div className="space-y-3">
              {outcomes.map((outcome, index) => {
                const colors = [
                  "bg-blue-500",
                  "bg-green-500",
                  "bg-purple-500",
                  "bg-yellow-500",
                  "bg-pink-500",
                  "bg-indigo-500",
                ];
                const textColors = [
                  "text-blue-600 dark:text-blue-400",
                  "text-green-600 dark:text-green-400",
                  "text-purple-600 dark:text-purple-400",
                  "text-yellow-600 dark:text-yellow-400",
                  "text-pink-600 dark:text-pink-400",
                  "text-indigo-600 dark:text-indigo-400",
                ];
                return (
                  <div key={outcome.id} className="space-y-1">
                    <div className="flex items-center justify-between text-sm">
                      <span className="font-medium text-gray-900 dark:text-white">
                        {outcome.label}
                      </span>
                      <span
                        className={`font-semibold ${
                          textColors[index % textColors.length]
                        }`}
                      >
                        {formatPrice(outcome.price)}
                      </span>
                    </div>
                    <div className="h-3 rounded-full bg-gray-200 dark:bg-gray-700">
                      <div
                        className={`h-3 rounded-full ${
                          colors[index % colors.length]
                        }`}
                        style={{ width: `${outcome.price * 100}%` }}
                      />
                    </div>
                    {outcome.volume && (
                      <div className="flex justify-between text-xs text-gray-500 dark:text-gray-400">
                        <span>거래량: {formatNumber(outcome.volume)}</span>
                        {outcome.liquidity && (
                          <span>유동성: {formatNumber(outcome.liquidity)}</span>
                        )}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </Card>
        </div>

        {/* 오른쪽: 거래 패널 */}
        <div>
          <Card>
            {/* Buy/Sell 탭 */}
            <div className="mb-6 flex border-b border-gray-200 dark:border-gray-700">
              <button
                onClick={() => {
                  setOrderType("buy");
                  setAmount("1");
                  setShares("");
                }}
                className={`px-4 pb-3 text-sm font-medium transition-colors ${
                  orderType === "buy"
                    ? "border-b-2 border-green-500 text-green-500"
                    : "text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-300"
                }`}
              >
                Buy
              </button>
              <button
                onClick={() => {
                  setOrderType("sell");
                  setShares("1");
                  setAmount("");
                }}
                className={`px-4 pb-3 text-sm font-medium transition-colors ${
                  orderType === "sell"
                    ? "border-b-2 border-green-500 text-green-500"
                    : "text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-300"
                }`}
              >
                Sell
              </button>
            </div>

            {/* 결과 선택 버튼 (Yes/No) */}
            <div className="mb-6 flex gap-2">
              {outcomes.map((outcome) => {
                const isSelected = selectedOutcomeId === outcome.id;
                const isYes = outcome.id === "yes";
                const isNo = outcome.id === "no";

                return (
                  <button
                    key={outcome.id}
                    onClick={() => setSelectedOutcomeId(outcome.id)}
                    className={`flex-1 rounded-lg px-4 py-3 text-sm font-medium transition-colors ${
                      isSelected
                        ? isYes
                          ? "bg-green-600 text-white"
                          : isNo
                          ? "bg-red-600 text-white"
                          : "bg-gray-700 text-white dark:bg-gray-600"
                        : "bg-gray-100 text-gray-700 hover:bg-gray-200 dark:bg-gray-800 dark:text-gray-300 dark:hover:bg-gray-700"
                    }`}
                  >
                    {outcome.label === "예" || outcome.label === "Yes"
                      ? "Yes"
                      : outcome.label === "아니오" || outcome.label === "No"
                      ? "No"
                      : outcome.label}{" "}
                    {formatPrice(outcome.price)}
                  </button>
                );
              })}
            </div>

            {/* Buy 모드: Amount 입력 */}
            {orderType === "buy" && (
              <>
                <div className="mb-4">
                  <div className="mb-2 flex items-center justify-between">
                    <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
                      Amount
                    </label>
                    <div className="flex items-center gap-1">
                      <span className="text-2xl font-bold text-gray-900 dark:text-white">
                        $
                      </span>
                      <input
                        type="number"
                        value={amount}
                        onChange={(e) => {
                          const value = e.target.value;
                          if (
                            value === "" ||
                            (!isNaN(parseFloat(value)) &&
                              parseFloat(value) >= 0)
                          ) {
                            setAmount(value);
                          }
                        }}
                        onWheel={(e) => e.currentTarget.blur()}
                        placeholder="0"
                        min="0"
                        step="0.01"
                        className="w-24 text-right text-2xl font-bold text-gray-900 focus:outline-none dark:text-white bg-transparent border-b-2 border-gray-300 dark:border-gray-600 focus:border-green-500 dark:focus:border-green-500 [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none [-moz-appearance:textfield]"
                      />
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <button
                      onClick={() => setAmount("0")}
                      className="flex-1 rounded-lg bg-gray-100 px-3 py-2 text-xs font-medium text-gray-700 hover:bg-gray-200 dark:bg-gray-800 dark:text-gray-300 dark:hover:bg-gray-700"
                    >
                      Reset
                    </button>
                    <button
                      onClick={() => {
                        const newAmount = (
                          parseFloat(amount || "0") + 1
                        ).toString();
                        setAmount(newAmount);
                      }}
                      className="flex-1 rounded-lg bg-gray-100 px-3 py-2 text-xs font-medium text-gray-700 hover:bg-gray-200 dark:bg-gray-800 dark:text-gray-300 dark:hover:bg-gray-700"
                    >
                      +$1
                    </button>
                    <button
                      onClick={() => {
                        const newAmount = (
                          parseFloat(amount || "0") + 20
                        ).toString();
                        setAmount(newAmount);
                      }}
                      className="flex-1 rounded-lg bg-gray-100 px-3 py-2 text-xs font-medium text-gray-700 hover:bg-gray-200 dark:bg-gray-800 dark:text-gray-300 dark:hover:bg-gray-700"
                    >
                      +$20
                    </button>
                    <button
                      onClick={() => {
                        const newAmount = (
                          parseFloat(amount || "0") + 100
                        ).toString();
                        setAmount(newAmount);
                      }}
                      className="flex-1 rounded-lg bg-gray-100 px-3 py-2 text-xs font-medium text-gray-700 hover:bg-gray-200 dark:bg-gray-800 dark:text-gray-300 dark:hover:bg-gray-700"
                    >
                      +$100
                    </button>
                    <button
                      onClick={() => setAmount("1000")}
                      className="flex-1 rounded-lg bg-gray-100 px-3 py-2 text-xs font-medium text-gray-700 hover:bg-gray-200 dark:bg-gray-800 dark:text-gray-300 dark:hover:bg-gray-700"
                    >
                      Max
                    </button>
                  </div>
                </div>

                {/* To Win 섹션 */}
                {buyAmount > 0 && (
                  <div className="mb-6 rounded-lg bg-gray-50 p-4 dark:bg-gray-800">
                    <div className="mb-2 flex items-center gap-2">
                      <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                        To win
                      </span>
                      <span className="text-lg">💰</span>
                    </div>
                    <div className="mb-1 flex items-center gap-1 text-xs text-gray-500 dark:text-gray-400">
                      <span>Avg. Price {formatPrice(currentPrice)}</span>
                      <span className="cursor-help">ⓘ</span>
                    </div>
                    <div className="text-2xl font-bold text-green-600 dark:text-green-400">
                      ${potentialWinnings.toFixed(2)}
                    </div>
                  </div>
                )}
              </>
            )}

            {/* Sell 모드: Shares 입력 */}
            {orderType === "sell" && (
              <>
                <div className="mb-4">
                  <div className="mb-2 flex items-center justify-between">
                    <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
                      Shares
                    </label>
                    <input
                      type="number"
                      value={shares}
                      onChange={(e) => {
                        const value = e.target.value;
                        if (
                          value === "" ||
                          (!isNaN(parseFloat(value)) && parseFloat(value) >= 0)
                        ) {
                          setShares(value);
                        }
                      }}
                      onWheel={(e) => e.currentTarget.blur()}
                      placeholder="0"
                      min="0"
                      step="0.01"
                      className="w-24 text-right text-2xl font-bold text-gray-900 focus:outline-none dark:text-white bg-transparent border-b-2 border-gray-300 dark:border-gray-600 focus:border-green-500 dark:focus:border-green-500 [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none [-moz-appearance:textfield]"
                    />
                  </div>
                  <div className="flex gap-2">
                    <button
                      onClick={() => setShares("0")}
                      className="flex-1 rounded-lg bg-gray-100 px-3 py-2 text-xs font-medium text-gray-700 hover:bg-gray-200 dark:bg-gray-800 dark:text-gray-300 dark:hover:bg-gray-700"
                    >
                      Reset
                    </button>
                    <button
                      onClick={() => {
                        const currentShares = parseFloat(shares || "0");
                        setShares((currentShares * 0.25).toFixed(2));
                      }}
                      className="flex-1 rounded-lg bg-gray-100 px-3 py-2 text-xs font-medium text-gray-700 hover:bg-gray-200 dark:bg-gray-800 dark:text-gray-300 dark:hover:bg-gray-700"
                    >
                      25%
                    </button>
                    <button
                      onClick={() => {
                        const currentShares = parseFloat(shares || "0");
                        setShares((currentShares * 0.5).toFixed(2));
                      }}
                      className="flex-1 rounded-lg bg-gray-100 px-3 py-2 text-xs font-medium text-gray-700 hover:bg-gray-200 dark:bg-gray-800 dark:text-gray-300 dark:hover:bg-gray-700"
                    >
                      50%
                    </button>
                    <button
                      onClick={() => setShares("1000")}
                      className="flex-1 rounded-lg bg-gray-100 px-3 py-2 text-xs font-medium text-gray-700 hover:bg-gray-200 dark:bg-gray-800 dark:text-gray-300 dark:hover:bg-gray-700"
                    >
                      Max
                    </button>
                  </div>
                </div>

                {/* You'll receive 섹션 */}
                {sellShares > 0 && (
                  <div className="mb-6 rounded-lg bg-gray-50 p-4 dark:bg-gray-800">
                    <div className="mb-2 flex items-center gap-2">
                      <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                        You'll receive
                      </span>
                      <span className="text-lg">💰</span>
                    </div>
                    <div className="mb-1 flex items-center gap-1 text-xs text-gray-500 dark:text-gray-400">
                      <span>Avg. Price {formatPrice(currentPrice)}</span>
                      <span className="cursor-help">ⓘ</span>
                    </div>
                    <div className="text-2xl font-bold text-green-600 dark:text-green-400">
                      ${receiveAmount.toFixed(2)}
                    </div>
                  </div>
                )}
              </>
            )}

            {/* Trade 버튼 */}
            <Button
              onClick={handleTrade}
              className="w-full bg-blue-600 hover:bg-blue-700 text-white"
              disabled={
                orderType === "buy"
                  ? !amount || parseFloat(amount) <= 0
                  : !shares || parseFloat(shares) <= 0
              }
            >
              Trade
            </Button>

            {/* 안내 메시지 */}
            <div className="mt-4 text-xs text-gray-500 dark:text-gray-400">
              <p>By trading, you agree to the Terms of Use</p>
            </div>
          </Card>

          {/* 내 포지션 (나중에 실제 데이터로 대체) */}
          <Card className="mt-6">
            <h3 className="mb-4 text-lg font-bold text-gray-900 dark:text-white">
              내 포지션
            </h3>
            <div className="text-center text-sm text-gray-500 dark:text-gray-400">
              지갑을 연결하면 포지션을 확인할 수 있습니다.
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
