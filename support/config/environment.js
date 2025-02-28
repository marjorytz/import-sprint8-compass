export const testConfig = {
    environment: {
        hml: {
            url: 'http://localhost:3000'
        },

        dev: {
            url: 'http://localhost:3333'
        }
    },

    options: {
        setupTimeout: '4000s',
        fumaca: {
            vus: 5,
            duration: '30s',
            thresholds: {
                http_req_duration: ['p(95) < 1000'],
                http_req_failed: ['rate < 0.05'],
                checks: ['rate > 0.95']
            }
        },

        carga: {
            setupTimeout: '3000s',
            teardownTimeout: '4000s',
            stages: [
                { duration: '30s', target: 50 },
                { duration: '1m', target: 250 },
                { duration: '30s', target: 0 },
            ],
            thresholds: {
                http_req_duration: ['p(95) < 1000'],
                http_req_failed: ['rate < 0.05'],
                checks: ['rate > 0.95']
            }
        },
    }
}