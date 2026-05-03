function add(a, b, callback) {
  setTimeout(function() {
    const result = a + b;
    callback(result, null);
  }, 1000);
}

function double(value, callback) {
  setTimeout(function() {
    const result = value * 2;
    callback(result,null);
  }, 1000);
}

function printResult(value) {
  console.log("Final Result:", value);
}

// Flow

add(5, 3, function(sumResult, error){
  if(error){
    return
  }
  double(sumResult, function(doubleResult, error){
    printResult(doubleResult);
  });
});