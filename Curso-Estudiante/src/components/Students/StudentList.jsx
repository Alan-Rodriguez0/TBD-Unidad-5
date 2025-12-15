const StudentList = ({ students, onEdit, onDelete }) => {
  if (students.length === 0) {
    return <p className="empty-text">No hay estudiantes</p>
  }

  return (
    <div className="student-list">
      {students.map((s) => (
        <div key={s.id} className="student-card">
          <div className="student-info">
            <h3>{s.name} {s.lastname}</h3>
            <p>{s.email}</p>
            <p className="career">Curso ID: {s.courseId}</p>
          </div>
          <div className="student-actions">
            <button onClick={() => onEdit(s)}>Editar</button>
            <button className="danger" onClick={() => onDelete(s.id)}>
              Eliminar
            </button>
          </div>
        </div>
      ))}
    </div>
  )
}

export default StudentList
