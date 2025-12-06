"use client";

import { useReadContract } from "wagmi";
import { formatEther } from "viem";
import { MARKET_CONTRACT_ADDRESS, MARKET_CONTRACT_ABI } from "@/config/contract";
import { useAccount } from "wagmi";

/**
 * 사용자 주식 조회 훅
 */
export function useUserShares(marketId: bigint, outcomeId: number) {
  const { address } = useAccount();
  const { data, isLoading, error } = useReadContract({
    address: MARKET_CONTRACT_ADDRESS as `0x${string}`,
    abi: MARKET_CONTRACT_ABI,
    functionName: "getUserShares",
    args: [address as `0x${string}`, marketId, BigInt(outcomeId)],
    query: {
      enabled: !!address,
    },
  });

  return {
    shares: data ? parseFloat(formatEther(data as bigint)) : 0,
    isLoading,
    error,
  };
}

