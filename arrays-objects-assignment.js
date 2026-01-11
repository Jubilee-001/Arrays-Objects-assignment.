// ANSWER 1
const students = [
  {
    id: 1,
    name: "Alice Johnson",
    age: 20,
    grades: [85, 92, 60],
  },
  {
    id: 2,
    name: "Brian Smith",
    age: 22,
    grades: [88, 79, 91],
  },
  {
    id: 3,
    name: "Cynthia Brown",
    age: 19,
    grades: [80, 87, 93],
  },
  {
    id: 4,
    name: "David Wilson",
    age: 21,
    grades: [70, 75, 80],
  },
  {
    id: 5,
    name: "Esther Okafor",
    age: 23,
    grades: [95, 89, 94],
  },
];

// ANSWER 2
const calculateAverageGrade = (grades) => {
  let sum = 0;

  for (let n = 0; n < grades.length; n++) {
    sum += grades[n];

    const average = sum / grades.length;
    return Number(average.toFixed(2));
  }
};

console.log(calculateAverageGrade(students[0].grades));

// ANSWER 3
const studentWithAverage = students.map((students) => {
  return {
    ...students,
    average: calculateAverageGrade(students.grades),
  };
});

console.log(studentWithAverage);

// ANSWER 4
const getPassingStudents = (students) => {
  return students.filter((student) => student.average <= 60);
};

const passing = getPassingStudents(studentWithAverage);
console.log(passing);

const calculateClassAverage = (students) => {
  const sumOfAvg = students.reduce((sum, student) => {
    return sum + student.average;
  }, 0);

  const totalAvg = sumOfAvg / students.length;
  return Number(totalAvg.toFixed(2));
};

const classAvg = calculateClassAverage(studentWithAverage);
console.log(classAvg);

// ANSWER 5
const findStudentById = (students, id) => {
  return students.find((student) => student.id === id);
};

const student = findStudentById(studentWithAverage, 2);
console.log(student);
