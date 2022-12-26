import React, { useState } from 'react';
import LogModal from '../LogModal/LogModal';

const LogButtons = () => {
  const [modalType, setModalType] = useState(null);

  const openModal = (type) => {
    setModalType(type);
  };

  const closeModal = () => {
    setModalType(null);
  };

  return (
    <div>
      <button onClick={() => openModal('login')}>Log in</button>
      <button onClick={() => openModal('signup')}>Sign up</button>
      {modalType && (
        <LogModal type={modalType} onClose={closeModal} />
      )}
    </div>
  );
};

export default LogButtons;
