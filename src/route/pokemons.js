require('dotenv').config()
const express = require('express')
const { randomInt } = require('crypto')

const router = express.Router()

const pokemons = require('../DATA/pokemons')

const verifierID = require('../middlewares/verifierID')
const db = require('../config/database')


router.get('/', async (req, res) => {
    const type = req.query.type

    if (type) {
        const [result] = await db.execute('SELECT * FROM pokemons WHERE type = ?', [type])
        return res.json(result)
    }
    // pokemons = [lignes][collonnes]

    /*
    const tableau = [a,b,c]
    const [x] = tableau x= a
    const [x,y] = tableau x= a y= b
    const [,y] = tableau  y= b 
    */

    const [rows] = await db.execute('SELECT * FROM pokemons')
    res.json(rows)
})

router.post('/', async (req, res) => {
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

router.get('/aleatoire', (req, res) => {
    const index = randomInt(0, pokemons.length)
    const pokemon = pokemons[index]
    res.json(pokemon)
})

router.get('/:id', verifierID, (req, res) => {
    const id = Number(req.params.id)

    const pokemon = pokemons.find(p => p.id === id)

    if (!pokemon) {
        return res.status(404).json({ message: 'Pokemon non trouvé' })
    }
    res.json(pokemon)
})

router.put('/:id', verifierID, (req, res) => {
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

router.delete('/:id', verifierID, (req, res) => {
    const index = pokemons.findIndex(p => p.id === req.id)
    
    if (index === -1) {
        return res.status(404).json({ message: 'Pokemon non trouvé' })
    }
    pokemons.splice(index, 1)
    res.status(204).send()
})


module.exports = router