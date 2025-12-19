import React, { useEffect, useState, useMemo } from "react";
import { SecoesService } from "../services/api";
import GenericTable from '../components/GenericTable';
import FormModal from '../components/FormModal';
import { Box, Button, Typography, Paper, TextField, InputAdornment } from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import SearchIcon from '@mui/icons-material/Search';

function SecoesPage() {
  const [secoes, setSecoes] = useState([]);
  const [modalOpen, setModalOpen] = useState(false);
  const [formData, setFormData] = useState({});
  const [editing, setEditing] = useState(false);
  const [searchTerm, setSearchTerm] = useState(''); // Estado para o filtro de busca
  const [usuarios, setUsuarios] = useState([]); // Ainda mantido para o getResponsavelNome

  // Usuário logado atual (usamos o ID, que é o nome de usuário)
  const usuarioLogado = localStorage.getItem('username');

  const fetchSecoes = async () => {
    try {
      const response = await SecoesService.listar();
      setSecoes(response.data);
    } catch (e) {
      console.error('Erro ao buscar seções', e);
    }
  };

  useEffect(() => {
    fetchSecoes();
    // Simular lista de usuários para exibir o nome do responsável
    setUsuarios([
      { id: usuarioLogado, nome: usuarioLogado }
    ]);
  }, [usuarioLogado]);



  const validateForm = () => {
    const requiredFields = ['nome', 'area', 'corte'];
    const fieldNames = {
      nome: 'Nome',
      area: 'Área',
      corte: 'Corte',
    };

    for (const field of requiredFields) {
      const value = formData[field];
      if (!value || (typeof value === 'string' && value.trim() === '')) {
        const nomeCampo = fieldNames[field] || field;
        alert(`O campo "${nomeCampo}" é obrigatório.`);
        return false;
      }
    }
    return true;
  };


  // Filtra as seções com base no termo de busca
  const filteredSecoes = useMemo(() => {
    return secoes.filter(secao =>
      secao.nome.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [secoes, searchTerm]);

  const handleEdit = (item) => {
    setFormData(item);
    setEditing(true);
    setModalOpen(true);
  };

  const handleChange = (name) => (event) => {
    setFormData((prev) => ({
      ...prev,
      [name]: event.target.value,
    }));
  };

  const handleDelete = async (item) => {
    try {
      await SecoesService.deletar(item.id);
      fetchSecoes();
    } catch (e) {
      console.error('Erro ao deletar seção', e);
    }
  };

  const handleSubmit = async () => {
    try {
      if (!validateForm()) {
        return;
      }
      // Adiciona o idResponsavel como o usuário logado antes de salvar
      const dataToSave = { ...formData, idResponsavel: usuarioLogado };

      if (editing) {
        await SecoesService.atualizar(dataToSave.id, dataToSave);
      } else {
        await SecoesService.salvar(dataToSave);
      }
      setModalOpen(false);
      setFormData({});
      fetchSecoes();
    } catch (error) {
      if (error.response && error.response.data && error.response.data.message) {
        alert(error.response.data.message); // Exibe a mensagem de erro personalizada
      } else {
        // Caso seja um erro genérico (ex: erro de rede)
        alert('Ocorreu um erro ao salvar o registro. Por favor, tente novamente.');
      }
    }
  };

  // Função para obter nome do responsável a partir do ID
  const getResponsavelNome = (id) => {
    const usuario = usuarios.find(u => u.id === id);
    return usuario ? usuario.nome : id;
  };

  // Processar dados para exibição na tabela (useMemo para otimizar)
  const processedData = useMemo(() => {
    return filteredSecoes.map(secao => {
      return {
        ...secao,
        responsavelNome: getResponsavelNome(secao.idResponsavel)
      };
    });
  }, [filteredSecoes, usuarios]);

  return (
    // Box para ocupar toda a área de conteúdo do dashboard
    <Box sx={{ width: '100%', height: '100%' }}>
      {/* Paper com altura fluida, se ajusta ao conteúdo */}
      <Paper elevation={3} sx={{ p: 3, borderRadius: 2 }}>
        <Box display="flex" justifyContent="space-between" alignItems="center" mb={3}>
          <Typography variant="h4" component="h1" gutterBottom>
            Gerenciamento de Seções
          </Typography>
          <Box display="flex" alignItems="center" gap={2}>
            {/* Campo de pesquisa por nome */}
            <TextField
              label="Pesquisar por nome"
              variant="outlined"
              size="small"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              sx={{ width: 300 }}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <SearchIcon />
                  </InputAdornment>
                ),
              }}
            />
            {/* Botão para nova seção */}
            <Button
              variant="contained"
              color="primary"
              startIcon={<AddIcon />}
              onClick={() => { setFormData({}); setEditing(false); setModalOpen(true); }}
            >
              Nova Seção
            </Button>
          </Box>
        </Box>

        <GenericTable
          title="Seções"
          columns={[
            { field: 'nome', headerName: 'Nome' },
            { field: 'area', headerName: 'Área (ha)' },
            { field: 'responsavelNome', headerName: 'Responsável' },
            { field: 'corte', headerName: 'Corte' },
          ]}
          rows={processedData} // Passa a lista filtrada e processada
          onEdit={handleEdit}
          onDelete={handleDelete}
          showActions={true}

        />
      </Paper>

      <FormModal
        open={modalOpen}
        handleClose={() => setModalOpen(false)}
        data={formData}
        setData={setFormData}
        handleSubmit={handleSubmit}
        handleChange={handleChange}
        title={editing ? "Editar Seção" : "Cadastrar Seção"}
        fields={[
          { name: 'nome', label: 'Nome' },
          { name: 'area', label: 'Área (ha)', type: 'number' },
          { name: 'corte', label: 'Corte', type: 'number' },
        ]}
      />
    </Box>
  );
}
export default SecoesPage;