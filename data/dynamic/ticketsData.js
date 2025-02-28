import faker from "https://cdnjs.cloudflare.com/ajax/libs/Faker/3.1.0/faker.min.js";

export const ticketsData = () => ({
    nome: new Date().getTime() + ' ' + faker.commerce.productName(),
    preco: faker.commerce.price(1, 1000),
    descricao: faker.commerce.productName(),
    quantidade: 9999999,
})