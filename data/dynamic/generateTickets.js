const fs = require('fs');

const quantidade = process.argv[2] || 1;

(async () => {
  const { faker } = await import('./lib/node_modules/@faker-js/faker/dist/locale/pt_BR.js');

  const tickets = [];

  for (let i = 0; i < quantidade; i++) {
    const ticket = {
      movieId: faker.string.uuid(),
      userId: faker.string.uuid(),
      seatNumber: faker.number.int({ min: 1, max: 60 }), // Ajustado para evitar números negativos
      price: faker.number.float({ min: 1, max: 60 }), // Ajustado para usar float para preços
      showtime: faker.date.soon({ days: 60 }),
    };
    tickets.push(ticket);
  }

  const data = {
    tickets: tickets,
  };

  fs.writeFileSync('tickets.json', JSON.stringify(data, null, 2), (error) => {
    if (error) {
      console.error(error);
    }
  });
})();
