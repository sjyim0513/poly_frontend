"use client";

import { useState, useMemo, useEffect } from "react";
import { CardProps } from "@/interface/cards.interface";
import CardItem from "@/components/layout/CardItem";
import { CardItemMock } from "@/utils/CardItemMock";

// 임시 마켓 데이터 (나중에 API로 대체)

const categories = [
  "전체",
  "정치",
  "암호화폐",
  "스포츠",
  "기술",
  "주식",
  "경제",
];
const sortOptions = [
  { value: "volume", label: "거래량 높은 순" },
  { value: "liquidity", label: "유동성 높은 순" },
  { value: "newest", label: "최신 순" },
  { value: "ending", label: "종료 임박 순" },
];

const ITEMS_PER_PAGE_OPTIONS = [8, 16, 24, 32, 48]; // 페이지당 아이템 수 옵션

export default function MarketsPage() {
  const [selectedCategory, setSelectedCategory] = useState("전체");
  const [sortBy, setSortBy] = useState("volume");
  const [searchQuery, setSearchQuery] = useState("");
  const [markets, setMarkets] = useState<CardProps[]>([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(8);
  const [isLoading, setIsLoading] = useState(true);
  const [totalCount, setTotalCount] = useState(0);

  const BACKEND_URL =
    process.env.NEXT_PUBLIC_BACKEND_URL || "http://localhost:8080";

  // 필터나 검색, 아이템 수가 변경되면 첫 페이지로 리셋
  useEffect(() => {
    setCurrentPage(1);
  }, [selectedCategory, sortBy, searchQuery, itemsPerPage]);

  // 페이지나 아이템 수가 변경될 때마다 데이터 가져오기
  useEffect(() => {
    fetchMarkets(currentPage, itemsPerPage);
  }, [currentPage, itemsPerPage, selectedCategory, sortBy, searchQuery]);

  const fetchMarkets = async (page: number, size: number) => {
    setIsLoading(true);
    try {
      // 쿼리 파라미터 구성
      const params = new URLSearchParams({
        page: page.toString(),
        size: size.toString(),
      });

      // 카테고리 필터 추가
      if (selectedCategory !== "전체") {
        params.append("category", selectedCategory);
      }

      // 검색어 추가
      if (searchQuery) {
        params.append("search", searchQuery);
      }

      // 정렬 추가
      params.append("sortBy", sortBy);

      const response = await fetch(
        `${BACKEND_URL}/api/markets?${params.toString()}`
      );
      const data = await response.json();

      if (data.success) {
        setMarkets(data.data as CardProps[]);
        // 백엔드에서 총 개수를 제공하는 경우
        if (data.totalCount !== undefined) {
          setTotalCount(data.totalCount);
        } else {
          // 백엔드에서 총 개수를 제공하지 않으면 현재 데이터 길이로 설정
          setTotalCount(data.data?.length || 0);
        }
      } else {
        // 에러 시 목데이터 사용 (페이지네이션 적용)
        const paginatedMockData = getPaginatedMockData(page, size);
        setMarkets(paginatedMockData.data);
        setTotalCount(paginatedMockData.totalCount);
      }
    } catch (error) {
      console.error("마켓 데이터 가져오기 실패:", error);
      // 에러 시 목데이터 사용 (페이지네이션 적용)
      const paginatedMockData = getPaginatedMockData(page, size);
      setMarkets(paginatedMockData.data);
      setTotalCount(paginatedMockData.totalCount);
    } finally {
      setIsLoading(false);
    }
  };

  // 목데이터 페이지네이션 처리 함수
  const getPaginatedMockData = (page: number, size: number) => {
    let filtered = [...CardItemMock];

    // 카테고리 필터
    if (selectedCategory !== "전체") {
      filtered = filtered.filter(
        (market: CardProps) => market.category === selectedCategory
      );
    }

    // 검색 필터
    if (searchQuery) {
      filtered = filtered.filter(
        (market: CardProps) =>
          market.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
          market.description?.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    // 정렬
    const sorted = [...filtered].sort((a, b) => {
      switch (sortBy) {
        case "volume":
          return b.volume - a.volume;
        case "liquidity":
          return b.liquidity - a.liquidity;
        case "newest":
          return b.createdAt.getTime() - a.createdAt.getTime();
        case "ending":
          return a.endDate.getTime() - b.endDate.getTime();
        default:
          return 0;
      }
    });

    const totalCount = sorted.length;
    const startIndex = (page - 1) * size;
    const endIndex = startIndex + size;
    const paginatedData = sorted.slice(startIndex, endIndex);

    return {
      data: paginatedData,
      totalCount: totalCount,
    };
  };

  // 백엔드에서 이미 필터링/정렬/페이지네이션된 데이터를 받으므로 클라이언트 측 처리 불필요
  // 백엔드에서 총 개수를 제공하는 경우 사용, 아니면 현재 데이터 길이 사용
  const totalPages = Math.ceil(totalCount / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = Math.min(startIndex + itemsPerPage, totalCount);

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="container mx-auto px-4 py-8">
      {/* 헤더 */}
      <div className="mb-8">
        <h1 className="mb-4 text-4xl font-bold text-gray-900 dark:text-white">
          마켓
        </h1>
        <p className="text-gray-600 dark:text-gray-400">
          다양한 예측 시장을 탐색하고 거래하세요
        </p>
      </div>

      {/* 필터 및 검색 */}
      <div className="mb-6 space-y-4">
        {/* 검색바 */}
        <div className="relative">
          <input
            type="text"
            placeholder="마켓 검색..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 pl-10 text-gray-900 placeholder-gray-500 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-200 dark:border-gray-700 dark:bg-gray-800 dark:text-white dark:placeholder-gray-400 dark:focus:border-blue-400 dark:focus:ring-blue-800"
          />
          <svg
            className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-400"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
            />
          </svg>
        </div>

        {/* 카테고리 및 정렬 */}
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          {/* 카테고리 필터 */}
          <div className="flex flex-wrap gap-2">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                  selectedCategory === category
                    ? "bg-blue-600 text-white"
                    : "bg-gray-100 text-gray-700 hover:bg-gray-200 dark:bg-gray-800 dark:text-gray-300 dark:hover:bg-gray-700"
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          {/* 정렬 선택 */}
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="rounded-lg border border-gray-300 bg-white px-4 py-2 text-sm text-gray-700 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-200 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-300 dark:focus:border-blue-400 dark:focus:ring-blue-800"
          >
            {sortOptions.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* 마켓 리스트 */}
      {isLoading ? (
        <div className="py-12 text-center">
          <p className="text-lg text-gray-600 dark:text-gray-400">로딩 중...</p>
        </div>
      ) : markets.length > 0 ? (
        <>
          <div
            className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4"
            style={{
              gridAutoRows: "1fr",
              minHeight: "fit-content",
            }}
          >
            {markets.map((market: CardProps) => (
              <CardItem key={market.id} market={market} />
            ))}
            {/* 빈 공간을 채워서 그리드 비율 유지 */}
            {Array.from({
              length: itemsPerPage - markets.length,
            }).map((_, index) => (
              <div
                key={`empty-${index}`}
                className="hidden lg:block"
                style={{
                  minHeight: "300px",
                  visibility: "hidden",
                  pointerEvents: "none",
                }}
                aria-hidden="true"
              />
            ))}
          </div>

          {/* 페이지네이션 및 아이템 수 선택 */}
          <div className="mt-8 flex flex-col items-center gap-4 sm:flex-row sm:justify-between">
            {/* 페이지당 아이템 수 선택 */}
            <div className="flex items-center gap-2">
              <label className="text-sm text-gray-600 dark:text-gray-400">
                페이지당 표시:
              </label>
              <select
                value={itemsPerPage}
                onChange={(e) => setItemsPerPage(Number(e.target.value))}
                className="rounded-lg border border-gray-300 bg-white px-3 py-1.5 text-sm text-gray-700 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-200 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-300 dark:focus:border-blue-400 dark:focus:ring-blue-800"
              >
                {ITEMS_PER_PAGE_OPTIONS.map((option) => (
                  <option key={option} value={option}>
                    {option}개
                  </option>
                ))}
              </select>
            </div>

            {/* 페이지네이션 컨트롤 */}
            {totalPages > 1 && (
              <div className="flex items-center justify-center gap-2">
                {/* 이전 페이지 버튼 */}
                <button
                  onClick={() => handlePageChange(currentPage - 1)}
                  disabled={currentPage === 1}
                  className={`rounded-lg px-4 py-2 text-sm font-medium transition-colors ${
                    currentPage === 1
                      ? "cursor-not-allowed bg-gray-100 text-gray-400 dark:bg-gray-800 dark:text-gray-600"
                      : "bg-white text-gray-700 hover:bg-gray-100 dark:bg-gray-800 dark:text-gray-300 dark:hover:bg-gray-700"
                  }`}
                >
                  이전
                </button>

                {/* 페이지 번호 */}
                <div className="flex gap-1">
                  {Array.from({ length: totalPages }, (_, i) => i + 1).map(
                    (page) => {
                      // 현재 페이지 주변 2개씩만 표시
                      if (
                        page === 1 ||
                        page === totalPages ||
                        (page >= currentPage - 1 && page <= currentPage + 1)
                      ) {
                        return (
                          <button
                            key={page}
                            onClick={() => handlePageChange(page)}
                            className={`rounded-lg px-4 py-2 text-sm font-medium transition-colors ${
                              currentPage === page
                                ? "bg-blue-600 text-white"
                                : "bg-white text-gray-700 hover:bg-gray-100 dark:bg-gray-800 dark:text-gray-300 dark:hover:bg-gray-700"
                            }`}
                          >
                            {page}
                          </button>
                        );
                      } else if (
                        page === currentPage - 2 ||
                        page === currentPage + 2
                      ) {
                        return (
                          <span
                            key={page}
                            className="px-2 py-2 text-gray-500 dark:text-gray-400"
                          >
                            ...
                          </span>
                        );
                      }
                      return null;
                    }
                  )}
                </div>

                {/* 다음 페이지 버튼 */}
                <button
                  onClick={() => handlePageChange(currentPage + 1)}
                  disabled={currentPage === totalPages}
                  className={`rounded-lg px-4 py-2 text-sm font-medium transition-colors ${
                    currentPage === totalPages
                      ? "cursor-not-allowed bg-gray-100 text-gray-400 dark:bg-gray-800 dark:text-gray-600"
                      : "bg-white text-gray-700 hover:bg-gray-100 dark:bg-gray-800 dark:text-gray-300 dark:hover:bg-gray-700"
                  }`}
                >
                  다음
                </button>
              </div>
            )}
          </div>

          {/* 페이지 정보 */}
          <div className="mt-4 text-center text-sm text-gray-600 dark:text-gray-400">
            {totalCount}개 중 {startIndex + 1}-{endIndex}개 표시
          </div>
        </>
      ) : (
        <div className="py-12 text-center">
          <p className="text-lg text-gray-600 dark:text-gray-400">
            검색 조건에 맞는 마켓이 없습니다.
          </p>
        </div>
      )}
    </div>
  );
}
