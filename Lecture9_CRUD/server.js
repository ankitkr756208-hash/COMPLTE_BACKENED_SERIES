import express, { response } from 'express';

const app=express();

//C=Create => POST (method to create data)
//R=Read => GET (method to read data)
//U=Update => PUT (method to update data)
//D=Delete => DELETE (method to delete data)
app.get('/ankit',(req,res)=>{
    res.send("This is response")
})


app.post('/users', (req, res) => {
  users.push(req.body);
  res.send('User Created');
});

app.put('/users/:id', (req, res) => {
  users[id] = req.body;
  res.send('User Updated');
});

app.delete('/users/:id', (req, res) => {
  users.splice(id, 1);
  res.send('User Deleted');
});


const port=1000;

app.listen(port,()=>console.log(`server is running on port ${port}`))