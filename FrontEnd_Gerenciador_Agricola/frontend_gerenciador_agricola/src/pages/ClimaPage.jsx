import React, { useState, useEffect } from "react";
import {
  Box,
  Typography,
  Paper,
  Grid,
  Card,
  CircularProgress,
  Divider,
} from "@mui/material";
import {
  WiDaySunny,
  WiCloudy,
  WiRain,
  WiStrongWind,
  WiThermometer,
  WiHumidity,
  WiThermometerExterior,
} from "react-icons/wi";
import { styled } from '@mui/material/styles';
import { ClimaService } from '../services/api'; // Importando o serviço de API real

// Componente para estilizar os cards de previsão
const StyledCard = styled(Card)(({ theme }) => ({
  minHeight: 120,
  display: 'flex',
  flexDirection: 'column',
  justifyContent: 'center',
  alignItems: 'center',
  textAlign: 'center',
  padding: theme.spacing(2),
  transition: 'box-shadow 0.3s ease-in-out',
  '&:hover': {
    boxShadow: theme.shadows[6],
  },
}));

// Função para obter o ícone com base na descrição
const getIconFromDescription = (description) => {
  const lowerCaseDesc = description.toLowerCase();
  if (lowerCaseDesc.includes("chuva")) {
    return <WiRain size={48} color="#1976d2" />;
  }
  if (lowerCaseDesc.includes("limpo")) {
    return <WiDaySunny size={48} color="#FFD700" />;
  }
  if (lowerCaseDesc.includes("nuvens") || lowerCaseDesc.includes("nublado")) {
    return <WiCloudy size={48} color="#616161" />;
  }
  return <WiThermometer size={48} color="#333" />;
};

function ClimaPage() {
  const [dadosClima, setDadosClima] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchClima = async () => {
      try {
        setLoading(true);
        // Chame a API real com o nome da cidade pré-definido
        const response = await ClimaService.obterPrevisao("Nova Europa");
        setDadosClima(response.data);
      } catch (e) {
        console.error('Erro ao buscar dados do clima:', e);
        setError('Não foi possível carregar os dados do clima.');
      } finally {
        setLoading(false);
      }
    };

    fetchClima();
  }, []);

  if (loading) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '80vh' }}>
        <CircularProgress />
      </Box>
    );
  }

  if (error) {
    return (
      <Box sx={{ p: 3, textAlign: 'center' }}>
        <Typography color="error">{error}</Typography>
      </Box>
    );
  }
  
  if (!dadosClima) {
      return (
          <Box sx={{ p: 3, textAlign: 'center' }}>
              <Typography>Não foi possível carregar os dados de clima.</Typography>
          </Box>
      );
  }

  return (
    <Box sx={{ p: 3, width: '100%', height: '100%' }}>
      <Paper elevation={3} sx={{ p: 3, borderRadius: 2 }}>
        <Typography variant="h4" component="h1" gutterBottom sx={{ textAlign: 'center' }}>
          Previsão para {dadosClima.cidade}, {dadosClima.pais}
        </Typography>

        <Box display="flex" flexDirection="column" alignItems="center" my={3}>
            {dadosClima.descricao && getIconFromDescription(dadosClima.descricao)}
            <Typography variant="h2" component="div" sx={{ mt: 1 }}>
                {dadosClima.temperatura}°C
            </Typography>
            <Typography variant="h6" color="text.secondary">
                {dadosClima.descricao}
            </Typography>
        </Box>

        <Grid container spacing={2} sx={{ mb: 3 }}>
          <Grid item xs={12} sm={6} md={3}>
            <StyledCard>
              <WiThermometerExterior size={32} color="#f44336" />
              <Typography variant="body1">Sensação</Typography>
              <Typography variant="h6" component="div">{dadosClima.sensacaoTermica}°C</Typography>
            </StyledCard>
          </Grid>
          <Grid item xs={12} sm={6} md={3}>
            <StyledCard>
              <WiThermometerExterior size={32} color="#4caf50" />
              <Typography variant="body1">Mínima/Máxima</Typography>
              <Typography variant="h6" component="div">{dadosClima.tempMinima}°C / {dadosClima.tempMaxima}°C</Typography>
            </StyledCard>
          </Grid>
          <Grid item xs={12} sm={6} md={3}>
            <StyledCard>
              <WiHumidity size={32} color="#2196f3" />
              <Typography variant="body1">Umidade</Typography>
              <Typography variant="h6" component="div">{dadosClima.humidade}%</Typography>
            </StyledCard>
          </Grid>
          <Grid item xs={12} sm={6} md={3}>
            <StyledCard>
              <WiStrongWind size={32} color="#607d8b" />
              <Typography variant="body1">Vento</Typography>
              <Typography variant="h6" component="div">{dadosClima.velocidadeVento} km/h</Typography>
            </StyledCard>
          </Grid>
        </Grid>

        <Divider sx={{ my: 4 }} />

        <Typography variant="h5" component="h2" sx={{ mb: 2, textAlign: 'center' }}>
          Previsão para as Próximas Horas
        </Typography>
        <Grid container spacing={2}>
          {dadosClima.previsoesChuva && dadosClima.previsoesChuva.map((previsao, index) => (
            <Grid item key={index} xs={6} sm={4} md={2}>
              <StyledCard>
                <Typography variant="subtitle1" sx={{ fontWeight: 'bold' }}>
                  {previsao.dataHora.split(" ")[1]}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  {previsao.dataHora.split(" ")[0]}
                </Typography>
                <Box sx={{ mt: 1 }}>
                    {previsao.descricao && getIconFromDescription(previsao.descricao)}
                </Box>
                <Typography variant="body2" sx={{ mt: 1 }}>
                  {previsao.precitacao}
                </Typography>
                <Typography variant="caption" color="text.secondary">
                  {previsao.descricao}
                </Typography>
              </StyledCard>
            </Grid>
          ))}
        </Grid> 
      </Paper>
    </Box>
  );
}

export default ClimaPage;