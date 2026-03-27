const { default: axios } = require("axios");
const getWeather = require("../services/weatherService");

jest.mock("axios");

describe("getWeather", () => {

    test("Deve retornar a temperatura formatada corretamente", async () => {

        axios.get.mockResolvedValue({
            data: {current: { temperature: 25}}
        });

        const result = await getWeather(2, 32);
        expect(result).toEqual({ temperature: 25 });
    });
});