const ExemploModel = require('../../models/ExemploModel');

class ExemploController {
    constructor() {
        this.exemploModel = new ExemploModel();
        this.index = this.index.bind(this);
    }

    index(req, res) {
        const data = this.exemploModel.getExemploData();
        res.render('exemplo', data);
    }
}

module.exports = ExemploController;