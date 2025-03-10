import { sleep } from 'k6';
import { SharedArray } from 'k6/data';
import { randomItem } from 'https://jslib.k6.io/k6-utils/1.2.0/index.js';
import { BaseChecks, BaseRest, ENDPOINTS, testConfig } from '../../../support/base/baseTest.js';
import { htmlReport } from 'https://raw.githubusercontent.com/benc-uk/k6-reporter/main/dist/bundle.js';

const base_uri = testConfig.environment.hml.url;
const baseRest = new BaseRest(base_uri);
const baseChecks = new BaseChecks();

// export const options = testConfig.options.pico;

const data = new SharedArray('Tickets', function () {
    const jsonData = JSON.parse(open('../../../data/dynamic/tickets.json'));
    return jsonData.tickets;
});

// export function handleSummary(data) {
//     return {
//         "POST_Spike.html": htmlReport(data),
//     };
// }  

export default () => {
 
    let payloadTicket = randomItem(data);
    console.log('Enviando requisição POST para Ticket', payloadTicket);
 
    const postRes = baseRest.post(ENDPOINTS.TICKETS_ENDPOINT, payloadTicket);
    console.log(postRes.status);

    // Validações
    baseChecks.checkStatusCode(postRes, 201);
    baseChecks.checkResponseNotEmpty(postRes);
    baseChecks.checkResponseSize(postRes, 5000); 
    baseChecks.checkResponseTime(postRes, 300);

    sleep(1);
};

