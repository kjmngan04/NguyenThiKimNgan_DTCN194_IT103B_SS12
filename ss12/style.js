let students = [
  { id: 1, name: "Nguyễn Văn A", score: 8.5, gender: "Nam" },
  { id: 2, name: "Trần Thị B", score: 4.2, gender: "Nữ" },
  { id: 3, name: "Lê Văn C", score: 9.0, gender: "Nam" },
  { id: 4, name: "Phạm Thị D", score: 5.5, gender: "Nữ" },
  { id: 5, name: "Hoàng Văn E", score: 3.8, gender: "Nam" }
];

function sapXep(studentList) {
  return studentList.filter(student => student.gender === "Nữ") 
}

console.log("Danh sách nữ sinh (giảm dần theo điểm):");
console.log(sapXep(students));

function danhSach(studentList) {
  return studentList
    .filter(student => student.score >= 5.0) 
    .map(student => student.name); 
}

console.log("Danh sách sinh viên đạt yêu cầu:");
console.log(danhSach(students));

function diemTrungBinh(studentList) {
  const maleStudents = studentList.filter(student => student.gender === "Nam");

  const totalScore = maleStudents.reduce(
    (sum, student) => sum + student.score,
    0
  );

  return maleStudents.length > 0
    ? (totalScore / maleStudents.length).toFixed(1): 0;
}

console.log("Điểm trung bình sinh viên nam:");
console.log(getAverageScoreMale(students));