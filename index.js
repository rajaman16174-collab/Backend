require('dotenv').config()
console.log("aman");
const express = require('express')
const app = express()
const port = 3000
const githubData = {
  "message": "Not Found",
  "documentation_url": "https://docs.github.com/rest",
  "status": "404"
}

app.get('/', (req, res) => {
  res.send('Hello Aman!')
})
app.get('/instagram',(req,res)=>{
    res.send('raj_aman.7');

})
app.get('/login',(req,res) =>{
    res.send('<h1>my login page of school management system</h1>')
})
app.get('/youtube',(req,res)=>{
    res.send('<h2>365 days of Aman</h2>')

})
app.get('/github',(req,res) =>{
    res.json(githubData)
})

app.listen(process.env.port, () => {
  console.log(`Example app listening on port ${port}`)
})
app.listen(process.env,()=>{
    console.log(`my app is listening at port ${port}`);
    
})
