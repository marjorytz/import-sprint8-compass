import { sleep } from 'k6';
import { BaseChecks, BaseRest, ENDPOINTS, testConfig, moviesData } from '../../../support/base/baseTest.js';
import { htmlReport } from 'https://raw.githubusercontent.com/benc-uk/k6-reporter/main/dist/bundle.js';

const base_uri = testConfig.environment.hml.url;
const baseRest = new BaseRest(base_uri);
const baseChecks = new BaseChecks();

//export const options = testConfig.options.fumaca;

// export function handleSummary(data) {
//     return {
//         "POST_TesteSmoke.html": htmlReport(data),
//     };
// }  

export default function () {
    const movies = moviesData();

    const postRes = baseRest.post(ENDPOINTS.MOVIES_ENDPOINT, movies);

    baseChecks.checkStatusCode(postRes, 201);
    baseChecks.checkResponseTime(postRes, 200);
    // baseChecks.checkResponseNotEmpty(postRes);

    sleep(1);
}

export function teardown() {
    // Requisição GET
    const getUsers = baseRest.get(ENDPOINTS.MOVIES_ENDPOINT);
    baseChecks.checkStatusCode(getUsers, 200);

    const movies = getUsers.json();
    movies.forEach(movie => {
        const movieId = movie._id;

        const res = baseRest.del(ENDPOINTS.MOVIES_ENDPOINT + `/${movieId}`);
        baseChecks.checkStatusCode(res, 200);
    });
}
