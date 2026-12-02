export function fetchData(userId) {
    return {
        id: userId,
        name: 'John Doe',
        roles: ['user', 'admin'],
        lastLogin: new Date('2023-01-01T12:00:00Z').toISOString(),
        preferences: {
            notification: true,
            theme: 'Dark'
        },
    }
}




export function processOrder(data, dependencies) {
    // logic...

    const paymentInfo = dependencies.processPayment(data.Amount)
    return paymentInfo
}

function processPayment(Amount) {
    //API call to external payment gateway
    return { id: "123", Amount: Amount }
}












export function greet(name) {
    return `Hello ${name}`;
}


export function just(word) {
    return `Just ${word}`
}