import { useEffect, useState } from 'react'

const StudentForm = ({ onSubmit, initialData }) => {
  const [formData, setFormData] = useState({
    id: null,
    name: '',
    lastname: '',
    email: '',
    courseId: ''
  })

  useEffect(() => {
    if (initialData) {
      setFormData(initialData)
    } else {
      setFormData({
        id: null,
        name: '',
        lastname: '',
        email: '',
        courseId: ''
      })
    }
  }, [initialData])

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData({ ...formData, [name]: value })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    // courseId numérico por si el backend lo espera como Long
    onSubmit({ ...formData, courseId: Number(formData.courseId) })
  }

  return (
    <form className="student-form" onSubmit={handleSubmit}>
      <h2>{formData.id ? 'Editar estudiante' : 'Nuevo estudiante'}</h2>

      <input
        type="text"
        name="name"
        placeholder="Nombre"
        value={formData.name}
        onChange={handleChange}
        required
      />

      <input
        type="text"
        name="lastname"
        placeholder="Apellido"
        value={formData.lastname}
        onChange={handleChange}
        required
      />

      <input
        type="email"
        name="email"
        placeholder="Correo"
        value={formData.email}
        onChange={handleChange}
        required
      />

      <input
        type="number"
        name="courseId"
        placeholder="ID Curso"
        value={formData.courseId}
        onChange={handleChange}
        required
      />

      <button type="submit">
        {formData.id ? 'Actualizar' : 'Guardar'}
      </button>
    </form>
  )
}

export default StudentForm
