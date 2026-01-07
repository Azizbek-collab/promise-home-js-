// //       5. Promise.race() dan foydalanish 


const promise3 = new Promise(resolve => {
    setTimeout(() => resolve('Promise 3 bajarildi'), 3000);
});

const promise2 = new Promise(resolve => {
    setTimeout(() => resolve('Promise 2 bajarildi'), 2000);
});

const promise1 = new Promise(resolve => {
    setTimeout(() => resolve('Promise 1 bajarildi'), 1000);
});

Promise.race([promise1, promise2, promise3])
    .then(results => {
        console.log("Eng tez: ", results);
    })
    .catch(error => {
        console.log("Xato: ",error);
    });