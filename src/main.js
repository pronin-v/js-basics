let thenable = {
  then(onFulfilled, onRejected) {
    onFulfilled("Root");
  }
};
let p = Promise.resolve(thenable);
console.log(p.then === thenable.then);
