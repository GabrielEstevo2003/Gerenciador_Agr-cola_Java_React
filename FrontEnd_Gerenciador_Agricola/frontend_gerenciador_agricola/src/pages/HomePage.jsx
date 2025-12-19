// src/pages/HomePage.js
import React, { useState } from 'react';
import { GeminiService } from '../services/api';
import { Box, Typography, Button } from '@mui/material';
import ReactMarkdown from 'react-markdown';
import { useGeminiCache } from '../context/GeminiCacheContext';

export default function HomePage() {
    const { cachedResponse, setCachedResponse } = useGeminiCache();
    const [insights, setInsights] = useState(cachedResponse || '');
    const [loading, setLoading] = useState(false); // Altere para 'false'

    async function fetchInsights() {
        // Adicione um botão para iniciar o carregamento
        setLoading(true);
        try {
            const response = await GeminiService.perguntar();
            const apiData = response.data;

            if (apiData.candidates && apiData.candidates.length > 0) {
                const geminiText = apiData.candidates[0].content.parts[0].text;
                setInsights(geminiText);
                setCachedResponse(geminiText);
            } else {
                setInsights('Não foi possível obter uma resposta de texto válida da API.');
            }
        } catch (error) {
            console.error('Erro ao buscar insights:', error);
            setInsights('Não foi possível carregar os insights. Verifique a conexão com a API.');
        } finally {
            setLoading(false);
        }
    }

    // Remova o useEffect com a chamada automática
    // A requisição agora será feita apenas pelo clique no botão

    return (
        <Box sx={{ p: 3 }}>
            <Typography variant="h4" gutterBottom>
                Insights do Agronegócio
            </Typography>
            <Button
                variant="contained"
                onClick={fetchInsights}
                disabled={loading}
                sx={{ mb: 2 }}
            >
                {loading ? 'Gerando...' : 'Gerar Novos Insights'}
            </Button>
            {insights && (
                <Box>
                    <ReactMarkdown>{insights}</ReactMarkdown>
                </Box>
            )}
        </Box>
    );
}