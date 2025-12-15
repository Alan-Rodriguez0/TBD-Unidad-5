const API_BASE = 'http://localhost:8090/api/student'

export async function getStudents() {
  const res = await fetch(`${API_BASE}/all`)
  if (!res.ok) throw new Error('Error al obtener estudiantes')
  return await res.json()
}

export async function createStudent(student) {
  const res = await fetch(`${API_BASE}/create`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(student)
  })
  if (!res.ok) throw new Error('Error al crear estudiante')
}

export async function updateStudent(id, student) {
  const res = await fetch(`${API_BASE}/update/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(student)
  })
  if (!res.ok) throw new Error('Error al actualizar estudiante')
  return await res.json()
}

export async function deleteStudent(id) {
  const res = await fetch(`${API_BASE}/delete/${id}`, {
    method: 'DELETE'
  })
  if (!res.ok && res.status !== 204) throw new Error('Error al eliminar estudiante')
}
