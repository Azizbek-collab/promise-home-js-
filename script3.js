// //       3. Promise zanjiri (chaining)

const promise1 = new Promise((resolve, reject) => {
    setTimeout(() => {
        resolve(5);
    }, 1000);
});

promise1
    .then(num => {
        return num * 2;
    })
    .then(result => {
        console.log(`Natija: ${result}`)
    });

//  //     Yangi o'zgaruvchiga o'zlashtirmay bittada qilish

setTimeout(() => Promise.resolve(5)
    .then(num => num * 2)
    .then(result => console.log(`Natija: ${result}`)));
