// /* eslint-disable react-hooks/exhaustive-deps */
// import { useEffect } from 'react';
// import { useDispatch } from 'react-redux';
// import { logout } from '../../store/authSlice';
// import { useNavigate } from 'react-router-dom';

// export default function Profile() {
//   const dispatch = useDispatch();
//   const navigate = useNavigate();
//   const user = JSON.parse(localStorage.getItem('user'));
//   const token = localStorage.getItem('token');

//   useEffect(() => {
//     if (!token) navigate('/');
//   }, []);

//   const handleLogout = () => {
//     localStorage.removeItem('user');
//     localStorage.removeItem('token');
//     dispatch(logout());
//     navigate('/');
//   };

//   return (
//     <div>
//       <h2>Profile</h2>
//       {user && (
//         <div>
//           <p>Name: {user.name}</p>
//           <p>Email: {user.email}</p>
//         </div>
//       )}
//       <button onClick={handleLogout}>Logout</button>
//     </div>
//   );
// }


import { useEffect, useState } from 'react';
import { useDispatch } from 'react-redux';
import { logout } from '../../store/authSlice';
import { useNavigate } from 'react-router-dom';

export default function Profile() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const token = localStorage.getItem('token');

  useEffect(() => {
    if (!token) {
      navigate('/');
    } else {
      const storedUser = JSON.parse(localStorage.getItem('user'));
      setUser(storedUser);
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('user');
    localStorage.removeItem('token');
    dispatch(logout());
    navigate('/');
  };

  return (
    <div className='profile-container'>
      <h2 className='profile-heading'>Profile</h2>
      {user && (
        <div className='profile-details'>
          <p><strong>Full Name:</strong> {user.fullName}</p>
          <p><strong>Email:</strong> {user.email}</p>
          <p><strong>Password:</strong> {user.password}</p>
        </div>
      )}
      <button className='profile-button' onClick={handleLogout}>Logout</button>
    </div>
  );
}
