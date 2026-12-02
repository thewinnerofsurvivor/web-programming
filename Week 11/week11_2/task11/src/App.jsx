import StudentProfileCard from './StudentProfileCard'

function App() {
  return (
    <div className="directory">
      <h1>Student Directory</h1>

      <div className="card-grid">
        <StudentProfileCard
          name="Ooi Yong Wee"
          studentId="202699472"
          major="Computer Engineering"
          year={3}
          gpa={3.75}
        />

        <StudentProfileCard
          name="Jasper Teo"
          studentId="202699473"
          major="Computer Engineering"
          year={2}
          gpa={3.5}
        />

        <StudentProfileCard
          name="Wong Deng Foong"
          studentId="202699475"
          major="Computer Engineering"
          year={4}
          gpa={3.9}
        />
      </div>
    </div>
  )
}

export default App
