import { sleep } from 'k6';
import { BaseChecks, BaseRest, ENDPOINTS, testConfig } from '../../../support/base/baseTest.js';
import { htmlReport } from 'https://raw.githubusercontent.com/benc-uk/k6-reporter/main/dist/bundle.js';

const base_uri = testConfig.environment.hml.url;
const baseRest = new BaseRest(base_uri);
const baseChecks = new BaseChecks();

export const options = testConfig.options.resistencia;

export function handleSummary(data) {
    return {
        "GET_Soak.html": htmlReport(data),
    };
} 

export default () => {

    const getRes = baseRest.get(ENDPOINTS.TICKETS_ENDPOINT);

    baseChecks.checkStatusCode(getRes, 200);
    baseChecks.checkResponseNotEmpty(getRes);
    baseChecks.checkResponseTime(getRes, 100);

    sleep(1);
}