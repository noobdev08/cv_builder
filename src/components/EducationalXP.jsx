import { useState } from 'react'
import '../styles/GeneralInfo.css'

export function EducationalXp({ schoolName, setSchoolName, titleOfStudy, setTitleOfStudy, dateOfStudy, setDateOfStudy, location, setLocation}) {
    const [editing, setEditing] = useState(false);

    if (!editing) {
        return (
            <div className="section-container collapsed">
                <div className="section-header">
                    <h3>Educational Experience</h3>
                    <button type='button' className="edit-btn" onClick={() => setEditing(true)}>
                        Edit
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div className="section-container expanded">
            <h3 className="section-title">Educational Experience</h3>
            <form className="info-form">
                <div className="input-group">
                    <label>School Name</label>
                    <input type="text" placeholder="Input School Name" onChange={(e) => setSchoolName(e.target.value)} value={schoolName} />
                </div>
                <div className="input-group">
                    <label>School Location</label>
                    <input type="text" placeholder="Input School Location" onChange={(e) => setLocation(e.target.value)} value={location} />
                </div>
                <div className="input-group">
                    <label>Title of Study</label>
                    <input type="text" placeholder="Ex. Bsc Chemistry" onChange={(e) => setTitleOfStudy(e.target.value)} value={titleOfStudy} />
                </div>
                <div className="input-group">
                    <label>Date of Study</label>
                    <input type="text" placeholder='Ex. 2021 - 2023' onChange={(e) => setDateOfStudy(e.target.value)} value={dateOfStudy} />
                </div>
                <button type='button' className="save-btn" onClick={() => setEditing(false)}>
                    Save Section
                </button>
            </form>
        </div>
    );
}