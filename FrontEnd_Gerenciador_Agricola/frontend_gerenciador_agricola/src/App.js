import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { GeminiCacheProvider } from './context/GeminiCacheContext';
import LoginPage from './pages/LoginPage';
import CadastroPage from './pages/CadastroPage';
import DashboardLayout from './pages/DashboardLayout';
import MapasPage from './pages/MapasPage';
import InsumosPage from './pages/InsumosPage';
import ClimaPage from './pages/ClimaPage';
import SecoesPage from './pages/SecoesPage';
import PrivateRoute from './components/PrivateRoute';
import AtividadesAgricolasPage from './pages/AtividadesAgricolasPage';
import LogsPage from './pages/LogsPage';
import HistoricoAtividadesPage from './pages/HistoricoAtividades';
import VeiculosPage from './pages/VeiculosPage';
import HomePage from './pages/HomePage';

function App() {
  return (
    <GeminiCacheProvider>
      <Router>
        <Routes>
          <Route path="/login" element={<LoginPage />} />
          <Route path="/cadastro" element={<CadastroPage />} />
          <Route path="/" element={<Navigate to="/login" replace />} />

          <Route path="/menu" element={
            <PrivateRoute>
              <DashboardLayout />
            </PrivateRoute>
          }
          >
            <Route index element={<HomePage />} />
            <Route path="mapas" element={<MapasPage />} />
            <Route path="insumos" element={<InsumosPage />} />
            <Route path="secoes" element={<SecoesPage />} />
            <Route path="clima" element={<ClimaPage />} />
            <Route path="logs" element={<LogsPage />} />
            <Route path="atividades-agricolas" element={<AtividadesAgricolasPage />} />
            <Route path="veiculos" element={<VeiculosPage />} />
            <Route path="historico-atividades" element={<HistoricoAtividadesPage />} />

          </Route>
        </Routes>
      </Router>
    </GeminiCacheProvider>
  );
}

export default App;
