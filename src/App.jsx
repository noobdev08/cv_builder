import './App.css'
import { useState } from 'react';
import { GeneralInfo } from '../src/components/GeneralInfo'; 
import { Header } from './components/Header';

function App() {
  const [name, setName] = useState('');
  const [number, setPhone] = useState('');
  const [email, setEmail] = useState('');

  return (
    <div className="app-wrapper">
      <Header />
      <main className="content-container">
        <section className="editor">
          <GeneralInfo
            name={name} setName={setName}
            number={number} setPhone={setPhone}
            email={email} setEmail={setEmail}
          />
        </section>

        <section className="preview-container">
          <div className="cv-paper">
            <h1 className="cv-name">{name || "Your Name"}</h1>
            <div className="cv-contact">
              <span>{email || "Your Email"} | {number || "Your Phone Number"}</span>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}

export default App;