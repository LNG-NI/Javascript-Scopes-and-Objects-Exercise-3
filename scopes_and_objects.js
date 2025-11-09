globalcount = 0;

console.log(globalcount)

function localscope(){
    localmessage = "i am declared inside the function"
    console.log(localmessage)
}

localscope();



let globalcounts = 50;

function modifyvaribales(){

    let localcounts = 5;

    globalcounts = globalcounts + 1

    localcounts = localcounts + 1

    console.log("Inside Function:");
    console.log(`global count: ${globalcounts}`)
    console.log(`local count: ${localcounts}`)
}

modifyvaribales();

console.log("Outside Function")
console.log(`global count: ${globalcounts}`)


function Student(firstName, lastName, age, grade) {
    this.firstName = firstName;
    this.lastName = lastName;
    this.age = age;
    this.grade = grade;
    this.getFullName = function() {
        return this.firstName + " " + this.lastName;
    };
}

let student1 = new Student("Lunga", "Sokani", 23, "A");
let student2 = new Student("Sara", "Mabena", 21, "B");

console.log(student1);
console.log(student2);

let person = {
    name: {
        firstname: "Lunga",
        lastname: "Sokani"
    },
    age: 23,
    contact: {
        email: "lungasokani@gmail.com",
        phone: "1234567890"
    },
    hobbies: ["reading", "coding", "soccer"]
};

console.log(person)

