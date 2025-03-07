import faker from "https://cdnjs.cloudflare.com/ajax/libs/Faker/3.1.0/faker.min.js";

export const ticketsData = () => ({
    movieId: faker.datatype.uuid(), // ID aleatório para o filme
    userId: faker.datatype.uuid(), // ID aleatório para o usuário
    seatNumber: faker.datatype.number({ min: 1, max: 100 }), // Número do assento entre 1 e 100
    price: faker.commerce.price(10, 50, 0), // Preço entre 10 e 50, sem casas decimais
    showtime: faker.date.future().getFullYear().toString() // Ano futuro como string
})