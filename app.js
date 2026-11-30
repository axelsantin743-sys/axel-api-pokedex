const express = require('express')

//appel de la fonction express pour créer une application express
// la variable app represente notre serveur web
const app = express();
//sur qu'elle port le serveur va écouter les requêtes client
const port = 3000

const pokemons = [
    { id: 1, name: 'Bulbizarre', type: 'plante' },
    { id: 4, name: 'Salamèche', type: 'Feu' },
    { id: 7, name: 'Carapuce', type: 'Eau' },
    { id: 25, name: 'Pikachu', type: 'Électrique' },
    { id: 39, name: 'Goupix', type: 'feu' }
]

const dresseurs = [
    { id: 1, nom: 'Sacha', ville: 'bourg-palette' },
    { id: 2, nom: 'Ondine', ville: 'azuria' },
    { id: 3, nom: 'Pierre', ville: 'argenta' },
    { id: 4, nom: 'Régis', ville: 'bourg-palette' }
]

app.get('/', (req, res) => {
    // le corps de la fonction
    res.send('Hello, express!')
})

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


//renvoi de la liste des pokemons en format JSON
app.get('/api/pokemons', (req, res) => {
    const type = req.query.type

    if (type) {
        const result = pokemons.filter(p => p.type === type)
        res.json(result)
    }

    res.json(pokemons)
})

app.get('/api/pokemons/:id', (req, res) => {
    const id = Number(req.params.id)

    if (Number.isNaN(id)) {
        return res.status(400).json({ message: 'ID invalide' })
    }

    const pokemon = pokemons.find(p => p.id === id)
    res.json(pokemon)

    if (!pokemon) {
        res.status(404).json({ message: 'Pokemon non trouvé' })
    }
})

// le serveur écoute les requêtes sur le port 3000
app.listen(port, () => {
    console.log(`Server is running on http://localhost:${port}`)
})