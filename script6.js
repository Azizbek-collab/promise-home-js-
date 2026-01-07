//  //         6. Ma'lumot yuklash simulyatsiyasi

function loadUserData(userId) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (userId % 2 === 0) {
                resolve(`Success: User ${userId} ma'lumot yuklandi`);
            } else {
                reject(`Error: User ${userId} ma'lumot yuklanmadi`);
            }
        }, 1000);
    });
}

loadUserData(2)
    .then(result => console.log(result))
    .catch(error => console.log(error));

loadUserData(3)
    .then(result => console.log(result))
    .catch(error => console.log(error));
