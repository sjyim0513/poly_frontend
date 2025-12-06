"use client";

import React, { useMemo, useEffect, useState } from "react";
import ReactECharts from "echarts-for-react";
import { MarketOutcome } from "@/types/market";

interface ProbabilityDataPoint {
  time: string; // 시간 (예: "2024-01-01 00:00")
  [outcomeId: string]: string | number; // 각 선택지의 확률
}

interface ProbabilityChartProps {
  outcomes: MarketOutcome[];
  data: ProbabilityDataPoint[]; // 시간에 따른 확률 데이터
  height?: number;
}

export default function ProbabilityChart({
  outcomes,
  data,
  height = 400,
}: ProbabilityChartProps) {
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    // 다크 모드 감지
    const checkDarkMode = () => {
      setIsDark(
        document.documentElement.classList.contains("dark") ||
          window.matchMedia("(prefers-color-scheme: dark)").matches
      );
    };

    checkDarkMode();
    const observer = new MutationObserver(checkDarkMode);
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class"],
    });

    const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)");
    mediaQuery.addEventListener("change", checkDarkMode);

    return () => {
      observer.disconnect();
      mediaQuery.removeEventListener("change", checkDarkMode);
    };
  }, []);

  const option = useMemo(() => {
    const textColor = isDark ? "#d1d5db" : "#6b7280";
    const lineColor = isDark ? "#374151" : "#e5e7eb";
    const splitLineColor = isDark ? "#1f2937" : "#f3f4f6";
    // 각 선택지에 대한 색상 정의
    const colors = [
      "#3b82f6", // blue
      "#10b981", // green
      "#8b5cf6", // purple
      "#f59e0b", // yellow
      "#ec4899", // pink
      "#6366f1", // indigo
      "#ef4444", // red
      "#06b6d4", // cyan
    ];

    // 시리즈 데이터 생성
    const series = outcomes.map((outcome, index) => ({
      name: outcome.label,
      type: "line",
      data: data.map((point) => {
        // ECharts time 타입을 위한 형식 변환
        const timestamp = new Date(point.time).getTime();
        return [timestamp, point[outcome.id] || 0];
      }),
      smooth: true,
      symbol: "circle",
      symbolSize: 6,
      lineStyle: {
        width: 3,
      },
      itemStyle: {
        color: colors[index % colors.length],
      },
      areaStyle: {
        opacity: 0.1,
        color: colors[index % colors.length],
      },
      emphasis: {
        focus: "series",
      },
      animationDuration: 1000,
      animationEasing: "cubicOut",
    }));

    return {
      tooltip: {
        trigger: "axis",
        axisPointer: {
          type: "cross",
        },
        formatter: (params: any) => {
          const timestamp = params[0].axisValue;
          const date = typeof timestamp === 'number' ? new Date(timestamp) : new Date(timestamp);
          const timeStr = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')} ${String(date.getHours()).padStart(2, '0')}:${String(date.getMinutes()).padStart(2, '0')}`;
          let result = `<div style="margin-bottom: 4px;"><strong>${timeStr}</strong></div>`;
          params.forEach((param: any) => {
            result += `<div style="margin: 2px 0;">
              <span style="display:inline-block;width:10px;height:10px;border-radius:50%;background-color:${param.color};margin-right:5px;"></span>
              ${param.seriesName}: <strong>${(param.value[1] * 100).toFixed(1)}%</strong>
            </div>`;
          });
          return result;
        },
      },
      legend: {
        data: outcomes.map((o) => o.label),
        top: 10,
        textStyle: {
          color: textColor,
        },
        itemGap: 20,
      },
      grid: {
        left: "3%",
        right: "4%",
        bottom: "3%",
        top: "15%",
        containLabel: true,
      },
      xAxis: {
        type: "time",
        boundaryGap: false,
        axisLabel: {
          formatter: (value: number | string) => {
            const date = typeof value === 'number' ? new Date(value) : new Date(value);
            return `${date.getMonth() + 1}/${date.getDate()} ${date.getHours()}:${String(date.getMinutes()).padStart(2, "0")}`;
          },
          color: textColor,
        },
        axisLine: {
          lineStyle: {
            color: lineColor,
          },
        },
        splitLine: {
          show: true,
          lineStyle: {
            color: splitLineColor,
            type: "dashed",
          },
        },
      },
      yAxis: {
        type: "value",
        min: 0,
        max: 1,
        axisLabel: {
          formatter: (value: number) => `${(value * 100).toFixed(0)}%`,
          color: textColor,
        },
        axisLine: {
          lineStyle: {
            color: lineColor,
          },
        },
        splitLine: {
          lineStyle: {
            color: splitLineColor,
          },
        },
      },
      series,
      animation: true,
      animationDuration: 1000,
      animationEasing: "cubicOut",
    };
  }, [outcomes, data, isDark]);

  return (
    <div className="w-full">
      <ReactECharts
        option={option}
        style={{ height: `${height}px`, width: "100%" }}
        opts={{ renderer: "svg", locale: "KR" }}
      />
    </div>
  );
}

