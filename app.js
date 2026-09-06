import express from 'express';

const app = express()
const PORT = 3000

const usuarios = [
    { id: 1, nome: "Mayara" },
    { id: 2, nome: "Priscila" },
    { id: 3, nome: "João Lucas" }
]

const produtos = [
    { id: 1, nome: "Tablet", categoria: "informática" },
    { id: 2, nome: "Mouse", categoria: "informática" },
    { id: 3, nome: "Teclado", categoria: "informática" }
]

app.get('/', (req, res) => {
    res.send('Bem-vindo ao express!!');
});

app.get('/usuarios', (req, res) => {
    res.json(usuarios);
});

app.post('/usuarios', (req, res) => {
    const novoUsuario = {
        id: usuarios.length + 1,
        nome: 'Miguel'
    }

    usuarios.push(novoUsuario);
    res.status(201).json(novoUsuario);
});

app.get('/usuario/:id', (req, res) => {
    const id = req.params.id;

    const usuario = usuarios.find(
        u => u.id === parseInt(id)
    );

    if (!usuario) {
        return res.status(400).json({ error: 'Usuário não encontrado!!' });
    }

    res.status(200).json(usuario);
});

// Nova rota
app.get('/produtos/:id', (req, res) => {
    const id = req.params.id;

    const produto = produtos.find(
        p => p.id === parseInt(id)
    );

    if (!produto) {
        return res.status(404).json({ error: 'Produto não encontrado!!' });
    }

    res.status(200).json(produto);
});

// Nova rota- Query String categoria
app.get('/produtos', (req, res) => {
    const categoria = req.query.categoria;

    const produtosFiltrados = produtos.filter(
        p => p.categoria === categoria
    );

    res.status(200).json(produtosFiltrados);
});

app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`);
});