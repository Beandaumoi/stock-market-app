'use client'

import { createContext, useContext, useState, ReactNode } from 'react';
import { TailSpin } from 'react-loader-spinner';

interface LoadingContextType {
    isLoading: boolean;
    setLoading: (loading: boolean) => void;
    loadingMessage: string;
    setLoadingMessage: (message: string) => void;
}

const LoadingContext = createContext<LoadingContextType | undefined>(undefined);

export const useLoading = () => {
    const context = useContext(LoadingContext);
    if (!context) {
        throw new Error('useLoading must be used within a LoadingProvider');
    }
    return context;
};

export const LoadingProvider = ({ children }: { children: ReactNode }) => {
    const [isLoading, setIsLoading] = useState(false);
    const [loadingMessage, setLoadingMessage] = useState('Đang tải...');

    const setLoading = (loading: boolean) => {
        setIsLoading(loading);
    };

    return (
        <LoadingContext.Provider
            value={{
                isLoading,
                setLoading,
                loadingMessage,
                setLoadingMessage
            }}
        >
            {children}
            {isLoading && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
                    <div className="bg-gray-900 rounded-lg p-6 flex flex-col items-center">
                        <TailSpin
                            height="50"
                            width="50"
                            color="#3B82F6"
                            ariaLabel="global-loading"
                            radius="1"
                            wrapperStyle={{}}
                            wrapperClass=""
                            visible={true}
                        />
                        <p className="text-gray-300 mt-3">{loadingMessage}</p>
                    </div>
                </div>
            )}
        </LoadingContext.Provider>
    );
};