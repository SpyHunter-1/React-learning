import React, { useState } from "react";
import "./Studentform.css";

function Employeeform() {
    const [data, setData] = useState({
        name: "",
        email: "",
        address: "",
        gender: "",
        department: "",
        designation: "",
        salary: "",
    });

    const [saveData, setSaveData] = useState(null);

    const handleChange = (e) => {
        const { name, value } = e.target;

        setData((prev) => ({
            ...prev,
            [name]: value,
        }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        setSaveData({ ...data });
    };

    return (
        <div className="page-container">
            <div className="form-card">
                <div className="form-header">
                    <div className="form-icon">👨‍💼</div>
                    <h1>Employee Registration</h1>
                    <p>Please fill in your employee details below</p>
                </div>

                <form onSubmit={handleSubmit}>
                    <div className="form-group">
                        <label>Full Name</label>
                        <input
                            type="text"
                            name="name"
                            placeholder="Enter employee name"
                            value={data.name}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <div className="form-group">
                        <label>Email Address</label>
                        <input
                            type="email"
                            name="email"
                            placeholder="Enter employee email"
                            value={data.email}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <div className="form-group">
                        <label>Address</label>
                        <input
                            type="text"
                            name="address"
                            placeholder="Enter employee address"
                            value={data.address}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <div className="form-group">
                        <label>Gender</label>

                        <div className="radio-group">
                            <label className="radio-option">
                                <input
                                    type="radio"
                                    name="gender"
                                    value="male"
                                    checked={data.gender === "male"}
                                    onChange={handleChange}
                                    required
                                />
                                Male
                            </label>

                            <label className="radio-option">
                                <input
                                    type="radio"
                                    name="gender"
                                    value="female"
                                    checked={data.gender === "female"}
                                    onChange={handleChange}
                                    required
                                />
                                Female
                            </label>
                        </div>
                    </div>

                    <div className="form-group">
                        <label>Department</label>

                        <select
                            name="department"
                            value={data.department}
                            onChange={handleChange}
                            required
                        >
                            <option value="">Choose department</option>
                            <option value="IT">IT</option>
                            <option value="HR">HR</option>
                            <option value="Finance">Finance</option>
                            <option value="Marketing">Marketing</option>
                            <option value="Sales">Sales</option>
                        </select>
                    </div>

                    <div className="form-group">
                        <label>Designation</label>

                        <input
                            type="text"
                            name="designation"
                            placeholder="Enter your designation"
                            value={data.designation}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <div className="form-group">
                        <label>Monthly Salary</label>

                        <input
                            type="number"
                            name="salary"
                            placeholder="Enter monthly salary"
                            value={data.salary}
                            onChange={handleChange}
                            min="0"
                            required
                        />
                    </div>

                    <button type="submit" className="submit-btn">
                        Submit Registration →
                    </button>
                </form>

                {saveData && (
                    <div className="result-card">
                        <h2>✓ Employee Registered Successfully!</h2>

                        <div className="result-item">
                            <strong>Name</strong>
                            <span>{saveData.name}</span>
                        </div>

                        <div className="result-item">
                            <strong>Email</strong>
                            <span>{saveData.email}</span>
                        </div>

                        <div className="result-item">
                            <strong>Address</strong>
                            <span>{saveData.address}</span>
                        </div>

                        <div className="result-item">
                            <strong>Gender</strong>
                            <span>{saveData.gender}</span>
                        </div>

                        <div className="result-item">
                            <strong>Department</strong>
                            <span>{saveData.department}</span>
                        </div>

                        <div className="result-item">
                            <strong>Designation</strong>
                            <span>{saveData.designation}</span>
                        </div>

                        <div className="result-item">
                            <strong>Monthly Salary</strong>
                            <span>{saveData.salary}</span>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}

export default EmployeeForm;