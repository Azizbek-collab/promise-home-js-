// //    1. Oddiy promise yaratish

const promise = new Promise((resolve, reject) => {
    setTimeout(() => {
        resolve('Salom, dunyo!');
    }, 2000)
});

promise.then(result => console.log(result));

// //        Bir qatorda yozish

setTimeout(() => Promise.resolve('Salom, dunyo!').then(console.log), 1000);