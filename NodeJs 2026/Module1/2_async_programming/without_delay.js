function add(a, b) {
  setTimeout(()=>{
    return a + b;
  },1000)  
}

function double(value) {
  return value * 2
}

function printResult(value) {
  console.log("Final Result:", value);
}

const sumResult = add(5, 3);
const doubleResult = double(sumResult);
printResult(doubleResult);
