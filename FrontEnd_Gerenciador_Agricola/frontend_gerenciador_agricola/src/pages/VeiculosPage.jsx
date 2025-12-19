import React, { useState, useEffect, useMemo } from 'react';
import { VeiculoService } from '../services/api';
import GenericTable from '../components/GenericTable';
import FormModal from '../components/FormModal';
import { Box, Button, Typography, Paper, TextField, InputAdornment } from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import SearchIcon from '@mui/icons-material/Search';

function VeiculosPage() {
    const [veiculos, setVeiculos] = useState([]);
    const [modalOpen, setModalOpen] = useState(false);
    const [formData, setFormData] = useState({});
    const [editing, setEditing] = useState(false);
    const [searchTerm, setSearchTerm] = useState(''); // Estado para o filtro de busca

    const fetchVeiculos = async () => {
        try {
            const response = await VeiculoService.listar();
            setVeiculos(response.data);
        } catch (e) {
            console.error('Erro ao buscar veiculos', e);
        }
    };

    useEffect(() => {
        fetchVeiculos();
    }, []);

    // Filtra as atividades com base no termo de busca
    const filteredVeiculos = useMemo(() => {
        return veiculos.filter(veiculo =>
            veiculo.nome.toLowerCase().includes(searchTerm.toLowerCase())
        );
    }, [veiculos, searchTerm]);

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
            await VeiculoService.deletar(item.id);
            fetchVeiculos();
        } catch (e) {
            console.error('Erro ao deletar veiculo', e);
        }
    };


    const validateForm = () => {
        const requiredFields = ['nome', 'tipo'];
        const fieldNames = {
            nome: 'Identificação do Veículo',
            tipo: 'Tipo do Veículo',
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
                await VeiculoService.atualizar(formData.id, formData);
            } else {
                await VeiculoService.salvar(formData);
            }
            setModalOpen(false);
            setFormData({});
            fetchVeiculos();
        } catch (error) {
            if (error.response && error.response.data && error.response.data.message) {
                alert(error.response.data.message); // Exibe a mensagem de erro personalizada
            } else {
                // Caso seja um erro genérico (ex: erro de rede)
                alert('Ocorreu um erro ao salvar o registro. Por favor, tente novamente.');
            }
        }
    };

    const veiculoFields = [
        { name: 'nome', label: 'Identificação do Veículo' },
        {
            name: 'tipo',
            label: 'Tipo do Veículo',
            type: 'select',
            options: [
                // Corrija o formato aqui para um array de objetos
                { value: 'Trator', label: 'Trator' },
                { value: 'Caminhão', label: 'Caminhão' },
                { value: 'Carro', label: 'Carro' },
                { value: 'Moto', label: 'Moto' },
                { value: 'Outro', label: 'Outro' },
            ]
        },
    ];

    return (
        // Box para ocupar toda a área de conteúdo do dashboard
        <Box sx={{ width: '100%', height: '100%' }}>
            {/* Paper com altura fluida, se ajusta ao conteúdo */}
            <Paper elevation={3} sx={{ p: 3, borderRadius: 2 }}>
                <Box display="flex" justifyContent="space-between" alignItems="center" mb={3}>
                    <Typography variant="h4" component="h1" gutterBottom>
                        Gerenciamento de Veículos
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
                        <Button
                            variant="contained"
                            color="primary"
                            startIcon={<AddIcon />}
                            onClick={() => { setFormData({}); setEditing(false); setModalOpen(true); }}
                        >
                            Novo Veículo
                        </Button>
                    </Box>
                </Box>

                <GenericTable
                    title="Veiculos"
                    columns={[
                        { field: 'nome', headerName: 'Identificação do Veículo' },
                        { field: 'tipo', headerName: 'Tipo do Veiculo' },

                    ]}
                    rows={filteredVeiculos} // Passa a lista filtrada para a tabela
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
                title={editing ? "Editar Veiculo" : "Cadastrar Veiculo"}
                fields={veiculoFields}
            />
        </Box>
    );
}

export default VeiculosPage;