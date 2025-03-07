import { sleep } from 'k6';
import { BaseChecks, BaseRest, ENDPOINTS, testConfig, moviesData } from '../../../support/base/baseTest.js';
import { htmlReport } from 'https://raw.githubusercontent.com/benc-uk/k6-reporter/main/dist/bundle.js';

const base_uri = testConfig.environment.hml.url;
const baseRest = new BaseRest(base_uri);
const baseChecks = new BaseChecks();

// export const options = testConfig.options.resistencia;

// export function handleSummary(data) {
//     return {
//         "GET_Soak.html": htmlReport(data),
//     };
// } 

export function setup() {
    const moviePayload = moviesData();

    const postRes = baseRest.post(ENDPOINTS.MOVIES_ENDPOINT, moviePayload);
    baseChecks.checkStatusCode(postRes, 201);
};

export default function () {
    const getRes = baseRest.get(ENDPOINTS.MOVIES_ENDPOINT);

    baseChecks.checkStatusCode(getRes, 200);
    baseChecks.checkResponseNotEmpty(getRes);
    baseChecks.checkResponseSize(getRes, 5000);
    baseChecks.checkResponseTime(getRes, 100);
};

export function teardown() {
    // Requisição GET
    const getMovies = baseRest.get(ENDPOINTS.MOVIES_ENDPOINT);
    baseChecks.checkStatusCode(getMovies, 200);

    const movies = getMovies.json();
    movies.forEach(movie => {
        const movieId = movie._id;

        const res = baseRest.del(ENDPOINTS.MOVIES_ENDPOINT + `/${movieId}`);
        baseChecks.checkStatusCode(res, 200);
    });
}