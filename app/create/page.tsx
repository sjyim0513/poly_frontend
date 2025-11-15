'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import Modal from '@/components/ui/Modal';

const categories = ['정치', '암호화폐', '스포츠', '기술', '주식', '경제', '엔터테인먼트', '기타'];

export default function CreateMarketPage() {
  const router = useRouter();
  const [showConfirmModal, setShowConfirmModal] = useState(false);
  const [formData, setFormData] = useState({
    question: '',
    description: '',
    category: '',
    endDate: '',
    endTime: '',
    imageUrl: '',
  });
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.question.trim()) {
      newErrors.question = '질문을 입력해주세요.';
    } else if (formData.question.length < 10) {
      newErrors.question = '질문은 최소 10자 이상이어야 합니다.';
    }

    if (!formData.category) {
      newErrors.category = '카테고리를 선택해주세요.';
    }

    if (!formData.endDate) {
      newErrors.endDate = '종료일을 선택해주세요.';
    } else {
      const endDateTime = new Date(`${formData.endDate}T${formData.endTime || '23:59'}`);
      if (endDateTime <= new Date()) {
        newErrors.endDate = '종료일은 현재보다 미래여야 합니다.';
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validateForm()) {
      setShowConfirmModal(true);
    }
  };

  const handleConfirm = () => {
    // 나중에 실제 API 호출로 대체
    console.log('마켓 생성:', formData);
    setShowConfirmModal(false);
    // 성공 후 마켓 페이지로 이동
    router.push('/markets');
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mx-auto max-w-2xl">
        {/* 헤더 */}
        <div className="mb-8">
          <h1 className="mb-4 text-4xl font-bold text-gray-900 dark:text-white">마켓 생성</h1>
          <p className="text-gray-600 dark:text-gray-400">
            새로운 예측 시장을 생성하고 커뮤니티와 함께 예측하세요
          </p>
        </div>

        {/* 폼 */}
        <Card>
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* 질문 */}
            <div>
              <label
                htmlFor="question"
                className="mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300"
              >
                질문 <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                id="question"
                value={formData.question}
                onChange={(e) =>
                  setFormData({ ...formData, question: e.target.value })
                }
                placeholder="예: 2024년 미국 대선에서 누가 승리할까요?"
                className={`w-full rounded-lg border px-4 py-2 text-gray-900 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-200 dark:border-gray-700 dark:bg-gray-800 dark:text-white dark:focus:border-blue-400 dark:focus:ring-blue-800 ${
                  errors.question ? 'border-red-500' : 'border-gray-300'
                }`}
              />
              {errors.question && (
                <p className="mt-1 text-sm text-red-500">{errors.question}</p>
              )}
              <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">
                명확하고 객관적으로 검증 가능한 질문을 작성하세요.
              </p>
            </div>

            {/* 설명 */}
            <div>
              <label
                htmlFor="description"
                className="mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300"
              >
                설명 (선택사항)
              </label>
              <textarea
                id="description"
                value={formData.description}
                onChange={(e) =>
                  setFormData({ ...formData, description: e.target.value })
                }
                rows={4}
                placeholder="마켓에 대한 추가 설명을 입력하세요..."
                className="w-full rounded-lg border border-gray-300 px-4 py-2 text-gray-900 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-200 dark:border-gray-700 dark:bg-gray-800 dark:text-white dark:focus:border-blue-400 dark:focus:ring-blue-800"
              />
            </div>

            {/* 카테고리 */}
            <div>
              <label
                htmlFor="category"
                className="mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300"
              >
                카테고리 <span className="text-red-500">*</span>
              </label>
              <select
                id="category"
                value={formData.category}
                onChange={(e) =>
                  setFormData({ ...formData, category: e.target.value })
                }
                className={`w-full rounded-lg border px-4 py-2 text-gray-900 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-200 dark:border-gray-700 dark:bg-gray-800 dark:text-white dark:focus:border-blue-400 dark:focus:ring-blue-800 ${
                  errors.category ? 'border-red-500' : 'border-gray-300'
                }`}
              >
                <option value="">카테고리 선택</option>
                {categories.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
              {errors.category && (
                <p className="mt-1 text-sm text-red-500">{errors.category}</p>
              )}
            </div>

            {/* 종료일 */}
            <div className="grid gap-4 md:grid-cols-2">
              <div>
                <label
                  htmlFor="endDate"
                  className="mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300"
                >
                  종료일 <span className="text-red-500">*</span>
                </label>
                <input
                  type="date"
                  id="endDate"
                  value={formData.endDate}
                  onChange={(e) =>
                    setFormData({ ...formData, endDate: e.target.value })
                  }
                  min={new Date().toISOString().split('T')[0]}
                  className={`w-full rounded-lg border px-4 py-2 text-gray-900 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-200 dark:border-gray-700 dark:bg-gray-800 dark:text-white dark:focus:border-blue-400 dark:focus:ring-blue-800 ${
                    errors.endDate ? 'border-red-500' : 'border-gray-300'
                  }`}
                />
                {errors.endDate && (
                  <p className="mt-1 text-sm text-red-500">{errors.endDate}</p>
                )}
              </div>
              <div>
                <label
                  htmlFor="endTime"
                  className="mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300"
                >
                  종료 시간
                </label>
                <input
                  type="time"
                  id="endTime"
                  value={formData.endTime}
                  onChange={(e) =>
                    setFormData({ ...formData, endTime: e.target.value })
                  }
                  className="w-full rounded-lg border border-gray-300 px-4 py-2 text-gray-900 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-200 dark:border-gray-700 dark:bg-gray-800 dark:text-white dark:focus:border-blue-400 dark:focus:ring-blue-800"
                />
              </div>
            </div>

            {/* 이미지 URL */}
            <div>
              <label
                htmlFor="imageUrl"
                className="mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300"
              >
                이미지 URL (선택사항)
              </label>
              <input
                type="url"
                id="imageUrl"
                value={formData.imageUrl}
                onChange={(e) =>
                  setFormData({ ...formData, imageUrl: e.target.value })
                }
                placeholder="https://example.com/image.jpg"
                className="w-full rounded-lg border border-gray-300 px-4 py-2 text-gray-900 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-200 dark:border-gray-700 dark:bg-gray-800 dark:text-white dark:focus:border-blue-400 dark:focus:ring-blue-800"
              />
            </div>

            {/* 안내 메시지 */}
            <div className="rounded-lg bg-blue-50 p-4 text-sm text-blue-800 dark:bg-blue-900 dark:text-blue-200">
              <p className="font-medium mb-2">마켓 생성 시 주의사항:</p>
              <ul className="list-disc list-inside space-y-1">
                <li>질문은 명확하고 객관적으로 검증 가능해야 합니다.</li>
                <li>마켓 생성 후 수정할 수 없으니 신중하게 작성하세요.</li>
                <li>부적절한 내용은 삭제될 수 있습니다.</li>
              </ul>
            </div>

            {/* 제출 버튼 */}
            <div className="flex gap-4">
              <Button type="submit" className="flex-1">
                마켓 생성하기
              </Button>
              <Button
                type="button"
                variant="outline"
                onClick={() => router.back()}
              >
                취소
              </Button>
            </div>
          </form>
        </Card>
      </div>

      {/* 확인 모달 */}
      <Modal
        isOpen={showConfirmModal}
        onClose={() => setShowConfirmModal(false)}
        title="마켓 생성 확인"
        size="md"
      >
        <div className="space-y-4">
          <p className="text-gray-600 dark:text-gray-400">
            정말로 이 마켓을 생성하시겠습니까?
          </p>
          <div className="rounded-lg bg-gray-50 p-4 dark:bg-gray-800">
            <p className="font-medium text-gray-900 dark:text-white">{formData.question}</p>
            {formData.description && (
              <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">
                {formData.description}
              </p>
            )}
          </div>
          <div className="flex gap-4">
            <Button onClick={handleConfirm} className="flex-1">
              확인
            </Button>
            <Button
              variant="outline"
              onClick={() => setShowConfirmModal(false)}
              className="flex-1"
            >
              취소
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
}

