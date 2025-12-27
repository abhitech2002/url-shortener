const mongoose = require("mongoose")
const { MongoMemoryServer } = require("mongodb-memory-server")


let mongoServer

jest.setTimeout(30000)

// runs Once before all test
beforeAll(async() => {
    mongoServer = await MongoMemoryServer.create()
    const url = mongoServer.getUri()

    await mongoose.connect(url)
})

// runs after Each test
afterEach(async() => {
    if (!mongoose.connection.db) return
    const collections = await mongoose.connection.db.collections()
    for(let collection of collections) {
        await collection.deleteMany({})
    }
})


// Runs Once after all test
afterAll(async() => {
    await mongoose.disconnect()
    if (mongoServer) await mongoServer.stop()
})