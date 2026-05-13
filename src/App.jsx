import { useState } from "react";

const students = [
  { id: 1, name: "Aarav", subject: "Math", grade: 78 },
  { id: 2, name: "Diya", subject: "Science", grade: 55 },
  { id: 3, name: "Rohan", subject: "English", grade: 62 },
  { id: 4, name: "Meera", subject: "History", grade: 48 },
  { id: 5, name: "Kiran", subject: "Physics", grade: 85 },
  { id: 6, name: "Sneha", subject: "Chemistry", grade: 59 }
];

function StudentCard({student}){
  const passed = student.grade > 60
  return(
    <div style={{border: passed ? "2px solid green" : "2px solid red" , backgroundColor:passed?"lightgreen":"lightred",color:"black"}}>
      <h1>{student.name}</h1>
      <p> Subject: {student.subject}</p>
      <p>Grade: {student.grade}</p>
                                                                               
    </div>
  )

}

export default function App(){
  console.log(students)
  const total = students.reduce((acc, curr) => acc + curr.grade, 0);
  const average = total / students.length;
  const[filter, setFilter] = useState("all")
  
  console.log(average);
  const filteredStudents = students.filter((student) => {
    if (filter === "passed") return student.grade > 60;
    if (filter === "failed") return student.grade <= 60;
    return true; // "all"
  });
  return(
    <div>
<button
  onClick={() => setFilter("all")}
  style={{
    backgroundColor: filter === "all" ? "blue" : "lightgray",
    color: filter === "all" ? "white" : "black"
  }}
>
  All
</button>

<button
  onClick={() => setFilter("passed")}
  style={{
    backgroundColor: filter === "passed" ? "green" : "lightgray",
    color: filter === "passed" ? "white" : "black"
  }}
>
  Passed
</button>

<button
  onClick={() => setFilter("failed")}
  style={{
    backgroundColor: filter === "failed" ? "red" : "lightgray",
    color: filter === "failed" ? "white" : "black"
  }}
>
  Failed
</button>
      {filteredStudents.map(student => (
        <StudentCard key={student.id} student={student} />
      ))}


      <p>class Average: = {average.toFixed(1)}</p>
    </div>
  )
  

}