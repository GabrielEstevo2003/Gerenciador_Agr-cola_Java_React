import React from 'react';
import { Link, Outlet, useNavigate } from 'react-router-dom';
import styled from 'styled-components';
import { AppBar, Toolbar, Typography, Drawer, List, ListItem, ListItemText, Button, Box, CssBaseline } from '@mui/material';

const drawerWidth = 230;

const Root = styled.div`
  display: flex;
  min-height: 100vh; /* Garante que o layout ocupe a altura total da tela */
`;

const StyledAppBar = styled(AppBar)`
  z-index: 1301;
  background-color: #1976d2;
`;

const StyledDrawer = styled(Drawer)`
  width: ${drawerWidth}px;
  flex-shrink: 0;

  & .MuiDrawer-paper {
    width: ${drawerWidth}px;
    background-color: #f4f6f8;
    margin-top: 64px;
    height: calc(100% - 64px);
    box-sizing: border-box; 
  }
`;

const Content = styled.main`
  flex-grow: 1; 
  
  padding: 0; 
  margin: 0; 
  width: 100%;
  box-sizing: border-box;
  overflow: auto; 
`;

const ToolbarSpacer = styled.div`
  min-height: 64px;
`;

const StyledLink = styled(Link)`
  text-decoration: none;
  color: #333;

  &:hover {
    color: #1976d2;
  }
`;

const LogoutButton = styled(Button)`
  margin-top: 32px;
  width: 80%;
  margin-left: 16px;
  color: #fafafeff;

  &:hover {
    background-color: #b71c1c;
  }
`;

export default function DashboardLayout() {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem('token');
    navigate('/login');
  };

  return (
    <Root>
      <CssBaseline /> 
      <StyledAppBar position="fixed">
        <Toolbar>
          <Typography variant="h6" noWrap>
            Painel Agrícola
          </Typography>
        </Toolbar>
      </StyledAppBar>

      <StyledDrawer variant="permanent">
        <ToolbarSpacer />
        <List>
          <ListItem button component={StyledLink} to="/menu">
            <ListItemText primary="Página Inicial" />
          </ListItem>
          <ListItem button component={StyledLink} to="/menu/mapas">
            <ListItemText primary="Mapas" />
          </ListItem>
          <ListItem button component={StyledLink} to="/menu/secoes">
            <ListItemText primary="Seções" />
          </ListItem>
          <ListItem button component={StyledLink} to="/menu/historico-atividades">
            <ListItemText primary="Histórico de Atividades" />
          </ListItem>
          <ListItem button component={StyledLink} to="/menu/insumos">
            <ListItemText primary="Insumos" />
          </ListItem>
          <ListItem button component={StyledLink} to="/menu/atividades-agricolas">
            <ListItemText primary="Atividades" />
          </ListItem>
          <ListItem button component={StyledLink} to="/menu/veiculos">
            <ListItemText primary="Veículos" />
          </ListItem>
          <ListItem button component={StyledLink} to="/menu/clima">
            <ListItemText primary="Clima" />
          </ListItem>
          <ListItem button component={StyledLink} to="/menu/logs">
            <ListItemText primary="Logs" />
          </ListItem>
        </List>
        <Box textAlign="center">
          <LogoutButton variant="contained" onClick={handleLogout}>
            Sair
          </LogoutButton>
        </Box>
      </StyledDrawer>

      <Content>
        <ToolbarSpacer />
        <Outlet />
      </Content>
    </Root>
  );
}