export default function StudentCard({ name, department, cgpa }) {
  return (
    <div style={{ margin: "20px", border: "1px solid black", padding: "10px" }}>
      <p>Student Name: {name}</p>
      <p>Department: {department}</p>
      <p>CGPA: {cgpa}</p>
      <p>Status: {cgpa >= 8 ? "Excellent" : "Needs Improvement"}</p>
    </div>
  );
}