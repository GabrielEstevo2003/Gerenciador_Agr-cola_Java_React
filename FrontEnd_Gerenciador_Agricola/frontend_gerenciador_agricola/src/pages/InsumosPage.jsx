import React, { useEffect, useState, useMemo } from 'react';
import GenericTable from '../components/GenericTable';
import FormModal from '../components/FormModal';
import { InsumosService } from '../services/api';
import { Box, Button, Typography, Paper, TextField, InputAdornment } from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import SeachIcon from '@mui/icons-material/Search'

export default function InsumosPage() {
  const [insumos, setInsumos] = useState([]);
  const [modalOpen, setModalOpen] = useState(false);
  const [formData, setFormData] = useState({});
  const [editing, setEditing] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');

  const fetchInsumos = async () => {
    try {
      const response = await InsumosService.listar();
      console.log('Dados recebidos da API:', response.data);
      setInsumos(response.data);
    } catch (e) {
      console.error('Erro ao buscar insumos', e);
    }
  };

  useEffect(() => {
    fetchInsumos();
  }, []);

  const filteredInsumos = useMemo(() => {
    return insumos.filter(insumo =>
      insumo.nome.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [insumos, searchTerm])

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
    await InsumosService.deletar(item.id);
    fetchInsumos();
  };



  const validateForm = () => {
    const requiredFields = ['nome', 'tipo', 'unidade'];
    const fieldNames = {
      nome: 'Nome',
      tipo: 'Tipo',
      unidade: 'Unidade de Medida'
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
    console.log("Dados enviados:", formData);
    try {
      if (!validateForm()) {
        return;
      }
      if (editing) {
        await InsumosService.atualizar(formData.id, formData);
      } else {
        await InsumosService.salvar(formData);
      }
      setModalOpen(false);
      setFormData({});
      fetchInsumos();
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
    // O Box externo agora ocupa a largura total do contêiner pai
    <Box sx={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column' }}>
      <Paper elevation={3} sx={{ p: 3, borderRadius: 2, flexDirection: 'column' }}>
        <Box display="flex" justifyContent="space-between" alignItems="center" mb={3}>
          <Typography variant="h4" component="h1" gutterBottom>
            Gerenciamento de Insumos
          </Typography>
          <Box display="flex" alignItems="center" gap={2}>
            <TextField
              label="Pesquisar por Nome"
              variant='outlined'
              size='small'
              value={searchTerm}
              onChange={(e) => {
                console.log('Termo de busca:', e.target.value); // Adicione esta linha
                setSearchTerm(e.target.value);
              }}
              sx={{ width: 300 }}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <SeachIcon />
                  </InputAdornment>
                ),
              }}
            />

            <Button
              variant="contained"
              color="primary"
              startIcon={<AddIcon />}
              onClick={() => { setFormData({}); setEditing(false); setModalOpen(true); }}
            >
              Novo Insumo
            </Button>
          </Box>
        </Box>

        <GenericTable
          title="Insumos"
          columns={[
            { field: 'nome', headerName: 'Nome' },
            { field: 'tipo', headerName: 'Tipo' },
            { field: 'unidade', headerName: 'Unidade de Medida' },
            { field: 'descricao', headerName: 'Descrição' },

          ]}
          rows={filteredInsumos}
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
        title={editing ? "Editar Insumo" : "Cadastrar Insumo"}
        fields={[
          { name: 'nome', label: 'Nome' },
          { name: 'tipo', label: 'Tipo', type: 'select', options: [
            {value: 'Herbicida', label: 'Herbicida'},
            {value: 'Adubo', label: 'Adubo'},
            {value: 'Fertilizante', label: 'Fertilizante'},
            {value: 'Corretivos', label: 'Corretivos'},
            {value: 'Inseticidas', label: 'Inseticidas'},
            {value: 'Fungicidas', label: 'Fungicidas'},
            {value: 'Biológicos', label: 'Biológicos'},
            {value: 'Adjuvantes', label: 'Adjuvantes'},
            {value: 'Foliares', label: 'Foliares'},
          ] },
          { name: 'unidade', label: 'Unidade de Medida', type: 'select', options: [
            { value: 'Kg', label: 'Quilogramas (Kg)'},
            { value: 'Mg', label: 'Miligramas (Mg)'},
            { value: 'L', label: 'Litros (L)'},
            { value: 'Ml', label: 'Mililitros (Ml)'},
            {value: 'Un', label: 'Unidade (Un)'},
        ]},
          { name: 'descricao', label: 'Descrição' },
        ]}
      />
    </Box>
  );
}