//  //     7. Retry mexanizmi

function retryPromise(promiseFn, retries = 3) {
    return new Promise((resolve, reject) => {
        function attempt(n) {
            promiseFn()
                .then(resolve)
                .catch((err) => {
                    if (n > 0) {
                        attempt(n - 1);
                    } else {
                        reject(err);
                    }
                });
        }
        attempt(retries);
    });
}


const testPromise = () => {
    return new Promise((resolve, reject) => {
        const success = Math.random() > 0.7;
        success ? resolve("Muvaffaqiyat") : reject("Xato");
    });
};

retryPromise(testPromise, 3)
    .then(result => console.log(result))
    .catch(error => console.log(error));
