import React, { useEffect, useState } from 'react';
import axios from 'axios';

export default function StudentList() {
  const [students, setStudents] = useState<any[]>([]);
  const [selectedStudentId, setSelectedStudentId] = useState<string | null>(null);
  const [marks, setMarks] = useState<any>(null);
  const [fees, setFees] = useState<any>(null);

  // Load all students on page load
  useEffect(() => {
    axios.get('http://localhost:5000/api/students')
      .then(res => setStudents(res.data))
      .catch(err => console.error("Failed to load students", err));
  }, []);

  // Fetch marks and fees for selected student
  const fetchMarksAndFees = async (studentId: string) => {
    try {
      setSelectedStudentId(studentId); // Mark as selected
      const [marksRes, feesRes] = await Promise.all([
        axios.get(`http://localhost:5000/api/marks/${studentId}`),
        axios.get(`http://localhost:5000/api/fees/${studentId}`)
      ]);
      setMarks(marksRes.data);
      setFees(feesRes.data);
    } catch (err) {
      console.error("Error fetching marks or fees", err);
      setMarks(null);
      setFees(null);
    }
  };

  return (
    <div>
      <h2>Student List</h2>
      <ul>
        {students.map((student: any) => (
          <li key={student._id}>
            <button onClick={() => fetchMarksAndFees(student._id)}>
              {student.name} - {student.course}
            </button>
          </li>
        ))}
      </ul>

      {selectedStudentId && (
        <div style={{ marginTop: '20px' }}>
          <h3>Student Details</h3>

          {marks ? (
            <div>
              <h4>Marks</h4>
              <p>Internal: {marks.internal}</p>
              <p>External: {marks.external}</p>
            </div>
          ) : (
            <p>No marks data available.</p>
          )}

          {fees ? (
            <div>
              <h4>Fees</h4>
              <p>Total: ₹{fees.total}</p>
              <p>Paid: ₹{fees.paid}</p>
            </div>
          ) : (
            <p>No fees data available.</p>
          )}
        </div>
      )}
    </div>
  );
}
