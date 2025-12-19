import React, { useState, useMemo } from 'react';
import {
  Box,
  Button,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TablePagination,
  Typography,
  IconButton,
  Tooltip,
  Chip,
  Paper,
  Toolbar,
  MenuItem,
  Select
} from '@mui/material';
import { styled } from '@mui/material/styles';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';

const Root = styled('div')({
  display: 'flex',
  flexDirection: 'column',
  flexGrow: 1,
});

const CustomPaper = styled(Paper)(({ theme }) => ({
  flexGrow: 1,
  display: 'flex',
  flexDirection: 'column',
  borderRadius: theme.spacing(2),
  overflow: 'hidden',
  boxShadow: theme.shadows[3],
}));

const StyledToolbar = styled(Toolbar)(({ theme }) => ({
  display: 'flex',
  justifyContent: 'space-between',
  padding: theme.spacing(2),
  borderBottom: `1px solid ${theme.palette.divider}`,
  backgroundColor: theme.palette.background.default,
}));

const StyledTableCell = styled(TableCell)(({ theme }) => ({
  fontWeight: 'bold',
  backgroundColor: theme.palette.action.hover,
}));

const ActionCell = styled(TableCell)({
  display: 'flex',
  justifyContent: 'flex-end',
  gap: '0.5rem',
});

export default function GenericTable({
  columns,
  rows,
  title,
  onEdit,
  onDelete,
  extraActions,
  showActions,
}) {
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [filters, setFilters] = useState({}); // 👈 filtros por coluna

  const handleChangePage = (_, newPage) => setPage(newPage);
  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(+event.target.value);
    setPage(0);
  };

  const handleClearFilters = () => {
    setFilters({});
    setPage(0);
  };

  const isAnyFilterActive = useMemo(() => {
    return Object.values(filters).some(value => value && value !== "all");
  }, [filters]);

  const filteredRows = useMemo(() => {
    return rows.filter((row) =>
      columns.every((col) => {
        const filterValue = filters[col.field];
        if (!filterValue || filterValue === "all") return true;
        return String(row[col.field]) === filterValue;
      })
    );
  }, [rows, filters, columns]);
  const getFilterValues = (col) => {
    return [...new Set(rows.map((row) => row[col.field]))].filter(Boolean);
  };

  return (
    <Root>
      <CustomPaper>
        <StyledToolbar>
          <Typography variant="h6" component="div" sx={{ fontWeight: 'bold' }}>
            {title}
          </Typography>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
            {isAnyFilterActive && (
              <Button
                onClick={handleClearFilters}
                variant="outlined"
                color="secondary"
                size="small"
              >
                Limpar Filtros
              </Button>
            )}
            <Chip
              label={`Total: ${filteredRows.length}`}
              color="primary"
              size="small"
              sx={{ fontWeight: 'medium' }}
            />
          </Box>
        </StyledToolbar>
        <TableContainer sx={{ flex: 1, overflow: 'auto' }}>
          <Table stickyHeader>
            <TableHead>
              {/* Linha de títulos */}
              <TableRow>
                {columns.map((col) => (
                  <StyledTableCell key={col.field}>{col.headerName}</StyledTableCell>
                ))}
                {showActions && (
                  <StyledTableCell align="right">Ações</StyledTableCell>
                )}
              </TableRow>

              {/* Linha de filtros */}
              <TableRow>
                {columns.map((col) => {
                  const uniqueValues = getFilterValues(col);
                  return (
                    <TableCell key={col.field} sx={{ padding: '4px 8px' }}>
                      <Select
                        size="small"
                        value={filters[col.field] || "all"}
                        onChange={(e) =>
                          setFilters((prev) => ({ ...prev, [col.field]: e.target.value }))
                        }
                        fullWidth
                        sx={{ fontSize: '0.8rem', height: '32px' }}
                      >
                        <MenuItem value="all" sx={{ fontSize: '0.8rem' }}>Todos</MenuItem>
                        {uniqueValues.map((val) => (
                          <MenuItem key={val} value={val}>
                            {val}
                          </MenuItem>
                        ))}
                      </Select>
                    </TableCell>
                  );
                })}
                {showActions && <TableCell />}
              </TableRow>
            </TableHead>

            <TableBody>
              {filteredRows
                .slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
                .map((row, index) => (
                  <TableRow key={index} hover>
                    {columns.map((col) => (
                      <TableCell key={col.field}>{row[col.field]}</TableCell>
                    ))}
                    {showActions && (
                      <ActionCell>
                        <Tooltip title="Editar" arrow placement="top">
                          <IconButton onClick={() => onEdit(row)} color="primary" size="small">
                            <EditIcon fontSize="small" />
                          </IconButton>
                        </Tooltip>
                        <Tooltip title="Excluir" arrow placement="top">
                          <IconButton onClick={() => onDelete(row)} color="error" size="small">
                            <DeleteIcon fontSize="small" />
                          </IconButton>
                        </Tooltip>
                        {extraActions && extraActions(row)}
                      </ActionCell>
                    )}
                  </TableRow>
                ))}

              {filteredRows.length === 0 && (
                <TableRow>
                  <TableCell
                    colSpan={columns.length + (showActions ? 1 : 0)}
                    align="center"
                    sx={{ py: 5 }}
                  >
                    <Typography variant="subtitle1" color="text.secondary">
                      Nenhum dado encontrado
                    </Typography>
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </TableContainer>
        <Box sx={{ display: 'flex', justifyContent: 'flex-end' }}>
          <TablePagination
            rowsPerPageOptions={[5, 10, 25]}
            component="div"
            count={filteredRows.length}
            rowsPerPage={rowsPerPage}
            page={page}
            onPageChange={handleChangePage}
            onRowsPerPageChange={handleChangeRowsPerPage}
            labelRowsPerPage="Linhas por página:"
            labelDisplayedRows={({ from, to, count }) => `${from}-${to} de ${count}`}
          />
        </Box>
      </CustomPaper>
    </Root>
  );
}
