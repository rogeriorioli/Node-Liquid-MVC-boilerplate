class ExemploController {
    index(req, res) {
        res.render('exemplo', {
            title: 'Exemplo Controller',
            message: 'Create your own Controller'
        });
    }
}

module.exports = ExemploController;