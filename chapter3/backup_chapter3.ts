// lesson 20

// let age: number = 25;
// if (age > 18) {
//     console.log("I can wwatch JAV....")
// }
// else {
//     console.log(" I can't watch JAV....")
// }

// let discount: number;
// let itemCount = 11;
// if (itemCount > 0 && itemCount <= 5) {
//     discount = 5;
// }
// else if (itemCount > 5 && itemCount <= 10) {
//     discount = 10;
// }
// else {
//     discount = 15
// }
// console.log(`you are got ${discount}% discount`)

//lesson21

// const age: number = 25;

// switch (age) {
//     case 25:
//         console.log("25 tuoi")
//         break;
//     case 20:
//         console.log("20 tuoi")
//         break;
//     default:
//         console.log("hahah")
//         break;
// }

// lesson 22

// for(let i = 0; i < 10;i++ ){
//     console.log("i >>",i)
// }

// lesson23

// let counter = 0;
// while (counter < 5) {
//     console.log(counter);
//     if(counter %2 == 1 ) break;

//     counter++;
// }

// lesson24
// let counter = 10;

// do {
//     console.log("counter", counter);
//     if (counter % 2 == 1) break;
//     counter++;
// } while (counter < 5)

//lesson 25
// let products = [
//     { name: "phone", price: 700 },
//     { name: "tablet", price: 900 },
//     { name: "laptop", price: 1200 }

// ]
// for (let i = 0; i < products.length; i++) {
//     if (products[i].price == 900)

//         break;
//     console.log(products[i]);
// }

// lesson 26
// for( let i = 0; i <= 9 ; i ++){
//     if (i % 2 == 0 ){
//         continue;
//     }
//     console.log(i)
// }

// lesson27
// function sum(a: number,b: number){
//     return a + b
// }

// const sum2 = (a: number,b:number) =>{
//     return a + b
// }
// console.log(sum2(123,232))

// lesson 29
// const sum =(x: number, y : number):number =>{
//     return x + y;
// }
// console.log(sum(1231,123))

// lesson30
// const sum = (x:number, y:number,z?: number) =>{
//     return x + y;
// }
// console.log(sum(1,2,3))

//lesson31
// let sum =(x:number, y:number,z = "ahhaa") =>{
//     return x + y + z;
// }

//lesson32
// function getTotal(...numbers: number []): number {
//     let total  = 0;
//     numbers.forEach((num) => total += num);
//     return total
// }
// console.log(getTotal())
// console.log(getTotal(10,20))
// console.log(getTotal(10,20,30))

//lesson33
// function addNew(a: number, b: number): number;
// function addNew(a: string, b: string): string;
// function addNew(a: any, b: any) {
//     return a + b;
// }
// console.log(addNew(123,232),addNew("hoai anh","deptry"))

//lesson34
// class Person {
//     ssn: string;
//     firstName: string;
//     lastName: string;
//     constructor(ssn: string, firstName: string, lastName: string) {
//         this.ssn = ssn
//         this.firstName = firstName
//         this.lastName = lastName
//     }
//     getFullName():string{
//         return `${this.firstName}${this.lastName}`;
//     }
// }

// let ha = new Person("097205006588","Hoai Anh"," dep try")
// console.log(ha.getFullName())
// console.log(ha)

//lesson35
// class Employee {
//     private empCode: string;
//     private empName: string;
//     constructor(empCode:string,empName: string){
//         this.empCode = empCode
//         this.empName = empName
//     }
// }
// let emp = new Employee("aaa","bbb")
// // emp.empCode = "123"
// // emp.empName ="Hazi_anhh"
// console.log(">>check emp",emp)

// lesson35
// class Person {
//     readonly birthday: Date
//     constructor(birthday: Date){
//         this.birthday = birthday
//     }
// }
// let person = new Person(new Date(1990,12,25))
// // person.birthday = new Date(2005,5,15);
// console.log(person)

// lesson36
// class Person{
//     private _age:number
//     public firstName: string 
//     public lastName: string
//     constructor(_age:number,firstName:string,lastName:string){
//         this._age = _age;
//         this.firstName = firstName
//         this.lastName = lastName
//     }
//     get age(){
//         return this._age
//     }
//     set age(ageNew:number){
//         if(ageNew < 0 || ageNew > 150){
//             throw Error ("Invalid age")
//         }
//         this._age = ageNew;
//     }
// }
// let per = new Person(20,"Hazi_anh","deptry");
// let checkAge = per.age
// console.log("check age >>",per)

// lesson37
// class Person {
//     firstName: string;
//     lastName: string;

//     constructor(firstName: string, lastName: string) {
//         this.firstName = firstName;
//         this.lastName = lastName;
//     }

//     getFullName(): string {
//         return `${this.firstName} ${this.lastName}`;
//     }

//     describe(): string {
//         return `${this.firstName} ${this.lastName}`;
//     }
// }

// class Employee extends Person {
//     private jobTitle: string;

//     constructor(
//         firstName: string,
//         lastName: string,
//         jobTitle: string
//     ) {
//         super(firstName, lastName);
//         this.jobTitle = jobTitle;
//     }
//     describe(): string {
//         return `${super.describe()} from parent - Co cai corn card haha`;
//     }
//     getJob(): string {
//         return this.jobTitle;
//     }
// }

// // Test
// const emp = new Employee("Hazi", "Anh", "Developer");
// console.log(emp.describe());
// console.log(emp.getJob());

// lesson38
// class Circle {
//     static pi: number = 3.14
//     public test: number = 69 
//     static calculateArea(radius: number){
//         return this.pi*radius* radius
//     }
// }
// let t = new Circle()
// console.log(Circle.calculateArea(10))
// console.log(t.test)

// lesson39
// abstract class Employee {
//     constructor(private firstName: string, private LastName: string) { 

//     }
//     abstract getSalary(): number;
//     get fullName(): string {
//         return `this is ${this.firstName} ${this.LastName}`;
//     }
//     compensationStatement(): string {
//         return `${this.fullName} make ${this.getSalary} a month`
//     }
// }
// // const e = new Employee("eric","hazi_anhh")

// class FullTimeEmployee extends Employee{
//     constructor(firstName: string, lastName: string, private salary: number){
//         super(firstName,lastName)
//     }
//     getSalary(): number {
//         return this.salary;
//     }
// }
// class Contractor extends Employee{
//     constructor(firstName: string, lastName: string, private rate: number, private hours: number){
//         super(firstName, lastName)
//     }
//     getSalary(): number {
//         return this.rate*this.hours 
//     }
// }
// const test = new FullTimeEmployee("Hazi_anh"," Dep try",100003)
// console.log(test.getSalary())
// const text = new Contractor("Hazaii","hahah",10,1202)
// console.log(text.getSalary())