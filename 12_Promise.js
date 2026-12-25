//!Creating a promise
let lunch = new Promise((resolve, reject) => {
  let biryani = true;
  if (biryani) {
    resolve("I knoe abhi you  will bring for me")
  } else {
    reject("Dengey nak telusu nuvu thisukaravu ani")
  }
})
console.log(lunch)
console.log(typeof lunch)

//!Handling the promise
lunch.then((res) => {
  console.log(res)
})
  .catch((err) => {
  console.log(err)
})