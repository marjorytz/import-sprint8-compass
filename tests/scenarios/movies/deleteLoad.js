import { sleep } from 'k6';
import { SharedArray } from 'k6/data';
import { randomItem } from 'https://jslib.k6.io/k6-utils/1.2.0/index.js';
import { BaseChecks, BaseRest, ENDPOINTS, testConfig } from '../../../support/base/baseTest.js';
import { htmlReport } from 'https://raw.githubusercontent.com/benc-uk/k6-reporter/main/dist/bundle.js';

const base_uri = testConfig.environment.hml.url;
const baseRest = new BaseRest(base_uri);
const baseChecks = new BaseChecks();

export const options = testConfig.options.carga;

const data = new SharedArray('Movies', function () {
    const jsonData = JSON.parse(open('../../../data/dynamic/movies.json'));
    return jsonData.movies;
});

export function handleSummary(data) {
    return {
        "DELETE_Load.html": htmlReport(data),
    };
}  

export default function () {

    // Cria um filme
    let payloadMovie = randomItem(data); // Seleciona um filme aleatório do JSON
    console.log('Enviando requisição POST para criar filme:', payloadMovie);

    const postRes = baseRest.post(ENDPOINTS.MOVIES_ENDPOINT, payloadMovie);
    console.log('Status da requisição POST:', postRes.status);

    // Busca todos os filmes para pegar o ID do filme criado
    const getRes = baseRest.get(ENDPOINTS.MOVIES_ENDPOINT);

    const movies = getRes.json();

    // Encontra o filme criado 
    const createdMovie = movies[movies.length - 1];
    const movieId = createdMovie._id;

    if (!movieId) {
        console.error('ID do filme criado não encontrado!');
        throw new Error('ID do filme criado não encontrado');
    }

    console.log(`ID do filme criado: ${movieId}`);

    // Deleta o filme
    console.log(`Tentando deletar filme com ID: ${movieId}`);
    const delRes = baseRest.del(`${ENDPOINTS.MOVIES_ENDPOINT}/${movieId}`);

    // Verificações da resposta do DELETE
    if (delRes.status === 404) {
        console.log(`Filme com ID ${movieId} não encontrado`);
    } else {
        baseChecks.checkStatusCode(delRes, 200);
        baseChecks.checkResponseNotEmpty(delRes);
        baseChecks.checkResponseSize(delRes, 5000);
        baseChecks.checkResponseTime(delRes, 400);
        console.log(`Filme deletado: ${movieId}`);
    }

    sleep(1); 
};
