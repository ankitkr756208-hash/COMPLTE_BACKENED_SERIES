import express from 'express';
import path from 'path';

const app = express();
//
app.use(express.static(path.join(path.resolve(), 'public'))); // ye hota hai jo css js image public me dhundhta hai // model me databases

app.set('view engine', 'ejs'); // ye hota hai ki express direct views me hi ejs file ko dhundhega
app.set('views', './views');

app.get('/', (req, res) => {
  res.render('index');   // no .ejs needed
});



const port = 4000;

app.listen(port, () => 
  console.log(`server is running on port ${port}`)
);
