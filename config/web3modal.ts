"use client";

import { createWeb3Modal } from "@web3modal/wagmi/react";
import { defaultWagmiConfig } from "@web3modal/wagmi/react/config";
import { sepolia } from "wagmi/chains";

// Web3Modal 프로젝트 ID (실제 사용 시 환경 변수로 관리)
const projectId =
  process.env.NEXT_PUBLIC_WALLET_CONNECT_PROJECT_ID || "YOUR_PROJECT_ID";

// 세폴리아 체인 설정
export const chains = [sepolia] as const;

// Wagmi 설정
export const wagmiConfig = defaultWagmiConfig({
  chains,
  projectId,
  metadata: {
    name: "PolyMarket",
    description: "예측 시장 플랫폼",
    url: "https://polymarket.com",
    icons: [],
  },
});

// Web3Modal 생성
createWeb3Modal({
  wagmiConfig,
  projectId,
  chains,
  themeMode: "light",
  themeVariables: {
    "--w3m-accent": "#2563eb",
    "--w3m-border-radius-master": "8px",
  },
});
