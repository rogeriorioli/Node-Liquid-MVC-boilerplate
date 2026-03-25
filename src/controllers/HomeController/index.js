class HomeController  {
    index (req, res)  {
        const data = {
            title: 'Welcome to Liquid Node MVC',
            message: 'Porting an app to Liquid and Tailwind!',
            features: ['MVC Pattern', 'Liquid Template Engine', 'Tailwind CSS'],
            author: {
                name: 'Carlos Orioli', 
                url: 'https://rogerioli.vercel.app',
                github: 'https://github.com/rogeriorioli'
            }
        };
        res.render('index', data);
    }
};

module.exports = HomeController;
