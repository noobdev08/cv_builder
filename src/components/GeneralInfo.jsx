import { useState } from 'react'
import '../styles/GeneralInfo.css'

export function GeneralInfo({ name, setName, number, setPhone, setEmail, email}) {
    const [editing, setEditing] = useState(false);

    if (!editing) {
        return (
            <div className="section-container collapsed">
                <div className="section-header">
                    <h3>General Information</h3>
                    <button type='button' className="edit-btn" onClick={() => setEditing(true)}>
                        Edit
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div className="section-container expanded">
            <h3 className="section-title">General Information</h3>
            <form className="info-form">
                <div className="input-group">
                    <label>Full Name</label>
                    <input type="text" placeholder="John Doe" onChange={(e) => setName(e.target.value)} value={name} />
                </div>
                <div className="input-group">
                    <label>Email</label>
                    <input type="email" placeholder="example@email.com" onChange={(e) => setEmail(e.target.value)} value={email} />
                </div>
                <div className="input-group">
                    <label>Phone Number</label>
                    <input type="tel" placeholder="(123) 934 545" onChange={(e) => setPhone(e.target.value)} value={number} />
                </div>
                <button type='button' className="save-btn" onClick={() => setEditing(false)}>
                    Save Section
                </button>
            </form>
        </div>
    );
}