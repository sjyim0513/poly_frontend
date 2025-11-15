"use client";

import { formatNumber } from "@/utils/format";
import Link from "next/link";
import Card from "../ui/Card";
import { popularMock } from "@/utils/PopularMock";
import { CardProps } from "@/interface/Cards.interface";
import { useEffect, useState } from "react";

export default function PopularItems() {
  const [popularMarkets, setPopularMarkets] =
    useState<CardProps[]>(popularMock);

  const BACKEND_URL =
    process.env.NEXT_PUBLIC_BACKEND_URL || "http://localhost:8080";

  useEffect(() => {
    fetchPopularMarkets();
  }, []);

  const fetchPopularMarkets = async () => {
    const response = await fetch(`${BACKEND_URL}/api/markets/popular`);
    const data = await response.json();

    if (data.success) {
      setPopularMarkets(data.data);
    } else {
      setPopularMarkets(popularMock);
    }
  };

  return (
    <div>
      <div className="flex justify-between mb-6">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
          인기 마켓
        </h2>
        <Link href="/markets">더보기 -&gt;</Link>
      </div>
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {popularMarkets.map((market: CardProps) => (
          <Card key={market.id} hover className="cursor-pointer">
            <Link href={`/markets/${market.id}`}>
              <div className="mb-2">
                <span className="inline-block rounded-full bg-blue-100 px-2 py-1 text-xs font-medium text-blue-800 dark:bg-blue-900 dark:text-blue-200">
                  {market.category}
                </span>
              </div>
              <h3 className="mb-4 text-lg font-semibold text-gray-900 dark:text-white">
                {market.question}
              </h3>
              <div className="mb-4 space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600 dark:text-gray-400">예</span>
                  <span className="font-medium text-green-600 dark:text-green-400">
                    {(market.yesPrice * 100).toFixed(1)}¢
                  </span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600 dark:text-gray-400">
                    아니오
                  </span>
                  <span className="font-medium text-red-600 dark:text-red-400">
                    {(market.noPrice * 100).toFixed(1)}¢
                  </span>
                </div>
              </div>
              <div className="flex justify-between border-t border-gray-200 pt-4 text-xs text-gray-500 dark:border-gray-700 dark:text-gray-400">
                <span>거래량: {formatNumber(market.volume)}</span>
                <span>유동성: {formatNumber(market.liquidity)}</span>
              </div>
            </Link>
          </Card>
        ))}
      </div>
    </div>
  );
}
