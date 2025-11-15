import { CardProps } from "@/interface/Cards.interface";

export const popularMock: CardProps[] = [
  {
    id: "1",
    question: "2024년 미국 대선에서 누가 승리할까요?",
    category: "정치",
    volume: 1250000,
    liquidity: 500000,
    yesPrice: 0.52,
    noPrice: 0.48,
    endDate: new Date("2024-11-05"),
    status: "open" as const,
  },
  {
    id: "2",
    question: "비트코인이 2024년 말까지 $100,000를 넘을까요?",
    category: "암호화폐",
    volume: 2500000,
    liquidity: 800000,
    yesPrice: 0.65,
    noPrice: 0.35,
    endDate: new Date("2024-12-31"),
    status: "open" as const,
  },
  {
    id: "3",
    question: "다음 올림픽에서 한국이 금메달 10개 이상을 획득할까요?",
    category: "스포츠",
    volume: 450000,
    liquidity: 200000,
    yesPrice: 0.42,
    noPrice: 0.58,
    endDate: new Date("2024-08-15"),
    status: "open" as const,
  },
];
