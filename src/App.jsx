import './App.css'
import { useState } from 'react';
import { GeneralInfo } from './components/GeneralInfo';
import { EducationalXp } from './components/EducationalXP';
import { Header } from './components/Header';

function App() {
  const [name, setName] = useState('');
  const [number, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [schoolName, setSchoolName] = useState('');
  const [titleOfStudy, setTitleOfStudy] = useState('');
  const [dateOfStudy, setDateOfStudy] = useState('');
  const [location, setLocation] = useState('');

  const handleFillSample = () => {
    setName('John Doe');
    setPhone('+1 555 123 4567');
    setEmail('johndoe@gmail.com');
    setSchoolName('University of Lagos');
    setLocation('Lagos, Nigeria');
    setTitleOfStudy('B.Sc. Computer Science');
    setDateOfStudy('2019 - 2023');
  };


  return (
    <div className="app-wrapper">
      <Header fillData={handleFillSample} />
      <main className="content-container">
        <section className="editor">
          <GeneralInfo
            name={name} setName={setName}
            number={number} setPhone={setPhone}
            email={email} setEmail={setEmail}
          />
          <EducationalXp
            schoolName={schoolName} setSchoolName={setSchoolName}
            titleOfStudy={titleOfStudy} setTitleOfStudy={setTitleOfStudy}
            dateOfStudy={dateOfStudy} setDateOfStudy={setDateOfStudy}
            location={location} setLocation={setLocation}
          />
        </section>

        <section className="preview-container">
          <div className="cv-paper">
            <h1 className="cv-name">{name || "YOUR NAME"}</h1>
            <div className="cv-contact">
              <span>{email || "email@example.com"}</span> | <span>{number || "+234 000 000"}</span>
            </div>

            <div className="cv-section">
              <h2 className="cv-section-title">Education</h2>
              <hr />
              <div className="cv-education-item">

                <div className="cv-row">
                  <strong className="school-name">{schoolName || "University Name"}</strong>
                  <span className="location">{location || "City, Country"}</span>
                </div>

                <div className="cv-row">
                  <span className="degree-title">{titleOfStudy || "Degree / Major"}</span>
                  <span className="date">{dateOfStudy || "2020 - 2024"}</span>
                </div>

              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}

export default App;