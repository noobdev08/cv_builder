import './App.css'
import { useState } from 'react';
import { GeneralInfo } from './components/GeneralInfo';
import { EducationalXp } from './components/EducationalXP';
import { PracticalExperience } from './components/PracticalXP';
import { Header } from './components/Header';

const formatDate = (dateStr) => {
  if (!dateStr) return "";
  const date = new Date(dateStr);
  return date.toLocaleDateString('en-US', { month: 'short', year: 'numeric' });
};

function App() {
  const [name, setName] = useState('');
  const [number, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [schoolName, setSchoolName] = useState('');
  const [titleOfStudy, setTitleOfStudy] = useState('');
  const [dateOfStudy, setDateOfStudy] = useState('');
  const [location, setLocation] = useState('');
  const [companyName, setCompanyName] = useState('');
  const [positionTitle, setPositionTitle] = useState('');
  const [responsibility, setResponsibility] = useState('');
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');

  const handleFillSample = () => {
    setName('John Doe');
    setPhone('+1 555 123 4567');
    setEmail('johndoe@gmail.com');
    setSchoolName('University of Lagos');
    setLocation('Lagos, Nigeria');
    setTitleOfStudy('B.Sc. Computer Science');
    setDateOfStudy('2019 - 2023');
    setCompanyName('Tech Innovators Inc.');
    setPositionTitle('Full Stack Developer');
    setResponsibility('Developed responsive web applications using React and Node.js. Integrated AI models for data processing.');
    setStartDate('2022-01-15');
    setEndDate('2024-05-30');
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
          <PracticalExperience
            companyName={companyName} setCompanyName={setCompanyName}
            positionTitle={positionTitle} setPositionTitle={setPositionTitle}
            responsibility={responsibility} setResponsibility={setResponsibility}
            startDate={startDate} setStartDate={setStartDate}
            endDate={endDate} setEndDate={setEndDate}
          />
        </section>

        <section className="preview-container">
          <div className="cv-paper">
            {/* Header */}
            <h1 className="cv-name">{name || "YOUR NAME"}</h1>
            <div className="cv-contact">
              <span>{email || "email@example.com"}</span> | <span>{number || "+234 000 000"}</span>
            </div>

            {/* Education Section */}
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

            {/* Practical Experience Section - NOW SEPARATE */}
            <div className="cv-section">
              <h2 className="cv-section-title">Practical Experience</h2>
              <hr />
              <div className="cv-experience-item">
                <div className="cv-row">
                  <strong className="company-name">{companyName || "Tech Company Inc."}</strong>
                  <span className="date">
                    {startDate ? `${formatDate(startDate)} — ` : ""}{endDate ? formatDate(endDate) : "Present"}
                  </span>
                </div>
                <div className="cv-row">
                  <span className="job-title" style={{ fontStyle: 'italic' }}>
                    {positionTitle || "Software Engineer"}
                  </span>
                </div>
                <div className="cv-description">
                  <ul>
                    <li>{responsibility || "Describe your key achievements and responsibilities here..."}</li>
                  </ul>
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