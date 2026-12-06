const button = document.getElementById('get-joke')
const jokeBox = document.getElementById('joke-box')

// When the button is clicked, call the back-end and show the joke
button.addEventListener('click', async () => {
    try {
        const result = await fetch('/api/v1/random-joke')
        if (!result.ok) throw new Error('Request failed: ' + result.status)

        const { joke, punchline } = await result.json()

        jokeBox.innerHTML = ''

        const h2 = document.createElement('h2')
        h2.textContent = joke

        const p = document.createElement('p')
        p.textContent = punchline

        jokeBox.append(h2, p)
    } catch (error) {
        console.error(error)
        jokeBox.textContent = 'Sorry, could not load a joke. Try again.'
    }
})