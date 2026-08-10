

async function testSignup() {
    try {
        const response = await fetch('http://localhost:3000/api/auth/signup', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                email: 'admin2@coreops.test',
                password: 'securepass123',
                firstName: 'Admin',
                lastName: 'User',
                phone: '1234567890'
            })
        });

        const data = await response.json();
        console.log(JSON.stringify(data, null, 2));
    } catch (e) {
        console.error("Test failed:", e);
    }
}

testSignup();
