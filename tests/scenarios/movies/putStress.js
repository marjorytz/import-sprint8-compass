import { sleep } from 'k6';
import { SharedArray } from 'k6/data';
import { randomItem } from 'https://jslib.k6.io/k6-utils/1.2.0/index.js';
import { BaseChecks, BaseRest, ENDPOINTS, testConfig } from '../../../support/base/baseTest.js';
import { htmlReport } from 'https://raw.githubusercontent.com/benc-uk/k6-reporter/main/dist/bundle.js';

const base_uri = testConfig.environment.hml.url;
const baseRest = new BaseRest(base_uri);
const baseChecks = new BaseChecks();

export const options = testConfig.options.estresse;

const data = new SharedArray('Movies', function () {
    const jsonData = JSON.parse(open('../../../data/dynamic/movies.json'));
    return jsonData.movies;
});

export function handleSummary(data) {
    return {
        "PUT_Stress.html": htmlReport(data),
    };
} 

export function setup() {
    // Criando um filme para ser editado
    let payloadMovie = randomItem(data);
    console.log('Enviando requisição POST para filme', payloadMovie);

    const postRes = baseRest.post(ENDPOINTS.MOVIES_ENDPOINT, payloadMovie);
    baseChecks.checkStatusCode(postRes, 201);

    sleep(2);  

    const getRes = baseRest.get(ENDPOINTS.MOVIES_ENDPOINT);
    baseChecks.checkStatusCode(getRes, 200);

    const movies = getRes.json();
    const createdMovie = movies.find(movie => movie.title === payloadMovie.title);

    return { movieId: createdMovie._id };
}

export default (data) => {
    const { movieId } = data;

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
    
    // Verificações
    baseChecks.checkStatusCode(putRes, 200);
    baseChecks.checkResponseNotEmpty(putRes);
    baseChecks.checkResponseTime(putRes, 300);

    sleep(1);
};

export function teardown(data) {
    const { movieId } = data;

    // Excluindo o filme que foi atualizado
    const deleteRes = baseRest.del(`${ENDPOINTS.MOVIES_ENDPOINT}/${movieId}`);

    baseChecks.checkStatusCode(deleteRes, 200);
    console.log(`Filme deletado no teardown: ${movieId}`);
}
