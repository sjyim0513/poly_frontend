import Link from "next/link";
import Card from "@/components/ui/Card";
import Button from "@/components/ui/Button";
import { formatCurrency, formatNumber } from "@/utils/format";
import PopularItems from "@/components/layout/PopularItems";
import RecentItems from "@/components/layout/RecentItems";

// 임시 마켓 데이터 (나중에 API로 대체)

export default function Home() {
  return (
    <div className="container mx-auto px-4 py-8">
      {/* Hero Section */}
      <section className="my-50 text-center">
        <h1 className="mb-4 text-5xl font-bold text-gray-900 dark:text-white">
          예측 시장 플랫폼
        </h1>
        <p className="mb-8 text-xl text-gray-600 dark:text-gray-400">
          다양한 이벤트에 대해 예측하고 거래하세요
        </p>
        <div className="flex justify-center gap-4">
          <Link href="/markets">
            <Button size="lg">마켓 둘러보기</Button>
          </Link>
          <Link href="/create">
            <Button size="lg" variant="outline">
              마켓 생성하기
            </Button>
          </Link>
        </div>
      </section>

      {/* Featured Markets */}
      <section className="space-y-25 mb-30">
        <PopularItems />

        <RecentItems />
      </section>

      {/* Stats Section */}
      <section className="rounded-lg bg-gray-50 p-8 dark:bg-gray-800">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          <div className="text-center">
            <div className="mb-2 text-3xl font-bold text-blue-600 dark:text-blue-400">
              {formatNumber(4200000)}
            </div>
            <div className="text-sm text-gray-600 dark:text-gray-400">
              총 거래량
            </div>
          </div>
          <div className="text-center">
            <div className="mb-2 text-3xl font-bold text-blue-600 dark:text-blue-400">
              100+
            </div>
            <div className="text-sm text-gray-600 dark:text-gray-400">
              활성 마켓
            </div>
          </div>
          <div className="text-center">
            <div className="mb-2 text-3xl font-bold text-blue-600 dark:text-blue-400">
              1,234+
            </div>
            <div className="text-sm text-gray-600 dark:text-gray-400">
              활성 트레이더
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
