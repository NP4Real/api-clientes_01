const express = require('express');
const app = express();
const PORT = 3000;
const clienteRoutes = require('./src/Routes/clientes');

app.use(express.json());
app.use('/clientes', clienteRoutes);

app.get('/', (req, res) => {
  res.json({ mensagem: 'API de Clientes - Rodando!' });
});

app.listen(PORT, () => {
  console.log(`🚀 Servidor rodando em http://localhost:${PORT}/clientes`);
});