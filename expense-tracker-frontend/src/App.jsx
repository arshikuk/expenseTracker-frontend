import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'

import { useMsal, AuthenticatedTemplate, UnauthenticatedTemplate } from "@azure/msal-react";
import { loginRequest } from "./authConfig";

function App() {
  const [count, setCount] = useState(0)
  const { instance } = useMsal();

  const handleLogin = () => {
    // This opens the Microsoft Login popup
    instance.loginPopup(loginRequest).catch((e) => console.error(e));
  };

  return (
    <>
    <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center p-4">
      {/* LOGGED OUT VIEW */}
      <UnauthenticatedTemplate>
        <div className="bg-white p-8 rounded-2xl shadow-xl text-center max-w-sm">
          <h1 className="text-2xl font-bold mb-4">AI Finance Tracker</h1>
          <p className="text-gray-600 mb-6">Securely track your expenses using AI.</p>
          <button 
            onClick={handleLogin}
            className="w-full bg-blue-600 text-white font-semibold py-3 rounded-lg hover:bg-blue-700 transition"
          >
            Login with Microsoft
          </button>
        </div>
      </UnauthenticatedTemplate>

      {/* LOGGED IN VIEW */}
      <AuthenticatedTemplate>
        <div className="w-full max-w-4xl bg-white p-6 rounded-xl shadow-md">
          <div className="flex justify-between items-center border-b pb-4 mb-4">
            <h2 className="text-xl font-bold">Your AI Dashboard</h2>
            <button 
              onClick={() => instance.logoutPopup()}
              className="text-sm text-red-500 hover:underline"
            >
              Sign Out
            </button>
          </div>
          <p>Welcome! You can now start categorizing transactions.</p>
          {/* Your AI Transaction component will go here later */}
        </div>
         <div className='flex-col justify-between bg-red border items-center'>
      <div>
        <a href="https://vite.dev" target="_blank">
          <img src={viteLogo} className="logo" alt="Vite logo" />
        </a>
        <a href="https://react.dev" target="_blank">
          <img src={reactLogo} className="logo react" alt="React logo" />
        </a>
      </div>
      <h1>Vite + React</h1>
      <div className="card">
        <button onClick={() => setCount((count) => count + 1)}>
          count is {count}
        </button>
        <p>
          Edit <code>src/App.jsx</code> and save to test HMR
        </p>
      </div>
      <p className="read-the-docs">
        Click on the Vite and React logos to learn more
      </p>
      </div>
      </AuthenticatedTemplate>
    </div>
    </>
  )
}

export default App
