const express = require('express')
const { randomInt } = require('crypto')
const morgan = require('morgan')
//appel de la fonction express pour créer une application express
// la variable app represente notre serveur web
const app = express();
//sur qu'elle port le serveur va écouter les requêtes client
const port = 3000

const pokemons = [
    { id: 1, nom: 'Bulbizarre', type: 'plante' },
    { id: 4, nom: 'Salamèche', type: 'Feu' },
    { id: 7, nom: 'Carapuce', type: 'Eau' },
    { id: 25, nom: 'Pikachu', type: 'Électrique' },
    { id: 39, nom: 'Goupix', type: 'feu' }
]

const dresseurs = [
    { id: 1, nom: 'Sacha', ville: 'bourg-palette' },
    { id: 2, nom: 'Ondine', ville: 'azuria' },
    { id: 3, nom: 'Pierre', ville: 'argenta' },
    { id: 4, nom: 'Régis', ville: 'bourg-palette' }
]

app.use(morgan('dev'))
app.use(express.json())

const verifierID = (req, res, next) => {
    const id = Number(req.params.id)

    if (Number.isNaN(id)) {
        return res.status(400).json({ message: 'ID invalide' })
    }
    req.id = id
    next()
}

app.get('/', (req, res) => {
    // le corps de la fonction
    res.send('Hello, express!')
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

app.post('/api/pokemons', (req, res) => {
    const nom = req.body.nom
    const type = req.body.type
     if (!nom  || !type) {
        return res.status(400).json({ message: 'Le nom et le type sont requis' })
    }
    let idmax = 0
    for (const pokemon of pokemons) {
         if (pokemon.id > idmax) {
             idmax = pokemon.id
         }
    }
     const nouveauPokemon = { id: idmax + 1, nom: nom, type: type }
     pokemons.push(nouveauPokemon)
     res.status(201).json(nouveauPokemon)
})

app.get('/api/pokemons/aleatoire', (req, res) => {
    const index = randomInt(0, pokemons.length)
    const pokemon = pokemons[index]
    res.json(pokemon)
})

app.get('/api/pokemons/:id', verifierID, (req, res) => {
    const id = Number(req.params.id)

    const pokemon = pokemons.find(p => p.id === id)
    res.json(pokemon)

    if (!pokemon) {
        res.status(404).json({ message: 'Pokemon non trouvé' })
    }
    res.json(pokemon)
})

app.put('/api/pokemons/:id', verifierID, (req, res) => {
    const pokemon = pokemons.find(p => p.id === req.id)

   if (!pokemon) {
       return res.status(404).json({ message: 'Pokemon non trouvé' })
   }
   const nom = req.body.nom
   const type = req.body.type

   if (!nom || !type) {
       return res.status(400).json({ message: 'Le nom et le type sont requis' })
   }

   pokemon.nom = nom
   pokemon.type = type
   
   res.json(pokemon)
})

app.delete('/api/pokemons/:id', verifierID, (req, res) => {
    const index = pokemons.findIndex(p => p.id === req.id)
    
    if (index === -1) {
        return res.status(404).json({ message: 'Pokemon non trouvé' })
    }
    pokemons.splice(index, 1)
    res.status(204).send()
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

app.put('/api/dresseurs/:id', verifierId, chargerDresseur, (req, res) => {
    // 🎙️ Dresseur préparé par chargerDresseur
    const dresseur = req.dresseur

    const nom = req.body.nom
    const ville = req.body.ville

    if (!nom || !ville) {
        return res.status(400).json({ message: 'Les champs nom et ville sont obligatoires' })
    }

    // 🎙️ Objet du tableau → le tableau est modifié
    dresseur.nom = nom
    dresseur.ville = ville

    res.json(dresseur)
})

// Supprime un dresseur
app.delete('/api/dresseurs/:id', verifierId, (req, res) => {
    // 🎙️ Position du dresseur, ou -1
    const index = dresseurs.findIndex(d => d.id === req.id)

    if (index === -1) {
        return res.status(404).json({ message: 'Dresseur introuvable' })
    }

    dresseurs.splice(index, 1)

    // 🎙️ 204, sans corps
    res.status(204).send()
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


// le serveur écoute les requêtes sur le port 3000
app.listen(port, (error) => {
    if (error) {
        console.error(`Impossible de démarrer le serveur : ${error.message}`)
        process.exit(1)
    }
    console.log(`Server is running on http://localhost:${port}`)
})