async function* gen() {
  let sum = 1;
  while(sum < 20) {
    yield await {
      then(res, rej) {
        setTimeout(() => res(sum), 300);
      }
    };
    sum += sum; 
  }
}

let g = gen();

console.log(g.next());

