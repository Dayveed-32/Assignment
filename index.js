let students = [
  { name: "Alice Johnson", age: 20 },
  { name: "Bob Smith", age: 18 },
  { name: "Charlie Brown", age: 22 },
  { name: "Diana Prince", age: 19 },
  { name: "Edward Wilson", age: 21 },
  { name: "Fiona Davis", age: 17 },
  { name: "George Miller", age: 23 },
  { name: "Hannah Taylor", age: 20 },
  { name: "Ian Thompson", age: 19 },
  { name: "Julia Anderson", age: 18 }
];

console.log("Original list of students:");
students.forEach((student, index) => {
  console.log(`${index + 1}. ${student.name} - Age: ${student.age}`);
});


students.sort((a, b) => a.age - b.age);

console.log("\n--- Students sorted by age (ascending order) ---");
students.forEach((student, index) => {
  console.log(`${index + 1}. ${student.name} - Age: ${student.age}`);
});


console.log("\n--- Student names displayed in reverse order ---");
students.forEach((student, index) => {

  let reversedName = student.name.split('').reverse().join('');
  console.log(`${index + 1}. Original: ${student.name} | Reversed: ${reversedName} - Age: ${student.age}`);
});

console.log("\n--- Complete list in reverse order (youngest to oldest becomes oldest to youngest) ---");
let reversedStudentList = [...students].reverse();
reversedStudentList.forEach((student, index) => {
  console.log(`${index + 1}. ${student.name} - Age: ${student.age}`);
});