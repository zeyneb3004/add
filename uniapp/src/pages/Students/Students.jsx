import './Students.css';
import { useDispatch, useSelector } from 'react-redux';
import { getStudents } from '../../features/Students/StudentsApi';
import { useEffect } from 'react';

const Students = () => {
  const dispatch = useDispatch();
  const allStudents = useSelector((state) => state.students.students?.data || []);
  const isLoading = useSelector((state) => state.students.isLoading);

  useEffect(() => {
    dispatch(getStudents());
  }, [dispatch]);

  return (
    <div>
      <h2>Students</h2>
      {
        isLoading ? (
          <p>Loading...</p>
        ) : allStudents.length > 0 ? (
          <ul>
            {allStudents.map((student) => (
              <li key={student.id}>
                {student.name} - {student.email} - {student.phone}
                {/* <button onClick={() => dispatch(removeStudents(student.id))}>Remove</button> */}
              </li>
            ))}
          </ul>
        ) : (
          <p>No students found.</p>
        )
      }
    </div>
  );
};

export default Students;
