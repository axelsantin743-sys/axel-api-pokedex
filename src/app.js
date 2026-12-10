const express = require('express')
const { randomInt } = require('crypto')
const morgan = require('morgan')
const { cpSync } = require('fs')
const pokemons = require('./DATA/pokemons')
const dresseurs = require('./DATA/dresseurs')
const verifierID = require('./middlewares/verifierID')
const routerPokemons = require('./route/pokemons')
const sequelize = require('./config/sequelize')
//appel de la fonction express pour créer une application express
// la variable app represente notre serveur web
const app = express();
//sur qu'elle port le serveur va écouter les requêtes client
const port = 3000


app.use(morgan('dev'))
app.use(express.json())
app.use("/api/pokemons", routerPokemons)


app.get('/', (req, res) => {
    // le corps de la fonction
    res.send('Hello, express!')
})

//renvoi de la liste des pokemons en format JSON


app.get('/api/dresseurs', (req, res) => {
    res.json(dresseurs)
})

app.get('/api/dresseurs/:id', (req, res) => {
    const id = Number(req.params.id)
    const dresseur = dresseurs.find(d => d.id === id)
    res.json(dresseur)

    if (!dresseur) {
        res.status(404).json({ message: 'Dresseur non trouvé' })
    }
})

app.get('/api/dresseurs', (req, res) => {
    const nom = req.body.nom
    const ville = req.body.ville
    
    if (!nom || !ville) {
        return res.status(400).json({ message: 'Le nom et la ville sont requis' })
    }
    let idmax = 0
    for (const dresseur of dresseurs) {
        if (dresseur.id > idmax) {
            idmax = dresseur.id
        }
    }
    const nouveauDresseur = { id: idmax + 1, nom: nom, ville: ville }
    dresseurs.push(nouveauDresseur)
    res.status(201).json(nouveauDresseur)
})

// route test provoque une erreur
app.get('/api/test-erreur', (req, res) => {
    throw new Error('Erreur de test')
})

app.use((req, res, next) => {
    res.status(404).json({ message: 'Ressource non trouvée' })
})

app.use((err, req, res, next) => {
    console.error(err.stack)
    res.status(500).json({ message: 'Erreur serveur' })
})

sequelize.authenticate()
    .then(() => {
        console.log('Connexion à la base de données réussie.')
    })
    .catch((error) => {
        console.error('Impossible de se connecter à la base de données :', error)
    })
    
// le serveur écoute les requêtes sur le port 3000
app.listen(port, (error) => {
    if (error) {
        console.error(`Impossible de démarrer le serveur : ${error.message}`)
        process.exit(1)
    }
    console.log(`Server is running on http://localhost:${port}`)
})