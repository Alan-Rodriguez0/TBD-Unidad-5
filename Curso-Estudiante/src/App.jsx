import { useEffect, useState } from 'react'
import StudentForm from './components/Students/StudentForm'
import StudentList from './components/Students/StudentList'
import './App.css'
import {
  getStudents,
  createStudent,
  updateStudent as apiUpdateStudent,
  deleteStudent as apiDeleteStudent
} from './services/studentApi'

function App() {
  const [students, setStudents] = useState([])
  const [editingStudent, setEditingStudent] = useState(null)
  const [searchTerm, setSearchTerm] = useState('')

  // Cargar estudiantes desde el backend al iniciar
  useEffect(() => {
    getStudents()
    .then((data) => {
      console.log('Estudiantes desde backend:', data)
      setStudents(data)
    })
    .catch((err) => console.error('Error cargando estudiantes', err))
  }, [])

  // Crear estudiante (POST)
  const addStudent = async (student) => {
    try {
      await createStudent(student)
      const data = await getStudents()
      setStudents(data)
    } catch (err) {
      console.error('Error creando estudiante', err)
    }
  }

  // Actualizar estudiante (PUT)
  const updateStudent = async (student) => {
    try {
      await apiUpdateStudent(student.id, student)
      const data = await getStudents()
      setStudents(data)
      setEditingStudent(null)
    } catch (err) {
      console.error('Error actualizando estudiante', err)
    }
  }

  // Eliminar estudiante (DELETE)
  const deleteStudent = async (id) => {
    try {
      await apiDeleteStudent(id)
      setStudents(students.filter((s) => s.id !== id))
    } catch (err) {
      console.error('Error eliminando estudiante', err)
    }
  }

  const filteredStudents = students.filter((s) =>
    (s.name + ' ' + s.lastname).toLowerCase().includes(searchTerm.toLowerCase())
  )

  return (
    <div className="app-root">
      <div className="phone-frame">
        <div className="phone-header">
          <h1>Estudiantes</h1>
        </div>

        <div className="phone-content">
          <StudentForm
            onSubmit={editingStudent ? updateStudent : addStudent}
            initialData={editingStudent}
          />

          <input
            type="text"
            placeholder="Buscar estudiante..."
            className="search-input"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />

          <StudentList
            students={filteredStudents}
            onEdit={setEditingStudent}
            onDelete={deleteStudent}
          />
        </div>
      </div>
    </div>
  )
}

export default App
