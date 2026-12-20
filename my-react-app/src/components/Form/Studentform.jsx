import React from 'react'

const Studentform = () => {
    return (
        <div>
            <h1>Student Form</h1>
            Name: <br />
            <input type="text" name="name" />
            <br />
            Address: <br />
            <input type="text" name="address" />
            <br />
            Gender: <br />
            <input type="checkbox" name="gender" value="Male" />
            <label>Male</label>
            <input type="checkbox" name="gender" value="Male" />
            <label>Female</label>
            <br />
            Course: <br />
            <select name="course">
                <option value="Computer Science">Computer Science</option>
                <option value="Mathematics">Mathematics</option>
                <option value="Physics">Physics</option>
            </select>
            <br />
            <button type='submit'>Submit</button>
        </div>
    )
}

export default Studentform