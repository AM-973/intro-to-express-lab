const express = require('express')
const morgan = require('morgan')

const app = express()
const PORT = 3000

const collectibles = [
  { name: 'shiny ball', price: 5.95 },
  { name: 'autographed picture of a dog', price: 10 },
  { name: 'vintage 1970s yogurt SOLD AS-IS', price: 0.99 }
]

  const shoes = [
      { name: "Birkenstocks", price: 50, type: "sandal" },
      { name: "Air Jordans", price: 500, type: "sneaker" },
      { name: "Air Mahomeses", price: 501, type: "sneaker" },
      { name: "Utility Boots", price: 20, type: "boot" },
      { name: "Velcro Sandals", price: 15, type: "sandal" },
      { name: "Jet Boots", price: 1000, type: "boot" },
      { name: "Fifty-Inch Heels", price: 175, type: "heel" }
  ]

app.use(morgan('dev'))

app.listen(3000, () => {
    console.log('port 3000')
})

app.get('/', (req, res) => {
    res.send(`<h1>Welcome to the default homepage!<h1> 
        <h2>Interesting Links:</h2>
        <a href="./greetings">Be greeted here</a>
        <br/>
        <a href="/roll">Roll the dice here!</a>
        <br/>
        <a href="/collectibles">Collectibles here</a>
        <br/>
        <a href="/shoes">Shoes here</a>`)
})

app.get('/greetings', (req, res) => {
    res.send(`<a href="/"><p>Back home</p></a><h2> What is your name? write it in the /greetings/*yourname*</h2>
        <a href="/greetings/${req.params.name}"><p>example</p></a>`)
})

app.get('/greetings/:name', (req, res) => {
    res.send(`Hello there ${req.params.name}!`)
})



app.get('/roll', (req, res) => {
    res.send(`<a href="/"><p>Back home</p></a>
        Roll dice here by typing a number in the url`)
})

app.get('/roll/:number', (req, res) => {
    const num = Number(req.params.number);
    const randomRoll = Math.floor(Math.random() * (num + 1))
    
    isNaN(num) ? res.send('You must specify a number.') :
    res.send(`You rolled a ${randomRoll}`)
});

app.get('/collectibles', (req,res) => {
    res.send('There are currently 3 collectibles type a number from 1-3 in the url')
})



app.get('/collectibles/:number', (req,res) => {
    let idx = (req.params.number)
    !collectibles[idx-1] ? res.send('This item is not yet in stock. Check back soon!') :
    res.send(` <a href="/"><p>Back home</p></a>
        <p> Interested in this collectible? </p>
        <p>Collectible name: ${collectibles[idx-1].name}</p>  <p>Collectible price: ${collectibles[idx-1].price}</p>`)
})

app.get('/shoes', (req, res) => {
  const minPriceQuery = req.query['min-price']
  const maxPriceQuery = req.query['max-price']
  const typeFilter  = req.query.type

  let results = shoes

  if (minPriceQuery) {
    const minPrice = Number(minPriceQuery)
    results = results.filter(shoe => shoe.price >= minPrice)
  }
  if (maxPriceQuery) {
    const maxPrice = Number(maxPriceQuery)
    results = results.filter(shoe => shoe.price <= maxPrice)
  }
  if (typeFilter) {
    results = results.filter(shoe => shoe.type === typeFilter)
  }
  res.send(results)
})