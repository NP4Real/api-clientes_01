// ============================================================
// routeProduto.js - CORRIGIDO
// ============================================================
const express = require('express');
const router = express.Router();
const ClienteController = require('../Controllers/clientesControllers');

// ============================================================
// ✅ ROTAS ESPECÍFICAS PRIMEIRO (MAIS IMPORTANTE!)
// ============================================================

// 1. PRIMEIRO: rotas com padrões específicos
router.get('/nome/:nome', ClienteController.buscarPorNome);

// 2. DEPOIS: rotas genéricas com parâmetros
router.get('/:id', ClienteController.buscarPorId);

// 3. Rota raiz (listar todos)
router.get('/', ClienteController.listarTodos);

// Rotas POST, PUT, DELETE (a ordem destas não é tão crítica)
router.post('/', ClienteController.criar);
router.put('/:id', ClienteController.atualizar);
router.delete('/:id', ClienteController.deletar);

module.exports = router;