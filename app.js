const express = require('express')
const path = require('path')

const app = express()
const port = 3000

// root of the static files
const root = path.join(__dirname, 'public')

// the jokes, stored as an array of objects
const jokes = [
    { id: 1, joke: 'Why did the scarecrow win an award?', punchline: 'Because he was outstanding in his field.' },
    { id: 2, joke: 'Why did the bicycle fall over?', punchline: 'Because it was two-tired.' },
    { id: 3, joke: "Why don't scientists trust atoms?", punchline: 'Because they make up everything.' },
    { id: 4, joke: 'What do you call a fake noodle?', punchline: 'An impasta.' },
    { id: 5, joke: 'Why did the math book look sad?', punchline: 'Because it had too many problems.' },
    { id: 6, joke: "What do you call cheese that isn't yours?", punchline: 'Nacho cheese.' },
    { id: 7, joke: 'Why did the coffee file a police report?', punchline: 'It got mugged.' },
    { id: 8, joke: 'What did the ocean say to the beach?', punchline: 'Nothing, it just waved.' },
    { id: 9, joke: 'Why do programmers prefer dark mode?', punchline: 'Because light attracts bugs.' },
    { id: 10, joke: "Why don't mountains ever get cold?", punchline: 'They wear snow caps.' },
    { id: 11, joke: 'What do you call a bear with no teeth?', punchline: 'A gummy bear.' },
    { id: 12, joke: 'Why did the developer go broke?', punchline: 'Because he used up all his cache.' }
]

// allow us to respond with static webpages
app.use(express.static(root))

// root route: send the html page with the "Get Joke" button
app.get('/', (request, response) => {
    response.sendFile('index.html', { root })
})

// api route: send back one random joke as json
app.get('/api/v1/random-joke', (request, response) => {
    const r = Math.floor(Math.random() * jokes.length)
    response.send(jokes[r])
})

app.listen(port, () => console.log(`Listening on port: ${port}`))