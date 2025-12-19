import React, { useState, useEffect, useMemo } from 'react';
import { HistoricoService, SecoesService, AtividadesService, InsumosService, VeiculoService } from '../services/api';
import GenericTable from '../components/GenericTable';
import { Box, Button, Typography, Paper, MenuItem, Select, FormControl, IconButton, InputLabel, Grid,
  TextField,Dialog, DialogTitle, DialogContent, DialogActions, Tooltip } from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import VisibilityIcon from '@mui/icons-material/Visibility';
import { format } from 'date-fns';
import FormModal from '../components/FormModal';

function HistoricoAtividadesPage() {
  const [secaoId, setSecaoId] = useState('Todos');
  const [historico, setHistorico] = useState([]);
  const [secoes, setSecoes] = useState([]);
  const [atividades, setAtividades] = useState([]);
  const [insumos, setInsumos] = useState([]);
  const [modalOpen, setModalOpen] = useState(false);
  const [formData, setFormData] = useState({});
  const [editing, setEditing] = useState(false);
  const [selectedInsumo, setSelectedInsumo] = useState('');
  const [insumoQuantidade, setInsumoQuantidade] = useState('');
  const [selectedInsumos, setSelectedInsumos] = useState([]);
  const [veiculos, setVeiculos] = useState([]);
  const [selectedHistorico, setSelectedHistorico] = useState(null); 
  const [dialogOpen, setDialogOpen] = useState(false);

  const getSecaoNome = (id) => {
    const secao = secoes.find(s => s.id === id);
    return secao ? secao.nome : id;
  };
  const getAtividadeNome = (id) => {
    const atividade = atividades.find(a => a.id === id);
    return atividade ? atividade.nome : id;
  };
  const getInsumoNome = (id) => {
    const insumo = insumos.find(i => i.id === id);
    return insumo ? insumo.nome : id;
  };
  const getVeiculoNome = (id) => {
    const veiculo = veiculos.find(v => v.id === id);
    return veiculo ? veiculo.nome : id;
  };

  const parseBrazilianDate = (dateString) => {
    if (!dateString) return null;
    const [datePart, timePart] = dateString.split(' ');
    if (!datePart || !timePart) return null;
    const [day, month, year] = datePart.split('/');
    const [hour, minute] = timePart.split(':');
    return new Date(year, month - 1, day, hour, minute);
  };

  const formatBrazilianDate = (dateObject) => {
    if (!dateObject || isNaN(dateObject.getTime())) {
      return '';
    }
    return new Intl.DateTimeFormat('pt-BR', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    }).format(dateObject);
  };

  useEffect(() => {
    const fetchReferenceData = async () => {
      try {
        const secoesResponse = await SecoesService.listar();
        setSecoes(secoesResponse.data);

        const atividadesResponse = await AtividadesService.listar();
        setAtividades(atividadesResponse.data);

        const insumosResponse = await InsumosService.listar();
        setInsumos(insumosResponse.data);

        const veiculosResponse = await VeiculoService.listar();
        setVeiculos(veiculosResponse.data);

        await handleSearch();
      } catch (error) {
        console.error('Erro ao buscar dados de referência:', error);
      }
    };
    fetchReferenceData();
  }, []);

  const handleSearch = async () => {
    try {
      let response;
      if (secaoId && secaoId !== 'Todos') {
        response = await HistoricoService.listarPorSecao(secaoId);
      } else {
        response = await HistoricoService.listar();
      }
      setHistorico(response.data);
    } catch (error) {
      console.error('Erro ao buscar histórico:', error);
    }
  };

  const handleEdit = (item) => {

    const dateObject = parseBrazilianDate(item.dtAplicacao);

    const formattedForInput = dateObject
      ? format(dateObject, "yyyy-MM-dd'T'HH:mm")
      : '';

    const formattedItem = {
      ...item,
      dtAplicacao: formattedForInput
    };
    setFormData(formattedItem);
    setEditing(true);
    setSelectedInsumos(item.insumos || []);
    setModalOpen(true);
  };

  const handleNewRecord = () => {
    const initialData = {};
    if (secoes.length > 0) {
      initialData.idSecao = secoes[0].id;
    }
    if (atividades.length > 0) {
      initialData.idAtividade = atividades[0].id;
    }
    const now = new Date();
    const formattedNow = format(now, "yyyy-MM-dd'T'HH:mm");

    initialData.dtAplicacao = formattedNow;
    initialData.areaAplicada = '';

    setFormData(initialData);
    setEditing(false);
    setSelectedInsumos([]);
    setSelectedInsumo('');
    setInsumoQuantidade('');
    setModalOpen(true);
  };

  const handleChange = (name) => (event) => {
    setFormData((prev) => ({
      ...prev,
      [name]: event.target.value,
    }));
  };

  const handleViewDetails = (item) => {
    setSelectedHistorico(item);
    setDialogOpen(true);
  };

  const handleCloseDialog = () => {
    setDialogOpen(false);
    setSelectedHistorico(null);
  };

  const handleDelete = async (item) => {
    try {
      await HistoricoService.deletar(item.id);
      handleSearch();
    } catch (error) {
      console.error('Erro ao deletar registro:', error);
    }
  };

  const handleAddInsumo = () => {
    if (!selectedInsumo) {
    alert("Por favor, selecione um insumo para adicionar.");
    return;
  }

  if (!insumoQuantidade || parseFloat(insumoQuantidade) <= 0) {
    alert("Por favor, insira uma quantidade válida para o insumo.");
    return;
  }

    if (selectedInsumo && insumoQuantidade) {
      const insumoObj = {
        idInsumo: selectedInsumo,
        quantidade: parseFloat(insumoQuantidade)
      };
      setSelectedInsumos([...selectedInsumos, insumoObj]);
      setSelectedInsumo('');
      setInsumoQuantidade('');
    }
  };

  const handleRemoveInsumo = (index) => {
    const newInsumos = [...selectedInsumos];
    newInsumos.splice(index, 1);
    setSelectedInsumos(newInsumos);
  };

  const validateForm = () => {
    const requiredFields = ['idAtividade', 'dtAplicacao', 'idSecao', 'areaAplicada', 'idVeiculo', 'odometroInicial', 'odometroFinal'];
    const fieldNames = {
      idSecao: 'Seção',
      idAtividade: 'Atividade',
      dtAplicacao: 'Data da Aplicação',
      areaAplicada: 'Área Aplicada (HA)',
      odometroInicial: 'Odômetro Inicial',
      odometroFinal: 'Odômetro Final',
      idVeiculo: 'Identificação de Veículo',
    };

    for (const field of requiredFields) {
      const value = formData[field];

      if (!value || (typeof value === 'string' && value.trim() === '')) {
        const nomeCampo = fieldNames[field] || field;
        alert(`O campo "${nomeCampo}" é obrigatório.`);
        return false;
      }
    }
    const oInicial = parseFloat(formData.odometroInicial);
    const oFinal = parseFloat(formData.odometroFinal);

    if (oInicial > oFinal) {
        alert('O Horímetro Inicial não pode ser maior que o Horímetro Final.');
        return false;
    }

    const diferencaOdometro = oFinal - oInicial;
    const maxOdometroPorJornada = 15; 

    if (diferencaOdometro > maxOdometroPorJornada) {
        alert(`A diferença de horímetro (${diferencaOdometro} horas) parece muito alta para um serviço. Por favor, verifique os valores.`);
        return false;
    }

    return true;
  };


  const handleSubmit = async () => {
    let dataToSubmit;
    try {
      const dateObj = new Date(formData.dtAplicacao);
      const formattedDate = format(dateObj, 'dd/MM/yyyy HH:mm');


      dataToSubmit = {
        ...formData,
        dtAplicacao: formattedDate,
        areaAplicada: parseFloat(formData.areaAplicada),
        insumos: selectedInsumos,
        odometroInicial: parseFloat(formData.odometroInicial),
        odometroFinal: parseFloat(formData.odometroFinal),
        idVeiculo: formData.idVeiculo,
      };
      if (!validateForm()) {
        return;
      }
      if (!editing) {
        delete dataToSubmit.id;
      }

      await HistoricoService.salvar(dataToSubmit);
      setModalOpen(false);
      setFormData({});
      setSelectedInsumos([]);
      handleSearch();
    } catch (error) {
      console.error('Erro ao salvar registro:', error);
      console.log('Dados enviados (para debug):', dataToSubmit);
    }
  };

  const formatarNumero = (valor) => {
  if (valor === null || valor === undefined) {
    return 'N/A';
  }
  return valor.toLocaleString('pt-BR', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  });
};

  const processedData = useMemo(() => {
    return historico.map(item => {
      const insumosFormatados = item.insumos ? item.insumos.map(insumo => {
        return `${getInsumoNome(insumo.idInsumo)}: ${insumo.quantidade}`;
      }).join(', ') : '';

      const dateObject = parseBrazilianDate(item.dtAplicacao);
      const dataFormatada = formatBrazilianDate(dateObject);

      return {
        ...item,
        secaoNome: getSecaoNome(item.idSecao),
        atividadeNome: getAtividadeNome(item.idAtividade),
        veiculoNome: getVeiculoNome(item.idVeiculo),
        insumosFormatados,
        dataFormatada
      };
    });
  }, [historico, secoes, atividades, veiculos, insumos, getSecaoNome, getAtividadeNome, getInsumoNome, getVeiculoNome]);

  const customInsumosSection = (
    <>
      <Typography variant="h6" sx={{ mt: 2, mb: 2 }}>
        Insumos Aplicados
      </Typography>
      <Grid container spacing={2} alignItems="center">
        <Grid item xs={12} sm={5}>
          <FormControl fullWidth>
            <InputLabel id="insumo-label">Insumo</InputLabel>
            <Select
              labelId="insumo-label"
              value={selectedInsumo}
              onChange={(e) => setSelectedInsumo(e.target.value)}
              label="Insumo"
            >
              <MenuItem value=""><em>Selecione</em></MenuItem>
              {insumos.map((insumo) => (
                <MenuItem key={insumo.id} value={insumo.id}>{insumo.nome}</MenuItem>
              ))}
            </Select>
          </FormControl>
        </Grid>
        <Grid item xs={12} sm={5}>
          <TextField
            label="Quantidade"
            type="number"
            value={insumoQuantidade}
            onChange={(e) => setInsumoQuantidade(e.target.value)}
            fullWidth
            InputLabelProps={{ shrink: true }}
          />
        </Grid>
        <Grid item xs={12} sm={2}>
          <Button
            variant="contained"
            color="primary"
            onClick={handleAddInsumo}
            fullWidth
            sx={{ height: '56px' }}
          >
            Adicionar
          </Button>
        </Grid>
      </Grid>
      {selectedInsumos.length > 0 && (
        <Box sx={{ mt: 2, border: 1, borderColor: 'divider', borderRadius: 1, p: 2 }}>
          <Typography variant="subtitle1" sx={{ mb: 1 }}>
            Insumos Selecionados:
          </Typography>
          <Box component="ul" sx={{ pl: 2 }}>
            {selectedInsumos.map((insumo, index) => (
              <Box
                component="li"
                key={index}
                sx={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  mb: 1
                }}
              >
                <Typography>
                  {getInsumoNome(insumo.idInsumo)}: {insumo.quantidade}
                </Typography>
                <Button
                  size="small"
                  color="error"
                  onClick={() => handleRemoveInsumo(index)}
                >
                  Remover
                </Button>
              </Box>
            ))}
          </Box>
        </Box>
      )}
    </>
  );

  return (
    <Box sx={{ width: '100%', height: '100%' }}>
      <Paper elevation={3} sx={{ p: 3, borderRadius: 2 }}>

        <Box display="flex" justifyContent="space-between" alignItems="center" mb={3}>
          <Typography variant="h4" component="h1" gutterBottom>
            Histórico de Atividades
          </Typography>

          <Box display="flex" alignItems="center" gap={2}>

            <Button
              variant="contained"
              color="primary"
              startIcon={<AddIcon />}
              onClick={handleNewRecord}
              sx={{ whiteSpace: 'nowrap' }}
            >
              Novo Registro
            </Button>
          </Box>
        </Box>

        <GenericTable
          title="Histórico de Atividades"
          columns={[
            { field: 'secaoNome', headerName: 'Seção' },
            { field: 'atividadeNome', headerName: 'Atividade' },
            { field: 'dataFormatada', headerName: 'Data de Aplicação' },
            { field: 'veiculoNome', headerName: 'Veículo' },
          ]}
          rows={processedData}
          showActions={true}
          onEdit={handleEdit}
          onDelete={handleDelete}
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
        maxWidth="sm"
        fullWidth
      >
        <DialogTitle>
          Detalhes do Registro
        </DialogTitle>
        <DialogContent dividers>
          {selectedHistorico && (
            <Box>
              <Typography><b>Seção:</b> {selectedHistorico.secaoNome}</Typography>
              <Typography><b>Atividade:</b> {selectedHistorico.atividadeNome}</Typography>
              <Typography><b>Equipamento:</b> {selectedHistorico.veiculoNome}</Typography>
              <Typography><b>Odômetro Inicial:</b> {formatarNumero(selectedHistorico.odometroInicial)} Km</Typography>
              <Typography><b>Odômetro Final:</b> {formatarNumero(selectedHistorico.odometroFinal)} Km</Typography>
              <Typography><b>Data de Aplicação:</b> {selectedHistorico.dataFormatada}</Typography>
              <Typography><b>Área Aplicada:</b> {formatarNumero(selectedHistorico.areaAplicada)} (Ha)</Typography>
              <Typography sx={{ mt: 2 }}><b>Insumos:</b> {selectedHistorico.insumosFormatados}</Typography>
            </Box>
          )}
        </DialogContent>
        <DialogActions>
          <Button onClick={handleCloseDialog}>Fechar</Button>
          <Button onClick={() => { handleEdit(selectedHistorico); handleCloseDialog(); }}>
            Editar
          </Button>
          <Button color="error" onClick={() => { handleDelete(selectedHistorico); handleCloseDialog(); }}>
            Deletar
          </Button>
        </DialogActions>
      </Dialog>

      <FormModal
        open={modalOpen}
        handleClose={() => setModalOpen(false)}
        title={editing ? "Editar Registro" : "Novo Registro"}
        data={formData}
        handleChange={handleChange}
        handleSubmit={handleSubmit}
        fields={[
          { name: 'idSecao', label: 'Seção', type: 'select', options: secoes.map(s => ({ value: s.id, label: s.nome })) },
          { name: 'idAtividade', label: 'Atividade', type: 'select', options: atividades.map(a => ({ value: a.id, label: a.nome })) },
          { name: 'dtAplicacao', label: 'Data de Aplicação', type: 'datetime-local' },
          { name: 'areaAplicada', label: 'Área Aplicada (ha)', type: 'number' },
          { name: 'idVeiculo', label: 'Equipamento (Veículo)', type: 'select', options: veiculos.map(v => ({ value: v.id, label: v.nome })) },
          { name: 'odometroInicial', label: 'Odômetro Inicial', type: 'number' },
          { name: 'odometroFinal', label: 'Odômetro Final', type: 'number' },
        ]}
        customContent={customInsumosSection}
      />
    </Box>
  );
}

export default HistoricoAtividadesPage;