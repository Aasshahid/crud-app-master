import React, { useState } from 'react';
import Swal from 'sweetalert2';
import Lightning from '../../Lightning';

const Signup = ({ setShowLogin }) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  const handleSignup = e => {
    e.preventDefault();

    if (password !== confirmPassword) {
      Swal.fire({
        timer: 1500,
        showConfirmButton: false,
        willOpen: () => {
          Swal.showLoading();
        },
        willClose: () => {
          Swal.fire({
            icon: 'error',
            title: 'Error!',
            text: 'Passwords do not match.',
            showConfirmButton: true,
          });
        },
      });
    } else {
      const user = { name, email, password };
      localStorage.setItem('user', JSON.stringify(user));

      Swal.fire({
        timer: 1500,
        showConfirmButton: false,
        willOpen: () => {
          Swal.showLoading();
        },
        willClose: () => {
          setShowLogin(true);

          Swal.fire({
            icon: 'success',
            title: 'Successfully signed up!',
            text: 'Please log in to continue.',
            showConfirmButton: false,
            timer: 1500,
          });
        },
      });
    }
  };

  return (
    <div className="signup-background">
      <Lightning />
      <div className="small-container">
        <form onSubmit={handleSignup}>
          <h1>Signup</h1>
          <label htmlFor="name">Full Name</label>
          <input
            id="name"
            type="text"
            name="name"
            placeholder="Enter your full name"
            value={name}
            onChange={e => setName(e.target.value)}
          />
          <label htmlFor="email">Email</label>
          <input
            id="email"
            type="email"
            name="email"
            placeholder="Enter your email"
            value={email}
            onChange={e => setEmail(e.target.value)}
          />
          <label htmlFor="password">Password</label>
          <input
            id="password"
            type="password"
            name="password"
            placeholder="Enter your password"
            value={password}
            onChange={e => setPassword(e.target.value)}
          />
          <label htmlFor="confirmPassword">Confirm Password</label>
          <input
            id="confirmPassword"
            type="password"
            name="confirmPassword"
            placeholder="Confirm your password"
            value={confirmPassword}
            onChange={e => setConfirmPassword(e.target.value)}
          />
          <input style={{ marginTop: '12px' }} type="submit" value="Sign Up" />
        </form>
      </div>
    </div>
  );
};

export default Signup;
