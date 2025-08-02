const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
const bodyParser = require('body-parser');
global.Vocab = require('./api/models/vocabModel'); 
const routes = require('./api/routes/vocabRoutes');
const userRoutes = require('./api/routes/userRoutes');

mongoose.Promise = global.Promise;
mongoose.connect('mongodb+srv://dungdang1210:dung1210@fgwwweb2.drxxklv.mongodb.net/?retryWrites=true&w=majority&appName=FGWWweb2', 
    { useNewUrlParser: true }
);
const port = process.env.PORT || 3000;
const app = express();
app.use(cors());
app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());

userRoutes(app);
routes(app);
app.listen(port);
app.get('/', (req, res) => {
    res.status(404).send({ url: `${req.originalUrl} not found` });
});
require('./api/routes/userRoutes')(app); 
require('./api/routes/vocabRoutes')(app); 
console.log(`Server started on port ${port}`);