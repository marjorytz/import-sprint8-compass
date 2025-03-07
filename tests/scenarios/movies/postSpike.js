import { sleep } from 'k6';
import { SharedArray } from 'k6/data';
import { BaseChecks, BaseRest, ENDPOINTS, testConfig } from '../../../support/base/baseTest';
import { randomItem } from 'https://jslib.k6.io/k6-utils/1.2.0/index.js';
import { htmlReport } from 'https://raw.githubusercontent.com/benc-uk/k6-reporter/main/dist/bundle.js';

const base_uri = testConfig.environment.hml.url;
const baseRest = new BaseRest(base_uri);
const baseChecks = new BaseChecks();

export const options = testConfig.options.pico;

const data = new SharedArray('Movies', function () {
    const jsonData = JSON.parse(open('../../../data/dynamic/movies.json'));
    return jsonData.movies;
});

export function handleSummary(data) {
    return {
        "POST_Spike.html": htmlReport(data),
    };
}

export default () => {

    let payloadMovie = randomItem(data);
    console.log('Enviando requisição POST para filme', payloadMovie);

    const postRes = baseRest.post(ENDPOINTS.MOVIES_ENDPOINT, payloadMovie);

    console.log(postRes.status);
    baseChecks.checkStatusCode(postRes, 201);
    baseChecks.checkResponseNotEmpty(postRes);
    baseChecks.checkResponseSize(postRes, 5000);
    baseChecks.checkResponseTime(postRes, 200);

    let checkBody = baseChecks.checkResponseNotEmpty(postRes)
    if (checkBody) {
        baseChecks.checkResponseBody(postRes, 'Cadastro do filme realizado com sucesso');
    }

};

export function teardown() {

    const getMovies = baseRest.get(ENDPOINTS.MOVIES_ENDPOINT);  //
    baseChecks.checkStatusCode(getMovies, 200);

    const movies = getMovies.json();

    movies.forEach(movie => {
        const movieId = movie._id;
        const delRes = baseRest.del(ENDPOINTS.MOVIES_ENDPOINT + `/${movieId}`);
        baseChecks.checkStatusCode(delRes, 200);

        let checkBody = baseChecks.checkResponseNotEmpty(delRes)
        if (checkBody) {
            baseChecks.checkResponseBody(delRes, 'Delete do Filme realizado com sucesso');
        }
    });
}
