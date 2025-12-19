import React, { useState } from 'react';
import Avatar from '@mui/material/Avatar';
import Button from '@mui/material/Button';
import CssBaseline from '@mui/material/CssBaseline';
import TextField from '@mui/material/TextField';
import Link from '@mui/material/Link';
import Grid from '@mui/material/Grid';
import Box from '@mui/material/Box';
import LockOutlinedIcon from '@mui/icons-material/LockOutlined';
import Typography from '@mui/material/Typography';
import Container from '@mui/material/Container';
import { styled } from '@mui/material/styles';
import { Checkbox, FormControlLabel } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import { AuthService } from '../services/api';

const Paper = styled('div')(({ theme }) => ({
  marginTop: theme.spacing(8),
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
}));

const StyledAvatar = styled(Avatar)(({ theme }) => ({
  margin: theme.spacing(1),
  backgroundColor: theme.palette.secondary.main,
}));

const StyledForm = styled('form')(({ theme }) => ({
  width: '100%',
  marginTop: theme.spacing(3),
}));

const StyledSubmitButton = styled(Button)(({ theme }) => ({
  margin: theme.spacing(3, 0, 2),
}));

export default function CadastroPage() {
  const navigate = useNavigate();

  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [confirmarSenha, setConfirmarSenha] = useState('');
  const [email, setEmail] = useState('');
  const [mensagem, setMensagem] = useState('');

  const handleCadastro = async (e) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    if (username.trim() !== '') {
    const usernameDisponivel = await verificarExistencia('username', username);
    if (!usernameDisponivel) {
      setMensagem('Nome de usuário já está em uso. Escolha outro.');
      return;
    }
  }

  if (email.trim() !== '') {
    const emailDisponivel = await verificarExistencia('email', email);
    if (!emailDisponivel) {
      setMensagem('E-mail já cadastrado. Tente outro.');
      return;
    }
  }

    try {
      const userData = {
        username,
        password,
        email,
      };

      const response = await AuthService.register(userData);

      setMensagem('Cadastro realizado com sucesso!');
      console.log('Cadastro realizado com sucesso!', response.data)
      setTimeout(() => navigate('/login'), 1000);
    } catch (error) {
      setMensagem('Erro ao cadastrar. Verifique os dados.');
      console.error('Erro ao cadastrar usuário:', error);

    }
  };

  // Dentro do componente CadastroPage, antes da função handleCadastro
  const validateForm = () => {
    // Limpar mensagens de erro anteriores
    setMensagem('');

    // Validação do nome de usuário
    if (username.trim() === '') {
      setMensagem('O nome de usuário não pode ser vazio.');
      return false;
    }

    // Validação do e-mail
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      setMensagem('Por favor, insira um e-mail válido.');
      return false;
    }

    // Validação do comprimento da senha
    if (password.length < 8 || password.trim() === '') {
      setMensagem('A senha não pode ter menos de 8 dígitos.');
      return false;
    }

    // Validação se as senhas coincidem
    if (password !== confirmarSenha) {
      setMensagem('As senhas não conferem!');
      return false;
    }

    return true;
  };

  const verificarExistencia = async (campo, valor) => {
  try {
   
    const response = await AuthService.verificarDisponibilidade({ [campo]: valor });
    return response.status === 200;
  } catch (error) {
    if (error.response && error.response.status === 409) {
      return false; 
    }
    console.error('Erro ao verificar disponibilidade:', error);
    return false;
  }
};

  return (
    <Container component="main" maxWidth="xs">
      <CssBaseline />
      <Paper>
        <StyledAvatar>
          <LockOutlinedIcon />
        </StyledAvatar>
        <Typography component="h1" variant="h5">
          Cadastro
        </Typography>
        {mensagem && <Typography color="error">{mensagem}</Typography>}
        <StyledForm onSubmit={handleCadastro}>

          <TextField
            variant="outlined"
            fullWidth
            margin="normal"
            id="username"
            label="Usuário"
            name="username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />

          <TextField
            variant="outlined"
            fullWidth
            margin="normal"
            type="email"
            id="email"
            label="E-mail para recuperação"
            name="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <TextField
            variant="outlined"
            fullWidth
            margin="normal"
            name="password"
            label="Senha"
            type="password"
            id="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <TextField
            variant="outlined"
            fullWidth
            margin="normal"
            name="confirmarSenha"
            label="Confirmar Senha"
            type="password"
            id="confirmarSenha"
            value={confirmarSenha}
            onChange={(e) => setConfirmarSenha(e.target.value)}
          />

          <StyledSubmitButton
            type="submit"
            fullWidth
            variant="contained"
            color="primary"
          >
            Cadastrar
          </StyledSubmitButton>

          <Grid container justifyContent="flex-end">
            <Grid item>
              <Link href="/" variant="body2">
                Já tem conta? Faça login
              </Link>
            </Grid>
          </Grid>
        </StyledForm>
      </Paper>
      <Box mt={5}>
      </Box>
    </Container>
  );
}