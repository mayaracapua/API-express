import express from 'express';

const app = express()
const PORT = 3000
const usuarios= [
    {id:1, nome: "Mayara"},
    {id:2, nome: "Priscila"},
    {id:3, nome: "João Lucas"}
]

app.get('/',(req, res)=> {
    res.send('bem vindo ao express');
});

app.get('/usuarios', (req, res)=> {
    res.json (usuarios);  
});

app.post('/usuarios', (req,res)=> {
    const novoUsuario= {

    id: usuarios.length + 1,
    nome: 'Miguel'
    }
    usuarios.push(novoUsuario);
    res.status(201).json(novoUsuario);
});

app.get('/usuario/:id', (req,res) => {
    const id = req.params.id;
    const usuario = usuarios.find(
        u => u.id === parseInt(id)
    );
    if(!usuario){
        return res.status(400).json({error: ' Usuário não encontrado!!'});
    }
    res.status(200).json(usuario);
});

app.listen(PORT, () => {
    console.log(
  `Servidor rodando em http://localhost:${PORT}`    
);
});