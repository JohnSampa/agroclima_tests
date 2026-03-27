const getandSetIrrigationRule = require('../utils/irrigationRule');

describe('getandSetIrrigationRule', () => {

    test('Temperatura 35 → Irrigação URGENTE', () => {
        expect(getandSetIrrigationRule(35)).toBe("Irrigação URGENTE");
    });

    test('Temperatura 25 → Irrigação moderada', () => {
        expect(getandSetIrrigationRule(25)).toBe("Irrigação moderada");
    });

    test('Temperatura 10 → Não irrigar', () => {
        expect(getandSetIrrigationRule(10)).toBe("Não irrigar");
    });

});