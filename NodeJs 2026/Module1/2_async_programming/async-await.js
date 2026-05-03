function add(a, b) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      resolve(a + b);
    }, 1000);
  });
}

function double(value) {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(value * 2);
    }, 1000);
  });
}

function printResult(value) {
  console.log("Final Result:", value);
}

async function run() {
  try {
    const sum = await add(5, 3);
    const finalValue = await double(sum);
    printResult(finalValue);
  } catch(error){
    console.log(error)
  }

}

run();