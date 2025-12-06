"use client";

import { useReadContract } from "wagmi";
import { formatEther } from "viem";
import { MARKET_CONTRACT_ADDRESS, MARKET_CONTRACT_ABI } from "@/config/contract";

/**
 * 마켓 가격 조회 훅
 */
export function useMarketPrice(marketId: bigint, outcomeId: number) {
  const { data, isLoading, error } = useReadContract({
    address: MARKET_CONTRACT_ADDRESS as `0x${string}`,
    abi: MARKET_CONTRACT_ABI,
    functionName: "getPrice",
    args: [marketId, BigInt(outcomeId)],
  });

  return {
    price: data ? parseFloat(formatEther(data as bigint)) : 0,
    isLoading,
    error,
  };
}

