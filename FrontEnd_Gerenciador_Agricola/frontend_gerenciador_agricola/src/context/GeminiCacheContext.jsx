// src/context/GeminiCacheContext.js
import React, { createContext, useState, useContext } from 'react';

// 1. Crie o Contexto
const GeminiCacheContext = createContext();

// 2. Crie o Provedor
export const GeminiCacheProvider = ({ children }) => {
    const [cachedResponse, setCachedResponse] = useState(null);

    // O valor do contexto é o estado do cache e a função para atualizá-lo
    const value = {
        cachedResponse,
        setCachedResponse,
    };

    return (
        <GeminiCacheContext.Provider value={value}>
            {children}
        </GeminiCacheContext.Provider>
    );
};

// 3. Crie um Hook personalizado para facilitar o uso
export const useGeminiCache = () => {
    return useContext(GeminiCacheContext);
};