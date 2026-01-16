import extractSpecial from './extractSpecial';

describe('extractSpecial', () => {
  test('атака с описанием', () => {
    const character = {
      special: [
        {
          id: 8,
          name: 'Двойной выстрел',
          icon: 'http://icon.png',
          description: 'Двойной урон'
        }
      ]
    };

    expect(extractSpecial(character)).toEqual([
      {
        id: 8,
        name: 'Двойной выстрел',
        icon: 'http://icon.png',
        description: 'Двойной урон'
      }
    ]);
  });

  test('атака без описания', () => {
    const character = {
      special: [
        {
          id: 9,
          name: 'Нокаутирующий удар',
          icon: 'http://icon2.png'
        }
      ]
    };

    expect(extractSpecial(character)).toEqual([
      {
        id: 9,
        name: 'Нокаутирующий удар',
        icon: 'http://icon2.png',
        description: 'Описание недоступно'
      }
    ]);
  });
});
