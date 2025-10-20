'use client'

import { NAV_ITEMS } from "@/lib/constants"
import { usePathname, useRouter } from "next/navigation";
import SearchCommand from "./SearchCommand";
import { useState } from "react";
import { TailSpin } from "react-loader-spinner";
import { useLoading } from "./LoadingProvider";

const NavItems = ({ initialStocks }: { initialStocks: StockWithWatchlistStatus[] }) => {
    const pathname = usePathname();
    const router = useRouter();
    const [loadingPath, setLoadingPath] = useState<string | null>(null);
    const { setLoading, setLoadingMessage } = useLoading();

    const isActive = (path: string) => {
        if (path === "/") return pathname === "/";
        return pathname?.startsWith(path);
    }

    const handleNavigation = (href: string) => {
        if (href === pathname) return; // Don't navigate if already on the page

        setLoadingPath(href);
        setLoading(true);
        setLoadingMessage(`Đang chuyển đến ${NAV_ITEMS.find(item => item.href === href)?.label}...`);

        router.push(href);

        // Clear loading after navigation
        setTimeout(() => {
            setLoadingPath(null);
            setLoading(false);
        }, 1500);
    }

    return (
        <ul className="flex flex-col sm:flex-row p-2 gap-3 sm:gap-10 font-medium cursor-pointer">
            {
                NAV_ITEMS.map(({ href, label }) => {
                    if (href === '/search') return (
                        <li key='search-trigger'>
                            <SearchCommand label="Search" renderAs="text" initialStocks={initialStocks} />
                        </li>
                    )
                    return (
                        <li key={href}>
                            <button
                                onClick={() => handleNavigation(href)}
                                className={`hover:text-yellow-500 transition-colors flex items-center ${isActive(href) ? "text-gray-100" : ""
                                    } ${loadingPath === href ? "pointer-events-none" : ""}`}
                                disabled={loadingPath === href}
                            >
                                {loadingPath === href ? (
                                    <div className="flex items-center cursor-pointer">
                                        <TailSpin
                                            height="14"
                                            width="14"
                                            color="#EAB308"
                                            ariaLabel="navigating"
                                            radius="1"
                                            wrapperStyle={{}}
                                            wrapperClass="mr-1"
                                            visible={true}
                                        />
                                        {label}
                                    </div>
                                ) : (
                                    label
                                )}
                            </button>
                        </li>
                    )
                })
            }
        </ul>
    )
}

export default NavItems