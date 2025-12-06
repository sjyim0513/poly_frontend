// 스마트 컨트랙트 설정
// 실제 컨트랙트 주소와 ABI로 교체해야 합니다

export const MARKET_CONTRACT_ADDRESS =
  process.env.NEXT_PUBLIC_MARKET_CONTRACT_ADDRESS ||
  "0x0000000000000000000000000000000000000000"; // 세폴리아 테스트넷 주소

// 예측 시장 컨트랙트 ABI (예시 - 실제 컨트랙트에 맞게 수정 필요)
export const MARKET_CONTRACT_ABI = [
  {
    name: "buyShares",
    type: "function",
    stateMutability: "payable",
    inputs: [
      { name: "marketId", type: "uint256", internalType: "uint256" },
      { name: "outcomeId", type: "uint256", internalType: "uint256" }, // 0 = Yes, 1 = No
      { name: "amount", type: "uint256", internalType: "uint256" }, // 구매할 금액 (wei)
    ],
    outputs: [{ name: "shares", type: "uint256", internalType: "uint256" }],
  },
  {
    name: "sellShares",
    type: "function",
    stateMutability: "nonpayable",
    inputs: [
      { name: "marketId", type: "uint256", internalType: "uint256" },
      { name: "outcomeId", type: "uint256", internalType: "uint256" },
      { name: "shares", type: "uint256", internalType: "uint256" },
    ],
    outputs: [{ name: "amount", type: "uint256", internalType: "uint256" }],
  },
  {
    name: "getPrice",
    type: "function",
    stateMutability: "view",
    inputs: [
      { name: "marketId", type: "uint256", internalType: "uint256" },
      { name: "outcomeId", type: "uint256", internalType: "uint256" },
    ],
    outputs: [{ name: "price", type: "uint256", internalType: "uint256" }],
  },
  {
    name: "getUserShares",
    type: "function",
    stateMutability: "view",
    inputs: [
      { name: "user", type: "address", internalType: "address" },
      { name: "marketId", type: "uint256", internalType: "uint256" },
      { name: "outcomeId", type: "uint256", internalType: "uint256" },
    ],
    outputs: [{ name: "shares", type: "uint256", internalType: "uint256" }],
  },
] as const;
