import React, { useState, useEffect, useMemo } from 'react';
import { AtividadesService } from '../services/api';
import GenericTable from '../components/GenericTable';
import FormModal from '../components/FormModal';
import ConfirmDialog from '../components/ConfirmDialog';
import { Box, Button, Typography, Paper, TextField, InputAdornment } from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import SearchIcon from '@mui/icons-material/Search';

function AtividadesAgricolasPage() {
  const [atividades, setAtividades] = useState([]);
  const [modalOpen, setModalOpen] = useState(false);
  const [formData, setFormData] = useState({});
  const [editing, setEditing] = useState(false);
  const [searchTerm, setSearchTerm] = useState(''); // Estado para o filtro de busca
  const [confirmDialogOpen, setConfirmDialogOpen] = useState(false);
  const [idToDelete, setIdToDelete] = useState(null);

  const fetchAtividades = async () => {
    try {
      const response = await AtividadesService.listar();
      setAtividades(response.data);
    } catch (e) {
      console.error('Erro ao buscar atividades', e);
    }
  };

  useEffect(() => {
    fetchAtividades();
  }, []);

  // Filtra as atividades com base no termo de busca
  const filteredAtividades = useMemo(() => {
    return atividades.filter(atividade =>
      atividade.nome.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [atividades, searchTerm]);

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

  const handleConfirmDelete = async () => {
    try {
      await AtividadesService.deletar(idToDelete);
      fetchAtividades(); // Recarrega a lista
    } catch (e) {
      console.error('Erro ao deletar atividade', e);
    } finally {
      handleCloseConfirmDialog(); // Sempre fecha o diálogo
    }
  };
  const handleOpenConfirmDialog = (item) => {
    setIdToDelete(item.id);
    setConfirmDialogOpen(true);
  };

  const handleCloseConfirmDialog = () => {
    setConfirmDialogOpen(false);
    setIdToDelete(null);
  };

  const validateForm = () => {
    const requiredFields = ['nome'];
    const fieldNames = {
      nome: 'Nome',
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

  const handleSubmit = async () => {
    try {
      if (!validateForm()) {
        return;
      }
      if (editing) {
        await AtividadesService.atualizar(formData.id, formData);
      } else {
        await AtividadesService.salvar(formData);
      }
      setModalOpen(false);
      setFormData({});
      fetchAtividades();
    } catch (error) {
      if (error.response && error.response.data && error.response.data.message) {
        alert(error.response.data.message); // Exibe a mensagem de erro personalizada
      } else {
        // Caso seja um erro genérico (ex: erro de rede)
        alert('Ocorreu um erro ao salvar o registro. Por favor, tente novamente.');
      }
    }
  };

  return (
    // Box para ocupar toda a área de conteúdo do dashboard
    <Box sx={{ width: '100%', height: '100%' }}>
      {/* Paper com altura fluida, se ajusta ao conteúdo */}
      <Paper elevation={3} sx={{ p: 3, borderRadius: 2 }}>
        <Box display="flex" justifyContent="space-between" alignItems="center" mb={3}>
          <Typography variant="h4" component="h1" gutterBottom>
            Gerenciamento de Atividades Agrícolas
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
            {/* Botão para nova atividade */}
            <Button
              variant="contained"
              color="primary"
              startIcon={<AddIcon />}
              onClick={() => { setFormData({}); setEditing(false); setModalOpen(true); }}
            >
              Nova Atividade
            </Button>
          </Box>
        </Box>

        <GenericTable
          title="Atividades Agrícolas"
          columns={[
            { field: 'nome', headerName: 'Nome da Atividade' },
          ]}
          rows={filteredAtividades} // Passa a lista filtrada para a tabela
          onEdit={handleEdit}
          onDelete={handleOpenConfirmDialog}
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
        title={editing ? "Editar Atividade" : "Cadastrar Atividade"}
        fields={[
          { name: 'nome', label: 'Nome da Atividade' },
        ]}
      />
      <ConfirmDialog
        open={confirmDialogOpen}
        onClose={handleCloseConfirmDialog}
        onConfirm={handleConfirmDelete}
        title="Confirmar Exclusão"
        description="Tem certeza que deseja deletar esta atividade? Esta ação não pode ser desfeita."
      />
    </Box>
  );
}

export default AtividadesAgricolasPage;