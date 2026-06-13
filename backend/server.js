const express = require('express')
const dotenv = require('dotenv').config()
const { MongoClient } = require('mongodb');
const bodyParser = require('body-parser')
const cors = require('cors')


const app = express()

// Connection URL
const url = 'mongodb://localhost:27017';
const client = new MongoClient(url);

// Database Name
const dbName = 'PassVault';
const port = 3000
const db = client.db(dbName);
app.use(bodyParser.json())
app.use(cors())

client.connect();

//Get all the passwords from the collection
app.get('/', async (req, res) => {
    const db = client.db(dbName)
    const collection = db.collection('Passwords');
    const filteredDocs = await collection.find().toArray();
    res.json(filteredDocs)
})
//Save a new password to the collection
app.post('/', async (req, res) => {
    const password = req.body
    const db = client.db(dbName)
    const collection = db.collection('Passwords');
    const filteredDocs = await collection.insertOne(password);
    res.send({ success:true, result:filteredDocs})
})
//Delete a password from the collection
app.delete('/', async (req, res) => {
    const password = req.body
    const db = client.db(dbName)
    const collection = db.collection('Passwords');
    const filteredDocs = await collection.deleteOne(password);
    res.send({ success:true, result:filteredDocs})
})

app.listen(port, () => {
    console.log(`Example app listening on port http://localhost./${port}`)
})
