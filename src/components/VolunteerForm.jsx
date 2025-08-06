import React, { useState } from 'react';

function VolunteerForm() {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        interest: '',
        availability: [],
    });

    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;

        if (type === 'checkbox') {
            setFormData((prevData) => ({
                ...prevData,
                availability: checked
                    ? [...prevData.availability, value]
                    : prevData.availability.filter((day) => day !== value),
            }));
        } else {
            setFormData((prevData) => ({
                ...prevData,
                [name]: value,
            }));
        }
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log(formData);
        alert("Thank you for showing interest! We'll contact you soon.");
    };

    return (
        <div className='p-15 bg-gradient-to-r from-yellow-300 to-yellow-100'>
            <div className="max-w-xl mx-auto my-10 p-6 bg-white rounded-lg shadow">
                <h2 className="text-2xl font-bold mb-4 text-center">Volunteer Form</h2>
                <form onSubmit={handleSubmit} className="space-y-4">
                    <label className='font-semibold my-5'>Full Name:</label>
                    <input
                        type="text"
                        name="name"
                        placeholder="Full Name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        className="w-full p-2 border border-gray-300 rounded"
                    />
                    <label className='font-semibold my-5'>Email:</label>
                    <input
                        type="email"
                        name="email"
                        placeholder="Email Address"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        className="w-full p-2 border border-gray-300 rounded"
                    />
                    <label className='font-semibold my-5'>Mobile No:</label>
                    <input
                        type="tel"
                        name="phone"
                        placeholder="Mobile Number"
                        value={formData.phone}
                        onChange={handleChange}
                        required
                        className="w-full p-2 border border-gray-300 rounded"
                    />

                    <select
                        name="interest"
                        value={formData.interest}
                        onChange={handleChange}
                        required
                        className="w-full p-2 border border-gray-300 rounded"
                    >
                        <option value="">Select Area of Interest</option>
                        <option value="Teaching">Teaching</option>
                        <option value="Event Management">Event Management</option>
                        <option value="Fundraising">Fundraising</option>
                        <option value="Technical Support">Technical Support</option>
                    </select>

                    <fieldset>
                        <legend className="mb-2 font-semibold">Availability:</legend>
                        <div className="flex gap-6 flex-wrap mx-10 justify-center">
                            {['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'].map((day) => (
                                <label key={day} className="flex items-center gap-1">
                                    <input
                                        type="checkbox"
                                        value={day}
                                        checked={formData.availability.includes(day)}
                                        onChange={handleChange}
                                    />
                                    {day}
                                </label>
                            ))}
                        </div>
                    </fieldset>

                    <button
                        type="submit"
                        className="bg-yellow-300  px-4 py-2 rounded hover:bg-yellow-400 w-full"
                    >
                        Submit
                    </button>
                </form>
            </div>
        </div>

    );
}

export default VolunteerForm;
