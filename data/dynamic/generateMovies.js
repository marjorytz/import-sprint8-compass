const fs = require('fs');

const quantidade = process.argv[2] || 1;

(async () => {
  const { faker } = await import('./lib/node_modules/@faker-js/faker/dist/locale/pt_BR.js');

  const movies = [];

  for (let i = 0; i < quantidade; i++) {
    const movie = {
      title: faker.lorem.words(3),
      description: faker.lorem.paragraph(),
      launchdate: faker.date.soon({ days: 60 }),
      showtimes: [faker.date.soon({ days: 60 }), faker.date.soon({ days: 60 })],
    };
    movies.push(movie);
  }

  const data = {
    movies: movies,
  };

  fs.writeFileSync('movies.json', JSON.stringify(data, null, 2), (error) => {
    if (error) {
      console.error(error);
    }
  });
})();

