import { sleep } from 'k6';
import { BaseChecks, BaseRest, ENDPOINTS, testConfig } from '../../../support/base/baseTest.js';
import { htmlReport } from 'https://raw.githubusercontent.com/benc-uk/k6-reporter/main/dist/bundle.js';

const base_uri = testConfig.environment.hml.url;
const baseRest = new BaseRest(base_uri);
const baseChecks = new BaseChecks();

// export const options = testConfig.options.carga;

// export function handleSummary(data) {
//     return {
//         "GET_Load.html": htmlReport(data),
//     };
// } 

export function setup() {
    const ticketPayload = ticketsData();

    const postRes = baseRest.post(ENDPOINTS.TICKETS_ENDPOINT, ticketPayload);
    baseChecks.checkStatusCode(postRes, 201);
};

export default function () {
    const getRes = baseRest.get(ENDPOINTS.TICKETS_ENDPOINT);

    baseChecks.checkStatusCode(getRes, 200);
    baseChecks.checkResponseNotEmpty(getRes);
    baseChecks.checkResponseSize(getRes, 5000);
    baseChecks.checkResponseTime(getRes, 1000);
};

export function teardown() {
    // Requisição GET
    const getTickets = baseRest.get(ENDPOINTS.TICKETS_ENDPOINT);
    baseChecks.checkStatusCode(getTickets, 200);

    const tickets = getTickets.json();
    tickets.forEach(ticket => {
        const ticketId = ticket._id;

        const res = baseRest.del(ENDPOINTS.TICKETS_ENDPOINT + `/${ticketId}`);
        baseChecks.checkStatusCode(res, 200);
    });
}