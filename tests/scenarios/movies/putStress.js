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