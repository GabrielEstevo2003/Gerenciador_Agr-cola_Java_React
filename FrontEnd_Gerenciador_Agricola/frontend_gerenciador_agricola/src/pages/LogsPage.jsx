// LogsPage.jsx

import React, { useEffect, useState, useMemo } from 'react';
import GenericTable from '../components/GenericTable';
import { LogsService } from '../services/api';
import { Box, Typography, Paper, TextField, InputAdornment, Chip } from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';

function LogsPage() {
  const [logs, setLogs] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');

  const fetchLogs = async () => {
    try {
      const response = await LogsService.listar();
      const logsDesordenados = response.data;

      const logsOrdenados = [...logsDesordenados].sort((a, b) => {
        return new Date(b.dtAcao) - new Date(a.dtAcao);
      });

      setLogs(logsOrdenados);
    } catch (e) {
      console.error('Erro ao buscar logs', e);
    }
  };

  useEffect(() => {
    fetchLogs();
  }, []);

  const filteredLogs = useMemo(() => {
    return logs.filter(log => {
      const idUsuario = log.idUsuario ? log.idUsuario.toLowerCase() : '';
      const acao = log.acao ? log.acao.toLowerCase() : '';
      const lowerCaseSearchTerm = searchTerm.toLowerCase();

      return idUsuario.includes(lowerCaseSearchTerm) || acao.includes(lowerCaseSearchTerm);
    });
  }, [logs, searchTerm]);

  

  // Formata a data e hora para um formato mais legível
  const formatDateTime = (isoString) => {
    // Adiciona esta verificação para garantir que a string é válida
    if (!isoString) {
      return ''; // Retorna uma string vazia se o valor for nulo ou indefinido
    }
    const date = new Date(isoString);
    // Adiciona esta verificação para garantir que o objeto Date é válido
    if (isNaN(date.getTime())) {
      console.error("Data inválida recebida:", isoString);
      return isoString; // Retorna a string original ou uma mensagem de erro
    }

    const options = {
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
    };
    return new Intl.DateTimeFormat('pt-BR', options).format(date);
  };

  const formattedLogs = useMemo(() => {
    return filteredLogs.map(log => ({
      ...log,
      // Garante que a função é chamada apenas com uma string
      dtAcao: formatDateTime(log.dtAcao),
    }));
  }, [filteredLogs]);

  return (
    <Box sx={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column' }}>
      <Paper elevation={3} sx={{ p: 3, borderRadius: 2, flex: 1, display: 'flex', flexDirection: 'column' }}>
        <Box display="flex" justifyContent="space-between" alignItems="center" mb={3}>
          <Typography variant="h4" component="h1" gutterBottom>
            Logs do Sistema
          </Typography>
          <Box display="flex" alignItems="center" gap={2}>
            <TextField
              label="Pesquisar..."
              variant='outlined'
              size='small'
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <SearchIcon />
                  </InputAdornment>
                ),
              }}
            />
            <Chip
              label={`Total: ${logs.length}`}
              color="primary"
              size="small"
              sx={{ fontWeight: 'medium' }}
            />
          </Box>
        </Box>

        <GenericTable
          title="Registro de Ações"
          columns={[
            { field: 'idUsuario', headerName: 'Usuário' },
            { field: 'acao', headerName: 'Ação' },
            {
              field: 'dtAcao',
              headerName: 'Data e Hora',
              filterType: 'date'
            }
          ]}
          rows={formattedLogs}
          onEdit={null}
          onDelete={null}
          showActions={false}
        />
      </Paper>
    </Box>
  );
}

export default LogsPage;