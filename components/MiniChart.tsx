"use client";

import { useEffect, useRef } from "react";

type MiniChartProps = {
    symbol: string;
    changePercent: number;
    className?: string;
};

export default function MiniChart({ symbol, changePercent, className = "" }: MiniChartProps) {
    const containerRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (!containerRef.current) return;

        const container = containerRef.current;

        // Clear previous widget
        container.innerHTML = "";

        const script = document.createElement("script");
        script.src = "https://s3.tradingview.com/external-embedding/embed-widget-mini-symbol-overview.js";
        script.async = true;
        script.innerHTML = JSON.stringify({
            symbol: symbol,
            width: "100%",
            height: "100%",
            locale: "en",
            dateRange: "1D",
            colorTheme: "dark",
            trendLineColor: changePercent >= 0 ? "rgba(34, 197, 94, 1)" : "rgba(239, 68, 68, 1)",
            underLineColor: changePercent >= 0 ? "rgba(34, 197, 94, 0.3)" : "rgba(239, 68, 68, 0.3)",
            underLineBottomColor: "rgba(0, 0, 0, 0)",
            isTransparent: true,
            autosize: false,
            largeChartUrl: "",
            noTimeScale: true,
            chartOnly: true,
        });

        container.appendChild(script);

        return () => {
            container.innerHTML = "";
        };
    }, [symbol, changePercent]);

    return (
        <div
            ref={containerRef}
            className={`tradingview-widget-container ${className}`}
            style={{ height: "60px", width: "120px" }}
        />
    );
}