"use client";

import { useEffect, useState } from "react";
import { formatPrice, formatChangePercent, getChangeColorClass } from "@/lib/utils";
import { getMultipleStockQuotes } from "@/lib/actions/finnhub.actions";
import { useWatchlist } from "@/hooks/useWatchlist";
import MiniChart from "@/components/MiniChart";
import Link from "next/link";
import { TailSpin } from "react-loader-spinner";

interface WatchlistItem {
    symbol: string;
    quote?: StockQuote;
    isLoading: boolean;
}

export default function WatchlistPage() {
    const [watchlistItems, setWatchlistItems] = useState<WatchlistItem[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const { watchlist, removeFromWatchlist: removeFromWatchlistHook } = useWatchlist();

    useEffect(() => {
        const loadWatchlist = async () => {
            if (watchlist.length === 0) {
                setWatchlistItems([]);
                setIsLoading(false);
                return;
            }

            // Initialize watchlist items with loading state
            const initialItems = watchlist.map((symbol: string) => ({
                symbol,
                isLoading: true
            }));
            setWatchlistItems(initialItems);

            try {
                // Fetch quotes for all symbols
                const quotes = await getMultipleStockQuotes(watchlist);

                // Update items with quote data
                const updatedItems = watchlist.map((symbol: string) => {
                    const quote = quotes.find(q => q.symbol === symbol);
                    return {
                        symbol,
                        quote,
                        isLoading: false
                    };
                });

                setWatchlistItems(updatedItems);
            } catch (error) {
                console.error("Error fetching stock quotes:", error);
                // Set all items to not loading even if error occurred
                setWatchlistItems(prev =>
                    prev.map(item => ({ ...item, isLoading: false }))
                );
            } finally {
                setIsLoading(false);
            }
        };

        loadWatchlist();
    }, [watchlist]);

    const handleRemoveFromWatchlist = (symbol: string) => {
        removeFromWatchlistHook(symbol);
    };

    if (isLoading) {
        return (
            <div className="p-6">
                <h1 className="font-semibold text-2xl text-gray-100 mb-6">
                    Watchlist
                </h1>
                <div className="flex flex-col items-center justify-center mt-20">
                    <TailSpin
                        height="60"
                        width="60"
                        color="#3B82F6"
                        ariaLabel="tail-spin-loading"
                        radius="1"
                        wrapperStyle={{}}
                        wrapperClass=""
                        visible={true}
                    />
                    <p className="text-gray-400 mt-4">Đang tải danh sách watchlist...</p>
                </div>
            </div>
        );
    }

    if (watchlistItems.length === 0) {
        return (
            <div className="p-6">
                <h1 className="font-semibold text-2xl text-gray-100 mb-6">
                    Watchlist
                </h1>
                <div className="text-center mt-20">
                    <div className="mb-4">
                        <svg
                            className="mx-auto h-16 w-16 text-gray-600"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={1.5}
                                d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z"
                            />
                        </svg>
                    </div>
                    <h3 className="text-lg font-medium text-gray-300 mb-2">
                        Danh sách yêu thích trống
                    </h3>
                    <p className="text-gray-500 mb-6">
                        Thêm cổ phiếu vào danh sách yêu thích để theo dõi
                    </p>
                    <Link
                        href="/"
                        className="inline-flex items-center px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg transition-colors"
                    >
                        Khám phá cổ phiếu
                    </Link>
                </div>
            </div>
        );
    }

    return (
        <div className="p-6">
            <div className="flex justify-between items-center mb-6">
                <h1 className="font-semibold text-2xl text-gray-100">
                    Watchlist
                </h1>
                <div className="text-sm text-gray-400">
                    {watchlistItems.length} cổ phiếu
                </div>
            </div>

            <div className="bg-gray-900 rounded-xl border border-gray-800 overflow-hidden">
                <table className="w-full">
                    <thead className="bg-gray-800">
                        <tr>
                            <th className="text-left py-4 px-6 text-sm font-semibold text-gray-300 uppercase tracking-wider">
                                Mã cổ phiếu
                            </th>
                            <th className="text-left py-4 px-6 text-sm font-semibold text-gray-300 uppercase tracking-wider hidden md:table-cell">
                                Biểu đồ
                            </th>
                            <th className="text-right py-4 px-6 text-sm font-semibold text-gray-300 uppercase tracking-wider">
                                Giá hiện tại
                            </th>
                            <th className="text-right py-4 px-6 text-sm font-semibold text-gray-300 uppercase tracking-wider">
                                Thay đổi (%)
                            </th>
                            <th className="text-center py-4 px-6 text-sm font-semibold text-gray-300 uppercase tracking-wider">
                                Hành động
                            </th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-800">
                        {watchlistItems.map((item) => (
                            <tr
                                key={item.symbol}
                                className="hover:bg-gray-800 transition-colors"
                            >
                                {/* Symbol Column */}
                                <td className="py-4 px-6">
                                    <Link
                                        href={`/stocks/${item.symbol}`}
                                        className="hover:opacity-80 transition-opacity"
                                    >
                                        <h3 className="text-lg font-semibold text-white">
                                            {item.symbol}
                                        </h3>
                                    </Link>
                                </td>

                                {/* Chart Column - Hidden on mobile */}
                                <td className="py-4 px-6 hidden md:table-cell">
                                    {item.quote && (
                                        <MiniChart
                                            symbol={item.symbol}
                                            changePercent={item.quote.changePercent}
                                        />
                                    )}
                                </td>

                                {/* Current Price Column */}
                                <td className="py-4 px-6 text-right">
                                    {item.isLoading ? (
                                        <div className="flex justify-end">
                                            <TailSpin
                                                height="20"
                                                width="20"
                                                color="#6B7280"
                                                ariaLabel="loading-price"
                                                radius="1"
                                                wrapperStyle={{}}
                                                wrapperClass=""
                                                visible={true}
                                            />
                                        </div>
                                    ) : item.quote ? (
                                        <div className="text-lg font-semibold text-white">
                                            {formatPrice(item.quote.currentPrice)}
                                        </div>
                                    ) : (
                                        <div className="text-sm text-gray-500">
                                            Không có dữ liệu
                                        </div>
                                    )}
                                </td>

                                {/* Change Percent Column */}
                                <td className="py-4 px-6 text-right">
                                    {item.isLoading ? (
                                        <div className="flex justify-end">
                                            <TailSpin
                                                height="20"
                                                width="20"
                                                color="#6B7280"
                                                ariaLabel="loading-change"
                                                radius="1"
                                                wrapperStyle={{}}
                                                wrapperClass=""
                                                visible={true}
                                            />
                                        </div>
                                    ) : item.quote ? (
                                        <div className={`text-sm font-semibold ${getChangeColorClass(item.quote.changePercent)}`}>
                                            {formatChangePercent(item.quote.changePercent)}
                                        </div>
                                    ) : (
                                        <div className="text-sm text-gray-500">
                                            --
                                        </div>
                                    )}
                                </td>

                                {/* Actions Column */}
                                <td className="py-4 px-6 text-center">
                                    <button
                                        onClick={() => handleRemoveFromWatchlist(item.symbol)}
                                        className="text-white bg-red-700 hover:text-red-400 transition-colors p-2 hover:bg-gray-700 rounded-lg cursor-pointer"
                                        title="Xóa khỏi watchlist"
                                    >
                                        remove
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
