require('dotenv').config()
const express = require('express')
const app = express()
const path = require('path')


app.use(express.json())
app.use(express.urlencoded({extended: true}))
app.use(express.static(path.join(__dirname, 'public')))
 //maine exprees ko bola static file yaha dhoonde//iss jagah poora path aa jata hai
app.set('view engine', 'ejs')

app.get("/", function(req, res){
    res.render("index")
})

app.get("/public/:username/:age", (req, res) => {//dynamic route
    res.send(`Welcome, ${req.params.username},Your age is ${req.params.age}`)
})

app.listen(process.env.PORT, ()=> {
    console.log(`it's running on port ${process.env.PORT}.`)
})