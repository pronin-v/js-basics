function encode(str) {
  let upper = str.toUpperCase();
  let chars = upper.split("");
  let codes = chars.map(c => c[0].codePointAt());
  let result = codes.join(" ");

  return result;
}

function decode(str) {
  let codes = str.split(" ");
  let chars = codes.map(c => String.fromCodePoint(c));
  let result = chars.join("");

  return result;
}

let message = "Hello Fedor! How are you?";
console.log("Message: ", message);

let encoded = encode(message);
console.log("Encoded: ", encoded);

let decoded = decode(encoded);
console.log("Decoded: ", decoded);
