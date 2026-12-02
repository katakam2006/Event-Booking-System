const http = require('http');

function postJSON(url, data) {
    return new Promise((resolve, reject) => {
        const u = new URL(url);
        const postData = JSON.stringify(data);
        const req = http.request({
            hostname: u.hostname,
            port: u.port,
            path: u.pathname,
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Content-Length': Buffer.byteLength(postData)
            }
        }, (res) => {
            let body = '';
            res.on('data', chunk => body += chunk);
            res.on('end', () => {
                try {
                    resolve({ statusCode: res.statusCode, data: JSON.parse(body) });
                } catch (e) {
                    resolve({ statusCode: res.statusCode, raw: body });
                }
            });
        });

        req.on('error', reject);
        req.write(postData);
        req.end();
    });
}

async function runTest() {
    console.log('--- 1. Testing Concurrency Simulation Endpoint ---');
    const simRes = await postJSON('http://localhost:5000/api/test/simulate-concurrent-booking', {
        event_id: 999,
        student_a: 'studentA@example.com',
        student_b: 'studentB@example.com',
        total_seats: 1
    });
    console.log('Simulation response status:', simRes.statusCode);
    console.log('Simulation response body:', JSON.stringify(simRes.data, null, 2));

    console.log('\n--- 2. Testing Direct Simultaneous Real HTTP Requests to /api/bookings ---');
    // Reset event 888 to exactly 1 seat and 0 bookings
    const resetRes = await postJSON('http://localhost:5000/api/test/reset-event', {
        event_id: 888,
        total_seats: 1
    });
    console.log('Reset event 888 result:', resetRes.data);

    // Fire 2 concurrent HTTP requests against /api/bookings for an event with 1 seat
    const [httpA, httpB] = await Promise.all([
        postJSON('http://localhost:5000/api/bookings', {
            event_id: 888,
            student_name: 'Student A (Concurrent)',
            student_email: 'studentA_live@example.com',
            total_seats: 1
        }),
        postJSON('http://localhost:5000/api/bookings', {
            event_id: 888,
            student_name: 'Student B (Concurrent)',
            student_email: 'studentB_live@example.com',
            total_seats: 1
        })
    ]);

    console.log('Student A HTTP Result:', httpA.statusCode, httpA.data);
    console.log('Student B HTTP Result:', httpB.statusCode, httpB.data);

    const oneConfirmed = (httpA.statusCode === 201 && httpB.statusCode === 409) || (httpB.statusCode === 201 && httpA.statusCode === 409);
    const rejectedResult = httpA.statusCode === 409 ? httpA.data : httpB.data;
    const confirmedResult = httpA.statusCode === 201 ? httpA.data : httpB.data;
    const rejectionHasCorrectMessage = rejectedResult.error === 'Sorry, no seats available.';

    console.log('\n--- VERIFICATION SUMMARY ---');
    console.log('Confirmed student received 201 Created & Ticket:', oneConfirmed && confirmedResult.success);
    console.log('Rejected student received 409 & "Sorry, no seats available.":', rejectionHasCorrectMessage);
    if (oneConfirmed && rejectionHasCorrectMessage) {
        console.log('\n>>> SUCCESS: ALL CONCURRENCY CHECKS PASSED PERFECTLY! <<<');
    } else {
        console.log('\n>>> TEST FAILED! <<<');
    }
}

runTest().catch(console.error);
