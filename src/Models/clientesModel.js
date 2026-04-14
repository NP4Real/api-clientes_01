const db = require('../config/database');

// Listar todos os clientes
function listarTodos() {
  return new Promise((resolve, reject) => {
    const sql = 'SELECT * FROM Clientes';
    db.all(sql, [], (erro, linhas) => {
      if (erro) reject(erro);
      else resolve(linhas);
    });
  });
}

// Buscar um cliente pelo ID
function buscarPorId(id) {
  return new Promise((resolve, reject) => {
    const sql = 'SELECT * FROM Clientes WHERE id = ?';
    db.get(sql, [id], (erro, linha) => {
      if (erro) reject(erro);
      else resolve(linha);
    });
  });
}

// Criar um novo cliente
function criar(dados) {
  return new Promise((resolve, reject) => {
    const { nome, cpf, email, telefone, endereço } = dados;
    // 5 campos = 5 interrogações
    const sql = `INSERT INTO Clientes (nome, cpf, email, telefone, endereço) VALUES (?, ?, ?, ?, ?)`;

    db.run(sql, [nome, cpf, email, telefone, endereço], function(erro) {
      if (erro) {
        reject(erro);
      } else {
        resolve({ id: this.lastID, nome, cpf, email, telefone, endereço });
      }
    });
  });
}

// Atualizar um cliente existente
function atualizar(id, dados) {
  return new Promise((resolve, reject) => {
    const { nome, cpf, email, telefone, endereço } = dados;
    const sql = `
      UPDATE Clientes 
      SET nome = ?, cpf = ?, email = ?, telefone = ?, endereço = ? 
      WHERE id = ?
    `;

    db.run(sql, [nome, cpf, email, telefone, endereço, id], function(erro) {
      if (erro) {
        reject(erro);
      } else if (this.changes === 0) {
        resolve(null);
      } else {
        resolve({ id, nome, cpf, email, telefone, endereço });
      }
    });
  });
}

// Deletar um cliente
function deletar(id) {
  return new Promise((resolve, reject) => {
    const sql = 'DELETE FROM Clientes WHERE id = ?';
    db.run(sql, [id], function(erro) {
      if (erro) reject(erro);
      else resolve(this.changes > 0);
    });
  });
}

// Buscar por nome (Filtro)
function buscarPorNome(nome) {
  return new Promise((resolve, reject) => {
    const sql = 'SELECT * FROM Clientes WHERE nome LIKE ?';
    db.all(sql, [`%${nome}%`], (erro, linhas) => {
      if (erro) reject(erro);
      else resolve(linhas);
    });
  });
}

module.exports = {
  listarTodos,
  buscarPorId,
  criar,
  atualizar,
  deletar,
  buscarPorNome
};