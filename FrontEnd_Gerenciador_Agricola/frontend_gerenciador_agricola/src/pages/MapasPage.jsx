import React, { useState, useEffect } from 'react';
import { MapasService, SecoesService } from '../services/api';
import GenericTable from '../components/GenericTable';
import {
  Box, Button, InputAdornment, Typography, Paper, TextField,
  IconButton, Dialog, DialogTitle, DialogContent, DialogActions, Tooltip
} from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import SearchIcon from '@mui/icons-material/Search';
import VisibilityIcon from '@mui/icons-material/Visibility';
import FileDownloadIcon from '@mui/icons-material/FileDownload'; // Importa o ícone de download
import FormModal from '../components/FormModal';

function MapasPage() {
  const [mapas, setMapas] = useState([]);
  const [modalOpen, setModalOpen] = useState(false);
  const [formData, setFormData] = useState({});
  const [file, setFile] = useState(null); // Estado para o arquivo de upload
  const [editing, setEditing] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [usuarios, setUsuarios] = useState([]);
  const [secoes, setSecoes] = useState([]);
  const [tiposMapa] = useState([
    { id: '1', nome: 'Mapa de Plantio' },
    { id: '2', nome: 'Mapa de Colheita' },
    { id: '3', nome: 'Mapa de Aplicação' },
    { id: '4', nome: 'Mapa de Análise de Solo' },
    { id: '5', nome: 'Mapa de Produtividade' }
  ]);
  const [statusOptions] = useState([
    { id: 'ATIVO', nome: 'Ativo' },
    { id: 'INATIVO', nome: 'Inativo' },
  ]);
  const [selectedMapa, setSelectedMapa] = useState(null);
  const [dialogOpen, setDialogOpen] = useState(false);

  const usuarioLogado = localStorage.getItem('username');

  useEffect(() => {
    fetchMapas();
    fetchSecoes();
    setUsuarios([{ id: usuarioLogado, nome: usuarioLogado }]);
  }, [usuarioLogado]);

  const fetchMapas = async () => {
    try {
      const response = await MapasService.listar();
      setMapas(response.data);
    } catch (error) {
      console.error("Erro ao buscar mapas:", error);
    }
  };

  const fetchSecoes = async () => {
    try {
      const response = await SecoesService.listar();
      setSecoes(response.data);
    } catch (error) {
      console.error("Erro ao buscar seções:", error);
    }
  };

  const getSecaoNome = (id) => secoes.find(s => s.id === id)?.nome || id;
  const getResponsavelNome = (id) => usuarios.find(u => u.id === id)?.nome || id;
  const getTipoMapaNome = (id) => tiposMapa.find(t => t.id === id)?.nome || id;
  const getStatusNome = (statusId) => statusOptions.find(s => s.id === statusId)?.nome || statusId;


  const handleChange = (name) => (event) => {
    setFormData((prev) => ({
      ...prev,
      [name]: event.target.value,
    }));
  };

  const handleFileChange = (event) => {
    setFile(event.target.files[0]);
  };

  const handleSubmit = async () => {
    try {
      const enrichedData = { ...formData, idResponsavel: usuarioLogado };

      if (editing) {
        // Lógica de edição
        const formDataToSave = new FormData();
        formDataToSave.append('mapa', new Blob([JSON.stringify(enrichedData)], { type: 'application/json' }));

        // NOVO: Adiciona o arquivo SOMENTE se um novo foi selecionado
        if (file) {
          formDataToSave.append('mapFile', file);
        }
        if (!validateForm()) {
          return;
        }

        // Chama a nova função de atualização no seu serviço
        await MapasService.atualizar(enrichedData.id, formDataToSave);

      } else {
        // Lógica de criação
        // Primeiro, verifique se o arquivo existe
        if (!file) {
          alert("Por favor, selecione um arquivo de mapa para fazer o upload.");
          return; // Interrompe a função e não envia a requisição
        }
        //Validação dos campos
        if (!validateForm()) {
          return;
        }

        const formDataToSave = new FormData();
        formDataToSave.append('mapa', new Blob([JSON.stringify(enrichedData)], { type: 'application/json' }));
        formDataToSave.append('mapFile', file);

        await MapasService.salvar(formDataToSave);
      }

      setModalOpen(false);
      setFormData({});
      setFile(null); // Limpa o estado do arquivo após a submissão
      fetchMapas();
    } catch (error) {
      if (error.response && error.response.data && error.response.data.message) {
        alert(error.response.data.message); // Exibe a mensagem de erro personalizada
      } else {
        // Caso seja um erro genérico (ex: erro de rede)
        alert('Ocorreu um erro ao salvar o registro. Por favor, tente novamente.');
      }
    }
  };



  const validateForm = () => {
    const requiredFields = ['nome', 'tipo', 'idSecao', 'status'];
    const fieldNames = {
      nome: 'Nome',
      idSecao: 'Seção',
      tipo: 'Tipo do Mapa',
      status: 'Status do Mapa',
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

  const handleEdit = (mapa) => {
    const mappedData = {
      ...mapa,
      tipoMapa: mapa.tipo
    };
    setFormData(mappedData);
    setEditing(true);
    setModalOpen(true);
  };

  const handleDelete = async (mapa) => {
    try {
      await MapasService.deletar(mapa.id);
      fetchMapas();
    } catch (error) {
      console.error("Erro ao deletar mapa:", error);
    }
  };

  const handleCreateNew = () => {
    const initialData = {
      status: 'ATIVO',
    };
    setFormData(initialData);
    setFile(null); // Garante que o estado do arquivo esteja limpo
    setEditing(false);
    setModalOpen(true);
  };

  const handleViewDetails = (mapa) => {
    setSelectedMapa(mapa);
    setDialogOpen(true);
  };

  const handleCloseDialog = () => {
    setDialogOpen(false);
    setSelectedMapa(null);
  };

  const handleDownload = (id) => {
    const downloadUrl = MapasService.download(id);
    window.open(downloadUrl, '_blank');
    alert("Após o download extraia o arquivo e coloque a pasta 'GS3_2630' no pendrive!");
  };


  const formatarData = (dataString) => {
    if (!dataString) return '';
    return new Date(dataString).toLocaleDateString('pt-BR', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric'
    });
  };

  const processedData = mapas
    .filter(mapa => mapa.nome?.toLowerCase().includes(searchTerm.toLowerCase()) || mapa.descricao?.toLowerCase().includes(searchTerm.toLowerCase()))
    .map(mapa => ({
      ...mapa,
      secaoNome: getSecaoNome(mapa.idSecao),
      tipoMapaNome: getTipoMapaNome(mapa.tipo),
      responsavelNome: getResponsavelNome(mapa.idResponsavel),
      dataCriacaoFormatada: formatarData(mapa.dtCriacao),
      dataModificacaoFormatada: mapa.dtUltimaModificacao ? formatarData(mapa.dtUltimaModificacao) : "Ainda não foi modificado",
      statusNome: getStatusNome(mapa.status)
    }));

  const formFields = [
    { name: 'nome', label: 'Nome', type: 'text', required: true },
    { name: 'idSecao', label: 'Seção', type: 'select', options: secoes.map(s => ({ value: s.id, label: s.nome })), required: true },
    { name: 'descricao', label: 'Descrição', type: 'text', multiline: true, rows: 3, fullWidth: true },
    { name: 'tipo', label: 'Tipo do Mapa', type: 'select', options: tiposMapa.map(t => ({ value: t.id, label: t.nome })) },
    { name: 'status', label: 'Status', type: 'select', options: statusOptions.map(s => ({ value: s.id, label: s.nome })) },
    { name: 'file', label: 'Arquivo do Mapa', type: 'file' } // Novo campo de upload
  ];



  return (
    <Box sx={{ width: '100%', height: '100%' }}>
      <Paper elevation={3} sx={{ p: 3, borderRadius: 2 }}>
        <Box display="flex" justifyContent="space-between" alignItems="center" mb={3}>
          <Typography variant="h4" component="h1" gutterBottom>
            Mapas Agrícolas
          </Typography>
          <Box display="flex" alignItems="center" gap={2}>
            <TextField
              label="Buscar por nome"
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
            <Button
              variant="contained"
              color="primary"
              startIcon={<AddIcon />}
              onClick={handleCreateNew}
            >
              Criar Mapa
            </Button>
          </Box>
        </Box>

        <GenericTable
          title="Mapas Agrícolas"
          columns={[
            { field: 'nome', headerName: 'Nome' },
            { field: 'secaoNome', headerName: 'Seção' },
            { field: 'dataModificacaoFormatada', headerName: 'Última Modificação' },
            { field: 'tipoMapaNome', headerName: 'Tipo' },
            { field: 'statusNome', headerName: 'Status' },
          ]}
          rows={processedData}
          onEdit={handleEdit}
          onDelete={handleDelete}
          showActions={true}
          extraActions={(row) => (
            <Tooltip title="Ver mais" arrow placement="top">
              <IconButton
                onClick={() => handleViewDetails(row)}
                color="secondary"
                size="small"
              >
                <VisibilityIcon fontSize="small" />
              </IconButton>
            </Tooltip>
          )}
        />
      </Paper>
      <Dialog
        open={dialogOpen}
        onClose={handleCloseDialog}
        maxWidth="md"
        fullWidth
      >
        <DialogTitle>
          Detalhes do Mapa
        </DialogTitle>
        <DialogContent dividers>
          {selectedMapa && (
            <Box>
              <Typography><b>Nome:</b> {selectedMapa.nome}</Typography>
              <Typography><b>Descrição:</b> {selectedMapa.descricao}</Typography>
              <Typography><b>Seção:</b> {selectedMapa.secaoNome}</Typography>
              <Typography><b>Usuário Responsável:</b> {selectedMapa.responsavelNome}</Typography>
              <Typography><b>Tipo:</b> {selectedMapa.tipoMapaNome}</Typography>
              <Typography><b>Status:</b> {selectedMapa.statusNome}</Typography>
              <Typography><b>Criado em:</b> {selectedMapa.dataCriacaoFormatada}</Typography>
              <Typography><b>Última Modificação:</b> {selectedMapa.dataModificacaoFormatada}</Typography>
              {selectedMapa.urlArquivoMapa && (
                <Typography>
                  <Button
                    variant="contained"
                    color="primary"
                    startIcon={<FileDownloadIcon />}
                    onClick={() => handleDownload(selectedMapa.id)} // Chama a função de download com o ID
                    sx={{ mt: 2 }}
                  >
                    Download do Mapa
                  </Button>
                </Typography>
              )}
            </Box>
          )}
        </DialogContent>
        <DialogActions>
          <Button color="error" onClick={() => { handleDelete(selectedMapa); handleCloseDialog(); }}>
            Deletar
          </Button>
          <Button color="primary" onClick={() => { handleEdit(selectedMapa); handleCloseDialog(); }}>
            Editar
          </Button>
          <Button onClick={handleCloseDialog}>Fechar</Button>
        </DialogActions>
      </Dialog>
      <FormModal
        open={modalOpen}
        handleClose={() => setModalOpen(false)}
        title={editing ? "Editar Mapa" : "Criar Mapa"}
        data={formData}
        handleChange={handleChange}
        handleSubmit={handleSubmit}
        fields={formFields}
        handleFileChange={handleFileChange}
      />
    </Box>
  );
}

export default MapasPage;