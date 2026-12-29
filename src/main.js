let FriendlyMixin = {
  hi(name) {
    let msg = `Hello sir ${name}!`;
    msg += `\nmy name is ${this.name}, and`;
    msg += `\nit is very nice to meet you!`;
    console.log(msg);
  }
}

class Person {
  constructor(name) {
    this.name = name;
  }
}

// Composition
Object.assign(Person.prototype, FriendlyMixin);

let garry = new Person("Garray");
garry.hi("Vallery");


















