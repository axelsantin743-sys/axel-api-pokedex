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
    const [result] = await db.execute('INSERT INTO pokemons (nom, type) VALUES (?, ?)', [nom, type])
    const nouveauxPokemon = { id: result.insertId, nom: nom, type: type }
    pokemons.push(nouveauxPokemon)
    res.status(201).json(nouveauxPokemon)
})

router.get('/aleatoire', async (req, res) => {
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

router.put('/:id', verifierID, async (req, res) => {
   const nom = req.body.nom
   const type = req.body.type

   if (!nom || !type) {
       return res.status(400).json({ message: 'Le nom et le type sont requis' })
   }

   await db.execute('UPDATE pokemons SET nom = ?, type = ? WHERE id = ?', [nom, type, req.id])
   
   res.json({ id: req.id, nom: nom, type: type })
})

router.delete('/:id', verifierID, async (req, res) => {
    const [result] = await db.execute('DELETE FROM pokemons WHERE id = ?', [req.id])
    
    if (result.affectedRows === 0) {
        return res.status(404).json({ message: 'Pokemon non trouvé' })
    }
    
    
    res.status(204).send()
})


module.exports = router