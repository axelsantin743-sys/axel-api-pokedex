const verifierID = (req, res, next) => {
    const id = Number(req.params.id)

    if (Number.isNaN(id)) {
        return res.status(400).json({ message: 'ID invalide' })
    }
    req.id = id
    next()
}

module.exports = verifierID