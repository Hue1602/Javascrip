console.log("Video 23")

const fullName = "Phung Thi Hue"
const birthYear = 2005
const isStudent = false

const today = new Date()
const currentYear = today.getFullYear()

const age = currentYear - birthYear;


console.log(`
Tên: ${fullName}
Tuổi: ${age}
Sinh Viên: ${isStudent}
    `)
