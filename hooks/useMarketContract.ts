"use client";

import { useWriteContract, useWaitForTransactionReceipt } from "wagmi";
import { parseEther } from "viem";
import {
  MARKET_CONTRACT_ADDRESS,
  MARKET_CONTRACT_ABI,
} from "@/config/contract";

/**
 * 스마트 컨트랙트와 상호작용하는 훅
 */
export function useMarketContract() {
  const { writeContract, data: hash, isPending, error } = useWriteContract();
  const { isLoading: isConfirming, isSuccess: isConfirmed } =
    useWaitForTransactionReceipt({
      hash,
    });

  /**
   * Yes/No 주식 구매
   * @param marketId 마켓 ID
   * @param outcomeId 선택지 ID (0 = Yes, 1 = No)
   * @param amount 구매할 금액 (USD 단위, wei로 변환됨)
   */
  const buyShares = async (
    marketId: bigint,
    outcomeId: number,
    amount: string
  ) => {
    try {
      const amountInWei = parseEther(amount);

      await writeContract({
        address: MARKET_CONTRACT_ADDRESS as `0x${string}`,
        abi: MARKET_CONTRACT_ABI,
        functionName: "buyShares",
        args: [marketId, BigInt(outcomeId), amountInWei],
        value: amountInWei, // payable 함수이므로 value 전송
      });
    } catch (err) {
      console.error("구매 실패:", err);
      throw err;
    }
  };

  /**
   * Yes/No 주식 판매
   * @param marketId 마켓 ID
   * @param outcomeId 선택지 ID (0 = Yes, 1 = No)
   * @param shares 판매할 주식 수
   */
  const sellShares = async (
    marketId: bigint,
    outcomeId: number,
    shares: string
  ) => {
    try {
      const sharesInWei = parseEther(shares);

      await writeContract({
        address: MARKET_CONTRACT_ADDRESS as `0x${string}`,
        abi: MARKET_CONTRACT_ABI,
        functionName: "sellShares",
        args: [marketId, BigInt(outcomeId), sharesInWei],
      });
    } catch (err) {
      console.error("판매 실패:", err);
      throw err;
    }
  };

  return {
    buyShares,
    sellShares,
    hash,
    isPending,
    isConfirming,
    isConfirmed,
    error,
    isLoading: isPending || isConfirming,
  };
}
