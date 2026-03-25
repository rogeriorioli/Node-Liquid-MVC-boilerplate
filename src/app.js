const express = require('express');
const routes = require('./routes');
const { Liquid } = require('liquidjs');
const path = require('path');

const app = express();
const engine = new Liquid({
    root: path.resolve(__dirname, 'views'),
    extname: '.liquid'
});

app.engine('liquid', engine.express());
app.set('views', path.resolve(__dirname, 'views'));
app.set('view engine', 'liquid');

app.use(express.static(path.join(__dirname, 'public')));
app.use(routes);


const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});
