const express = require('express')

const app = express()

const port = 3000;

app.use(express.static('public'))

app.get ('/health', (req,res) =>{
    res.json({status:"Server del mio blog"})
})

const bacheca = [
    {
        titolo: 'Amatriciana',
        contenuto:'pomodoro, guanciale, pecorino',
        immagine:'public/img/amatriciana.jpg',
        tags: ["pasta", "roma", "cucina romana", "amatriciana", "bucatini"]
    },
      {
        titolo:'Carbonara',
        contenuto:'uova, pecorino, guanciale, pepe',
        immagine:'public/img/carbonara.jpg',
        tags: ["pasta", "roma", "cucina romana", "carbonara", "spaghetti"]
    },
      {
        titolo:'Cacio e pepe',
        contenuto:'pecorino, pepe',
        immagine:'public/img/cacio_e_pepe.jpg',
        tags: ["pasta", "roma", "cucina romana", "cacio e pepe", "tonnarelli"]
    },
      {
        titolo:'Gricia',
        contenuto:'guanciale, pecorino, pepe',
        immagine:'public/img/gricia.jpg',
        tags:["pasta", "roma", "cucina romana", "gricia", "rigatoni"]
    },
      {
        titolo:'Alla zozzona',
        contenuto:'pomodoro, salsiccia, guanciale, pecorino, uova, pepe',
        immagine:'public/img/alla_zozzona.jpg',
        tags:["pasta", "roma", "cucina romana", "alla zozzona", "rigatoni"]
    }
]

app.get("/bacheca", (req,res)=>{
    res.json(bacheca)
})
app.listen(port, () => {
    console.log("Server del mio blog")
})