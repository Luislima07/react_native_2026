const express = require("express");
const cors = require("cors")
const mysql = require("mysql2");
const app = express();

// habilita JSON
app.use(express.json());
app.use(cors())

const conexao = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "",
    database: "etec_api"
});

// conecta banco
conexao.connect((error) => {

    if (error) {
        console.log('Erro ao conectar');
        return;
    }

    console.log('MySQL conectado')

})


// Cria rota GET - Principal
app.get('/', (req, res) => {
    //retorna JSON
    res.json({
        mensagem: 'API funcionando',
        curso: 'ETEC DS'
    });
});

// rota usuarios
app.get('/usuarios', (req, res) => {
    const sql = 'SELECT * FROM usuarios';

    conexao.query(sql, (erro, resultado) => {
        if (erro) {
            console.log(erro)
            return;
        }

        res.json(resultado);
    })
});

app.post('/usuarios', (req, res) => {
    const nome = req.body.nome;
    const idade = req.body.idade;
    const email = req.body.email;
    const cidade = req.body.cidade;

    const sql = `
        INSERT INTO usuarios (nome, idade, email, cidade)
        VALUES (?, ?, ?, ?)
    `;

    conexao.query(
        sql,
        [nome, idade, email, cidade],

        (erro, resultado) => {
            if (erro) {
                console.log(erro)
                return;
            }
            res.json(resultado);
        }
    )
})

// Inicia servidor
app.listen(3000, () => {
    console.log('Servidor rodando');
    console.log('Links:');
    console.log('Principal: http://localhost:3000/');
    console.log('Usuarios: http://localhost:3000/usuarios');
});