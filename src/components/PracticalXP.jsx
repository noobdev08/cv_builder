import { useState } from 'react'
import '../styles/GeneralInfo.css'

export function PracticalExperience({ companyName, setCompanyName, positionTitle, setPositionTitle, responsibility, setResponsibility, startDate, setStartDate, endDate, setEndDate }) {
    const [editing, setEditing] = useState(false);

    if (!editing) {
        return (
            <div className="section-container collapsed">
                <div className="section-header">
                    <h3>Practical Experience</h3>
                    <button type='button' className="edit-btn" onClick={() => setEditing(true)}>
                        Edit
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div className="section-container expanded">
            <h3 className="section-title">Practical Experience</h3>
            <form className="info-form">
                <div className="input-group">
                    <label>Company Name</label>
                    <input type="text" placeholder="Input Company Name" onChange={(e) => setCompanyName(e.target.value)} value={companyName} />
                </div>
                <div className="input-group">
                    <label>Position Title</label>
                    <input type="text" placeholder="Input Title" onChange={(e) => setPositionTitle(e.target.value)} value={positionTitle} />
                </div>
                <div className="input-group">
                    <label>Responsibilities</label>
                    <textarea placeholder="Ex. Worked on LLM's" onChange={(e) => setResponsibility(e.target.value)} value={responsibility} />
                </div> 
                <div className="input-group">
                    <label>Start Date</label>
                    <input type="date" onChange={(e) => setStartDate(e.target.value)} value={startDate} />
                </div>
                <div className="input-group">
                    <label>End Date</label>
                    <input type="date" onChange={(e) => setEndDate(e.target.value)} value={endDate} />
                </div>
                <button type='button' className="save-btn" onClick={() => setEditing(false)}>
                    Save Section
                </button>
            </form>
        </div>
    );
}