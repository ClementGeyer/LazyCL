import React from 'react';
import './LogModal.css'

const LogModal = ({ type, onClose }) => {
  return (
    <div className="modal">
      {type === 'login' && (
        <form>
          <label>
            Email:
            <input type="email" />
          </label>
          <br />
          <label>
            Password:
            <input type="password" />
          </label>
          <br />
          <button type="submit">Log in</button>
        </form>
      )}
      {type === 'signup' && (
        <form>
          <label>
            Email:
            <input type="email" />
          </label>
          <br />
          <label>
            Password:
            <input type="password" />
          </label>
          <br />
          <label>
            Confirm password:
            <input type="password" />
          </label>
          <br />
          <button type="submit">Sign up</button>
        </form>
      )}
      <button onClick={onClose}>Close</button>
    </div>
  );
};

export default LogModal;
