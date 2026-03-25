const HomeModel = require('../../models/HomeModel');

class HomeController {
    constructor() {
        this.homeModel = new HomeModel();
        this.index = this.index.bind(this);
    }

    index(req, res) {
        const data = this.homeModel.getHomeData();
        res.render('index', data);
    }
};

module.exports = HomeController;
