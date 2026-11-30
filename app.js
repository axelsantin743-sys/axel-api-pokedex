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

app.get('/', (req, res) => {
    // le corps de la fonction
    res.send('Hello, express!')
})

//renvoi de la liste des pokemons en format JSON
app.get('/api/pokemons', (req, res) => {
    res.json(pokemons)
})

app.get('/api/pokemons/:id', (req, res) => {
    const id = Number(req.params.id)
    const pokemon = pokemons.find(p => p.id === id)
    res.json(pokemon)
})

// le serveur écoute les requêtes sur le port 3000
app.listen(port, () => {
    console.log(`Server is running on http://localhost:${port}`)
})