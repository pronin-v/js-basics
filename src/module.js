class Module {}

const creds = {
  login: undefined,
  pass: undefined
}

function showCreds() {
  if (
    creds.login == null ||
    creds.pass == null
  ) {
    throw new Error("Configure module creds before use!");
  }

  console.log("showing credentials from module.js");
  console.log(`login: ${creds.login}\npass: ${creds.pass}\n`);
}

export { Module as default, creds, showCreds }
