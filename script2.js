// //       2. Promise bilan xato qaytarish

const promise = new Promise((resolve, reject) => {
    setTimeout(() => {
        reject('Xato yuz berdi!')
    }, 1000)
});

promise.catch(reject => console.log(reject));

// //        Bir qatorda yozish

setTimeout(() => Promise.reject('Xato yuz berdi!').catch(console.log), 1000);