import { sleep } from 'k6';
import { BaseChecks, BaseRest, ENDPOINTS, testConfig } from '../../../support/base/baseTest.js';
import { htmlReport } from 'https://raw.githubusercontent.com/benc-uk/k6-reporter/main/dist/bundle.js';

const base_uri = testConfig.environment.hml.url;
const baseRest = new BaseRest(base_uri);
const baseChecks = new BaseChecks();

//export const options = testConfig.options.fumaca;

// export function handleSummary(data) {
//     return {
//         "GET_ID_Smoke.html": htmlReport(data),
//     };
// } 

export function setup() {

    // Busca todos os filmes criados e armazenar os IDs
    const getRes = baseRest.get(ENDPOINTS.MOVIES_ENDPOINT);
    baseChecks.checkStatusCode(getRes, 200);

    const apiMovies = getRes.json();
    const createdMovieIds  = apiMovies.slice().map(movie => movie._id); // Pegando os últimos 5 filmes

    return { createdMovieIds  };
}

export default (data) => {
    console.log('Função Default');

    for (let movieId of data.createdMovieIds ) {
        console.log('Entrando no FOR para mostrar os filmes');

        const getIdRes = baseRest.get(`${ENDPOINTS.MOVIES_ENDPOINT}/${movieId}`);

        // Verificações
        baseChecks.checkStatusCode(getIdRes, 200);
        baseChecks.checkResponseNotEmpty(getIdRes);
        baseChecks.checkResponseSize(getIdRes, 5000);
        baseChecks.checkResponseTime(getIdRes, 50);

        console.log(`Filme encontrado: ${movieId}`);
    }

    sleep(1);
}

