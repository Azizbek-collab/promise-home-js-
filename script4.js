// //       4. Promise.all() dan foydalanish 


const promise3 = new Promise(resolve => {
    setTimeout(() => resolve('3-soniya tugadi'), 3000);
});

const promise2 = new Promise(resolve => {
    setTimeout(() => resolve('2-soniya tugadi'), 2000);
});

const promise1 = new Promise(resolve => {
    setTimeout(() => resolve('1-soniya tugadi'), 1000);
});

Promise.all([promise1, promise2, promise3])
    .then(results => {
        console.log(results);
    })
    .catch(error => {
        console.log(error);
    });

//  //   all da Agar bu uchala promise lardan birinchi uchragani reject bo'lsa catch ga tushib ketadi 
