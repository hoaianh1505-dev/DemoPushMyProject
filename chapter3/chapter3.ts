
interface IPerson {
         readonly firstName: string;
        lastName: string;
}
function getFullName(
    person: IPerson) {
    return `${person.firstName}${person.lastName}`
}
let person1 = {
    firstName: "Hazi_anh",
    lastName: "Pro",
    address:"anhdsnds"
}
console.log(getFullName(person1))