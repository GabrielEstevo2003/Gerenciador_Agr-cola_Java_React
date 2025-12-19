import React from 'react';
import {
  Modal,
  Typography,
  TextField,
  Button,
  Fade,
  Box,
  IconButton,
  OutlinedInput ,
  Select,
  MenuItem,
  InputLabel,
  FormControl
} from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';

export default function FormModal({
  open,
  handleClose,
  title,
  fields = [],
  data = {},
  handleChange,
  handleSubmit,
  customContent,
  handleFileChange
}) {
  return (
    <Modal open={open} onClose={handleClose} closeAfterTransition hideBackdrop>
      <Fade in={open}>
        <Box
          sx={{
            position: 'absolute',
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
            width: '95%',
            maxWidth: 500, // Reduzindo a largura para parecer mais com o de login
            bgcolor: 'background.paper',
            boxShadow: 24,
            p: 4,
            borderRadius: 2,
            maxHeight: '90vh',
            display: 'flex',
            flexDirection: 'column',
          }}
        >
          {/* Header */}
          <Box
            sx={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              mb: 3,
              pb: 2,
              borderBottom: 1,
              borderColor: 'divider',
            }}
          >
            <Typography variant="h5" component="h2" fontWeight="bold">
              {title}
            </Typography>
            <IconButton onClick={handleClose} size="small">
              <CloseIcon />
            </IconButton>
          </Box>

          {/* Conteúdo do Formulário */}
          <Box sx={{ flex: 1, overflowY: 'auto', pr: 1, display: 'flex', flexDirection: 'column', gap: 3 }}>
            {fields.map((field) => (
              <FormControl fullWidth key={field.name} variant="outlined">
                <InputLabel
                  shrink
                  htmlFor={field.name}
                  sx={{ position: 'relative', transform: 'none', mb: 1 }}
                >
                  {field.label}
                </InputLabel>

                {/* NOVO: Verifique se o tipo do campo é 'select' OU 'file' */}
                {field.type === 'select' ? (
                  <Select
                    id={field.name}
                    value={data[field.name] || ''}
                    onChange={handleChange(field.name)}
                  >
                    <MenuItem value="">
                      <em>Selecione</em>
                    </MenuItem>
                    {field.options?.map((option) => (
                      <MenuItem key={option.value} value={option.value}>
                        {option.label}
                      </MenuItem>
                    ))}
                  </Select>
                ) : field.type === 'file' ? ( // NOVO: Adicionei esta condição
                  <OutlinedInput
                    id={field.name}
                    type="file"
                    onChange={handleFileChange}
                    label={field.label}
                    required={field.required}
                  />
                ) : ( // Se não for 'select' nem 'file', renderiza como um TextField
                  <TextField
                    id={field.name}
                    value={data[field.name] || ''}
                    onChange={handleChange(field.name)}
                    type={field.type || 'text'}
                    fullWidth
                    variant="outlined"
                    multiline={field.multiline || false}
                    rows={field.rows || 1}
                  />
                )}
              </FormControl>
            ))}

            {customContent && (
              <Box>
                {customContent}
              </Box>
            )}
          </Box>

          {/* Footer */}
          <Box
            sx={{
              mt: 4,
              pt: 2,
              borderTop: 1,
              borderColor: 'divider',
              display: 'flex',
              justifyContent: 'flex-end',
              gap: 2,
            }}
          >
            <Button variant="outlined" color="secondary" onClick={handleClose}>
              Cancelar
            </Button>
            <Button variant="contained" color="primary" onClick={handleSubmit}>
              Salvar
            </Button>
          </Box>
        </Box>
      </Fade>
    </Modal>
  );
}