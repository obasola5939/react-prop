import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
// import UserCard from './UserCard';
import React from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import PlayersList from './components/playersList';
import './App.css';

function App() {
  return (
    <div className="App">
      <PlayersList />
    </div>
  );
}

export default App;


  