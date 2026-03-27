const supertest = require('supertest');
const app = require('../server');

jest.mock('../services/weatherService', () => {
    return jest.fn().mockResolvedValue({temperature: 25});
});

describe('GET /irrigation', () => {
    test('valida dados de resposta do endpoint', async () => {
        const response = await supertest(app).get('/irrigation?lat=-12&lon=-22');

        expect(response.status).toBe(200);
        expect(response.body).toHaveProperty('temperature', 25);
        expect(response.body).toHaveProperty('advice');
    });
});