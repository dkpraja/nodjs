function add(a, b) {
  return new Promise((resolve,reject) => {
    setTimeout(() => {
      let result = a + b;
      resolve(result);
    }, 1000);
  });
}

function double(value) {
  return new Promise((resolve,reject) => {
    setTimeout(() => {
      let result = value * 2
      resolve(result);
    }, 1000);
  });
}

function printResult(value) {
  console.log("Final Result:", value);
}

// Flow
add(5, 3)
  .then(
      (sumResult) => {
          return double(sumResult)
      }
    )
  .then(
        (doubleResult) => {
            printResult(doubleResult);
       }
    )
  .catch(
      (error)=>{
        console.log(error)
     }
    );
