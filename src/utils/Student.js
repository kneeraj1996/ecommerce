class Student {
    constructor(name, age) {
        this.name = name;
        this.age = age;
    }

    sayHello(sirName) {
        console.log("Hello, my full name is " + this.name + " " + sirName);
  }
}

export const student1 = new Student("Neeraj", 29);