import { check } from 'k6';

export class BaseChecks {
    checkStatusCode(response, expectedStatus = 200) {
        check(response, {
            'Status code correto': (r) => r.status === expectedStatus,
        });
    }

    checkResponseSize(response, maxSize) {
        check(response, {
            'Tamanho da resposta válido': (r) => r.body.length <= maxSize,
        });
    }

    checkResponseTime(response, maxTime) {
        check(response, {
            'Tempo de resposta válido': (r) => r.timings.duration <= maxTime,
        });
    }

    checkResponseNotEmpty(response) {
        check(response, {
            'Resposta não vazia': (r) => r.body.length > 0,
        });
    }

    checkRequestsPerSecond(currentRate, expectedRate) {
        check(this.requestRate, {
            'Taxa de requisições por segundo válida': () => currentRate >= expectedRate,
        });
    }
}
