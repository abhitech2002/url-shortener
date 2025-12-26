jest.mock("nanoid", () => ({
    nanoid: () => "test123"
}));

const request = require("supertest")
const app = require("../app")

// Mock redis
jest.mock("../config/redis", () => require("./__mocks__/redis"))

// Mock DB Model
jest.mock("../models/url.model", () => ({
    findOne: jest.fn(),
    create: jest.fn()
}))

const Url = require("../models/url.model")

describe("URL Shortner API", () => {
    afterEach(() => {
        jest.clearAllMocks();
    })

    test("✅ Should create a short URL", async () => {
        const response = await request(app)
            .post("/shorten")
            .send({ url: "https://google.com" })

        expect(response.statusCode).toBe(201)

        expect(response.body).toHaveProperty("shortUrl")
        expect(response.body.shortUrl).toMatch(/^http/)
    })

    test("❌ should return error if URL is missing", async () => {
        const response = await request(app)
            .post("/shorten")
            .send({});

        expect(response.statusCode).toBe(400);
        expect(response.body.message).toBe("URL is required");
    });
})