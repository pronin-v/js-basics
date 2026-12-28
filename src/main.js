class MyArray extends Array {
  static get [Symbol.species]() {
    return Array;
  }
}

let arr = new MyArray();

arr.push(23);

console.log(arr.map(el => `++${el}++`));
