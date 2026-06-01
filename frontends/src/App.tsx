import React from 'react';
import logo from './logo.svg';
import './App.css';
import UserComponet from './UserComponet';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { ConfirmationProvider } from './context/ConfirmationContext';
import ConfirmationDialog from './components/ConfirmationDialog';

function App() {
  return (
    <ConfirmationProvider>
      <div className="App">
        <ToastContainer />
        <ConfirmationDialog />
        {/* <header className="App-header">
        <img src={logo} className="App-logo" alt="logo" />
        <p>
          Edit <code>src/App.tsx</code> and save to reload.
        </p>
        <a
          className="App-link"
          href="https://reactjs.org"
          target="_blank"
          rel="noopener noreferrer"
        >
          Learn React
        </a>
      </header> */}
        <UserComponet />
      </div>
    </ConfirmationProvider>
  );
}

export default App;
