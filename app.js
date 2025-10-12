const express = require('express')
const path = require('path')

const {open} = require('sqlite')
const sqlite3 = require('sqlite3')

const app = express()
app.use(express.json())

const filepath = path.join(__dirname, 'moviesData.db')

let db = null

const initializeDBAndServer = async () => {
  try {
    db = await open({
      filename: filepath,
      driver: sqlite3.Database,
    })
  } catch (e) {
    console.log(`error : ${e.message}`)
    process.exit(1)
  }
}

app.listen(3001, () => {
  console.log(`server started at 3003`)
})

initializeDBAndServer()

app.get('/movies/', async (request, response) => {
  const query1 = `
    SELECT
    *
    FROM
    movie
    ;`
  const rel = await db.all(query1)
  console.log(rel)
  response.send(rel)
})

app.post('/movies/', async (request, response) => {
  const reqdata = request.body
  const {directorId, movieName, leadActor} = reqdata
  const query2 = `
    INSERT INTO
    movie(director_id, movie_name, lead_actor)
    VALUES 
    (
      ${directorId},
      '${movieName}',
      '${leadActor}'
    )
    ;`
  const rel2 = await db.run(query2)
  console.log(rel2)
  response.send('Movie Successfully Added')
})
