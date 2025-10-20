"use client";

import { useState, useEffect } from "react";
import { getWatchlist, saveWatchlist } from "@/lib/utils";

/**
 * Custom hook to manage watchlist state with synchronization across components
 */
export const useWatchlist = () => {
  const [watchlist, setWatchlist] = useState<string[]>([]);

  // Initialize watchlist from localStorage
  useEffect(() => {
    setWatchlist(getWatchlist());
  }, []);

  // Listen for watchlist changes from other components
  useEffect(() => {
    const handleWatchlistChange = () => {
      setWatchlist(getWatchlist());
    };

    window.addEventListener("storage", handleWatchlistChange);
    window.addEventListener("watchlistChanged", handleWatchlistChange);

    return () => {
      window.removeEventListener("storage", handleWatchlistChange);
      window.removeEventListener("watchlistChanged", handleWatchlistChange);
    };
  }, []);

  const addToWatchlist = (symbol: string) => {
    const currentWatchlist = getWatchlist();
    if (!currentWatchlist.includes(symbol)) {
      const updatedWatchlist = [...currentWatchlist, symbol];
      saveWatchlist(updatedWatchlist);
      setWatchlist(updatedWatchlist);
      window.dispatchEvent(new CustomEvent("watchlistChanged"));
    }
  };

  const removeFromWatchlist = (symbol: string) => {
    const currentWatchlist = getWatchlist();
    const updatedWatchlist = currentWatchlist.filter((s) => s !== symbol);
    saveWatchlist(updatedWatchlist);
    setWatchlist(updatedWatchlist);
    window.dispatchEvent(new CustomEvent("watchlistChanged"));
  };

  const toggleWatchlist = (symbol: string) => {
    const currentWatchlist = getWatchlist();
    const isInWatchlist = currentWatchlist.includes(symbol);

    if (isInWatchlist) {
      removeFromWatchlist(symbol);
    } else {
      addToWatchlist(symbol);
    }

    return !isInWatchlist;
  };

  const isInWatchlist = (symbol: string): boolean => {
    return watchlist.includes(symbol);
  };

  return {
    watchlist,
    addToWatchlist,
    removeFromWatchlist,
    toggleWatchlist,
    isInWatchlist,
  };
};
