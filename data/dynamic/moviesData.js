import faker from "https://cdnjs.cloudflare.com/ajax/libs/Faker/3.1.0/faker.min.js";

export const moviesData = () => ({
    title: faker.lorem.words(3), // Título aleatório do filme
    description: faker.lorem.sentence(), // Descrição curta
    launchdate: faker.date.past(50).getFullYear().toString(), // Ano aleatório dos últimos 50 anos (como string)
    showtimes: [
        faker.date.future().toISOString().split("T")[0], // Data futura no formato "YYYY-MM-DD"
    ]
})
