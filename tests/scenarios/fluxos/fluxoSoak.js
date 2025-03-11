import { sleep } from 'k6';
import { SharedArray } from 'k6/data';
import { randomItem } from 'https://jslib.k6.io/k6-utils/1.2.0/index.js';
import { BaseChecks, BaseRest, ENDPOINTS, testConfig } from '../../../support/base/baseTest.js';
import { htmlReport } from 'https://raw.githubusercontent.com/benc-uk/k6-reporter/main/dist/bundle.js';

const base_uri = testConfig.environment.hml.url;
const baseRest = new BaseRest(base_uri);
const baseChecks = new BaseChecks();

export const options = testConfig.options.resistencia;

const dataMovies = new SharedArray('Movies', function () {
    const jsonData = JSON.parse(open('../../../data/dynamic/movies.json'));
    return jsonData.movies;
});

const dataTickets = new SharedArray('Tickets', function () {
    const jsonData = JSON.parse(open('../../../data/dynamic/tickets.json'));
    return jsonData.tickets;
});

export function handleSummary(data) {
    return {
        "FLUXO_Soak.html": htmlReport(data),
    };
};

export default function () {

    let payloadMovie = randomItem(dataMovies);

    const postResMovie = baseRest.post(ENDPOINTS.MOVIES_ENDPOINT, payloadMovie);
    console.log('Status code POST Movie', postResMovie.status);

    // Validações
    baseChecks.checkStatusCode(postResMovie, 201);
    baseChecks.checkResponseTime(postResMovie, 100);

    sleep(1);

    // Busca todos os filmes para pegar o ID do filme criado
    const getRes = baseRest.get(ENDPOINTS.MOVIES_ENDPOINT);
    const movies = getRes.json();
    console.log('Status code GET Movie', getRes.status);

    let payloadTicket = randomItem(dataTickets);

    const postResTicket = baseRest.post(ENDPOINTS.TICKETS_ENDPOINT, payloadTicket);
    console.log('Status code POST Ticket', postResTicket.status);

    // Validações
    baseChecks.checkStatusCode(postResTicket, 201);
    baseChecks.checkResponseTime(postResTicket, 300);

    sleep(1);

    // Encontra o filme criado 
    const createdMovie = movies[movies.length - 1];
    const movieId = createdMovie._id;

    if (!movieId) {
        console.error('ID do filme criado não encontrado!');
        throw new Error('ID do filme criado não encontrado');
    }

    // Payload para atualizar o filme
    const updatedMovie = {
        title: "Titulo Atualizado",
        description: "Descrição atualizada",
        launchdate: "2025",
        showtimes: [
            "2025"
        ]
    };

    // Fazendo o PUT para atualizar o filme
    const putRes = baseRest.put(`${ENDPOINTS.MOVIES_ENDPOINT}/${movieId}`, updatedMovie);
    console.log('Status code PUT Movie', putRes.status);

    // Verificações
    baseChecks.checkStatusCode(putRes, 200);
    baseChecks.checkResponseTime(putRes, 300);

    sleep(1);

    // Deleta o filme
    const delRes = baseRest.del(`${ENDPOINTS.MOVIES_ENDPOINT}/${movieId}`);
    console.log('Status code DELETE Movie', delRes.status);

    // Validações
    baseChecks.checkStatusCode(delRes, 200);
    baseChecks.checkResponseTime(delRes, 400);

    sleep(1);
}