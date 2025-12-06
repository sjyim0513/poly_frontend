"use client";

import { useState, useMemo, useEffect } from "react";
import { useParams } from "next/navigation";
import Card from "@/components/ui/Card";
import Button from "@/components/ui/Button";
import { formatNumber, formatDate, formatPrice } from "@/utils/format";
import { CardItemDetailsMock } from "@/utils/CardItemDetails";
import { getMarketOutcomes, isYesNoMarket } from "@/utils/marketHelpers";
import ProbabilityChart from "@/components/charts/ProbabilityChart";
import { generateProbabilityData } from "@/utils/generateProbabilityData";
import { useMarketContract } from "@/hooks/useMarketContract";
import { useAccount } from "wagmi";

export default function MarketDetailPage() {
  const params = useParams();
  const marketId = params.id as string;
  const market = CardItemDetailsMock.find((m) => m.id === marketId);
  const { address, isConnected } = useAccount();
  const {
    buyShares,
    sellShares,
    isLoading,
    isConfirmed,
    error,
    hash,
  } = useMarketContract();

  const outcomes = market ? getMarketOutcomes(market as any) : [];
  const isYesNo = market ? isYesNoMarket(market as any) : false;

  const [selectedOutcomeId, setSelectedOutcomeId] = useState<string>(
    outcomes.length > 0 ? outcomes[0].id : ""
  );
  const [shares, setShares] = useState("");
  const [amount, setAmount] = useState("1");
  const [orderType, setOrderType] = useState<"buy" | "sell">("buy");
  const [transactionStatus, setTransactionStatus] = useState<{
    type: "success" | "error" | null;
    message: string;
  }>({ type: null, message: "" });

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

  // 트랜잭션 완료 감지
  useEffect(() => {
    if (isConfirmed && hash) {
      setTransactionStatus({
        type: "success",
        message: "거래가 성공적으로 완료되었습니다!",
      });
      // 입력 필드 초기화
      setAmount("1");
      setShares("");
      // 3초 후 메시지 제거
      setTimeout(() => {
        setTransactionStatus({ type: null, message: "" });
      }, 3000);
    }
  }, [isConfirmed, hash]);

  // 에러 감지
  useEffect(() => {
    if (error) {
      setTransactionStatus({
        type: "error",
        message: error.message || "거래 중 오류가 발생했습니다.",
      });
      setTimeout(() => {
        setTransactionStatus({ type: null, message: "" });
      }, 5000);
    }
  }, [error]);

  const handleTrade = async () => {
    if (!isConnected || !address) {
      alert("지갑을 연결해주세요.");
      return;
    }

    if (!market) {
      alert("마켓 정보를 찾을 수 없습니다.");
      return;
    }

    try {
      // 마켓 ID를 BigInt로 변환 (실제로는 마켓의 on-chain ID를 사용해야 함)
      const marketIdBigInt = BigInt(marketId || "0");
      
      // 선택지 ID를 숫자로 변환 (yes = 0, no = 1)
      const outcomeIdNum = selectedOutcomeId === "yes" ? 0 : 1;

      if (orderType === "buy") {
        // 구매 로직
        if (!amount || parseFloat(amount) <= 0) {
          alert("구매할 금액을 입력해주세요.");
          return;
        }
        await buyShares(marketIdBigInt, outcomeIdNum, amount);
        setTransactionStatus({
          type: "success",
          message: "구매 트랜잭션이 전송되었습니다. 확인을 기다리는 중...",
        });
      } else {
        // 판매 로직
        if (!shares || parseFloat(shares) <= 0) {
          alert("판매할 주식 수를 입력해주세요.");
          return;
        }
        await sellShares(marketIdBigInt, outcomeIdNum, shares);
        setTransactionStatus({
          type: "success",
          message: "판매 트랜잭션이 전송되었습니다. 확인을 기다리는 중...",
        });
      }
    } catch (err: any) {
      console.error("거래 실패:", err);
      setTransactionStatus({
        type: "error",
        message: err.message || "거래 중 오류가 발생했습니다.",
      });
    }
  };

  const currentPrice = selectedOutcome?.price || 0;
  const totalCost = shares ? parseFloat(shares) * currentPrice : 0;

  // Buy 모드: amount를 기반으로 계산
  const buyAmount = amount ? parseFloat(amount) : 0;
  const sharesToBuy = buyAmount / currentPrice;
  const potentialWinnings = buyAmount / currentPrice; // Yes일 경우 $1당 받는 금액

  // Sell 모드: shares를 기반으로 계산
  const sharesToSell = shares ? parseFloat(shares) : 0;
  const receiveAmount = sharesToSell * currentPrice;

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

          {/* 확률 차트 영역 */}
          <Card className="mb-6">
            <h2 className="mb-4 text-xl font-bold text-gray-900 dark:text-white">
              확률 추이 차트
            </h2>
            <div className="rounded-lg bg-white p-4 dark:bg-gray-800">
              {outcomes.length > 0 ? (
                <ProbabilityChart
                  outcomes={outcomes}
                  data={generateProbabilityData(outcomes, 7, 50)}
                  height={400}
                />
              ) : (
                <div className="flex h-64 items-center justify-center">
                  <p className="text-gray-500 dark:text-gray-400">
                    차트 데이터를 불러올 수 없습니다.
                  </p>
                </div>
              )}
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
                {sharesToSell > 0 && (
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

            {/* 트랜잭션 상태 메시지 */}
            {transactionStatus.type && (
              <div
                className={`mb-4 rounded-lg p-3 text-sm ${
                  transactionStatus.type === "success"
                    ? "bg-green-50 text-green-800 dark:bg-green-900/20 dark:text-green-400"
                    : "bg-red-50 text-red-800 dark:bg-red-900/20 dark:text-red-400"
                }`}
              >
                {transactionStatus.message}
                {hash && (
                  <div className="mt-1 text-xs">
                    <a
                      href={`https://sepolia.etherscan.io/tx/${hash}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="underline"
                    >
                      Etherscan에서 확인
                    </a>
                  </div>
                )}
              </div>
            )}

            {/* Trade 버튼 */}
            <Button
              onClick={handleTrade}
              className="w-full bg-blue-600 hover:bg-blue-700 text-white disabled:opacity-50 disabled:cursor-not-allowed"
              disabled={
                !isConnected ||
                isLoading ||
                (orderType === "buy"
                  ? !amount || parseFloat(amount) <= 0
                  : !shares || parseFloat(shares) <= 0)
              }
            >
              {!isConnected
                ? "지갑 연결 필요"
                : isLoading
                ? "처리 중..."
                : "Trade"}
            </Button>

            {/* 안내 메시지 */}
            <div className="mt-4 text-xs text-gray-500 dark:text-gray-400">
              <p>By trading, you agree to the Terms of Use</p>
            </div>
          </Card>

          {/* 내 포지션 */}
          <Card className="mt-6">
            <h3 className="mb-4 text-lg font-bold text-gray-900 dark:text-white">
              내 포지션
            </h3>
            {isConnected && address ? (
              <div className="space-y-2">
                {outcomes.map((outcome) => {
                  // 실제로는 getUserShares를 호출해야 하지만, 
                  // 현재는 예시로 표시
                  const userShares = 0; // TODO: getUserShares 사용
                  return (
                    <div
                      key={outcome.id}
                      className="flex items-center justify-between rounded-lg bg-gray-50 p-3 dark:bg-gray-800"
                    >
                      <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                        {outcome.label}
                      </span>
                      <span className="text-sm text-gray-600 dark:text-gray-400">
                        {userShares.toFixed(4)} shares
                      </span>
                    </div>
                  );
                })}
              </div>
            ) : (
              <div className="text-center text-sm text-gray-500 dark:text-gray-400">
                지갑을 연결하면 포지션을 확인할 수 있습니다.
              </div>
            )}
          </Card>
        </div>
      </div>
    </div>
  );
}
