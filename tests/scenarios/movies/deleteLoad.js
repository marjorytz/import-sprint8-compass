import { sleep } from 'k6';
import { BaseChecks, BaseRest, ENDPOINTS, testConfig, moviesData } from '../../../support/base/baseTest.js';
import { htmlReport } from 'https://raw.githubusercontent.com/benc-uk/k6-reporter/main/dist/bundle.js';

const base_uri = testConfig.environment.hml.url;
const baseRest = new BaseRest(base_uri);
const baseChecks = new BaseChecks();

export const options = testConfig.options.pico;

// export function handleSummary(data) {
//     return {
//         "POST_Spike.html": htmlReport(data),
//     };
// }  

export function setup() {
    // Armazena os filmes criados
    const movies = [];

    // Número de usuários criados
    for (let i = 0; i < 1000; i++) {

        // Gera um usuário
        const payload = moviesData();

        // Requisição POST
        const postRes = baseRest.post(ENDPOINTS.MOVIES_ENDPOINT, payload);
        baseChecks.checkStatusCode(postRes, 201);
        users.push(postRes.json()._id); // Adiciona o ID no array
    }
    return { movies }; // Retorna o array

}

export default (data) => {

    // Obtem o número de iteração atual
    let iteration = exec.scenario.iterationInTest; 
    
    // Faz uma requisição DELETE
    // Apaga o usuário da iteração atual
    const delRes = baseRest.del(ENDPOINTS.MOVIES_ENDPOINT + `/${data.movies[iteration]}`); 

    // Validações
    baseChecks.checkStatusCode(delRes, 200);
    baseChecks.checkResponseNotEmpty(delRes);
    baseChecks.checkResponseSize(delRes, 5000); 
    baseChecks.checkResponseTime(delRes, 400);

    sleep(1);
};
