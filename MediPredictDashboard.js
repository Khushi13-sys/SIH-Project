
import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './MediPredictDashboard.css';

const MediPredictDashboard = () => {
    const submitAppointment = async () => {
  if (!selectedDoctor) return alert("Select a doctor first");

  const { name, age, symptoms, date, time } = appointmentForm;
  if (!name || !age || !symptoms || !date || !time) 
      return alert("All fields are required!");

  try {
    const res = await axios.post("http://localhost:5000/api/book-appointment", {
      doctorId: selectedDoctor.id,
      name,
      age,
      symptoms,
      date,
      time
    });

    setSuccessMsg(res.data.message); // show "Appointment booked successfully!"
    setAppointmentForm({ name: '', age: '', symptoms: '', date: '', time: '' });
  } catch (err) {
    console.error(err);
    alert(err.response?.data?.message || "Error booking appointment");
  }
};
  const [successMsg, setSuccessMsg] = useState('');
  

const [reviews, setReviews] = useState([
  {
    title: 'Excellent Care',
    rating: 5,
    content: 'The doctors were very attentive and the facilities were top-notch.',
    author: 'Michael Chen',
    date: 'July 12, 2023',
  },
  {
    title: 'Good Experience',
    rating: 4,
    content: 'Wait times were a bit long but the care received was excellent.',
    author: 'Jessica Williams',
    date: 'July 8, 2023',
  },
  {
    title: 'Professional Staff',
    rating: 5,
    content: 'The nursing staff was incredibly professional and caring during my stay.',
    author: 'Robert Johnson',
    date: 'June 30, 2023',
  },
]);

// 👇 Add at top of component
const [selectedHospital, setSelectedHospital] = React.useState(null);
const [formData, setFormData] = React.useState({ name: '', phone: '', date: '' });
// const [successMsg, setSuccessMsg] = React.useState('');

const handleBookClick = (hospital) => {
  setSelectedHospital(hospital); // show form
  setSuccessMsg('');             // reset message
};

const handleChange = (e) => {
  setFormData({ ...formData, [e.target.name]: e.target.value });
};

const handleSubmit = (e) => {
  e.preventDefault();
  // here you could call an API instead of just showing success
  setSuccessMsg(`✅ Bed booked successfully at ${selectedHospital.name}`);
  setSelectedHospital(null); // close form
  setFormData({ name: '', phone: '', date: '' });
};

  const [symptomInput, setSymptomInput] = useState('');
  const [doctorResults, setDoctorResults] = useState([]);
  const [selectedDoctor, setSelectedDoctor] = useState(null);
  
  
  const [activeSection, setActiveSection] = useState('my-records');
  const [selectedRecord, setSelectedRecord] = useState(null);
  const [recordsData, setRecordsData] = useState(null);
  const [appointmentForm, setAppointmentForm] = useState({
    name: '',
    age: '',
    symptoms: '',
    date: '',
    time: ''
});
   const selectDoctor = (doctor) => {
    setSelectedDoctor(doctor);
    setSuccessMsg(''); // clear previous success messages
    setAppointmentForm({ name: '', age: '', symptoms: '', date: '', time: '' }); // reset form
};


  const [chatMessages, setChatMessages] = useState([
    { sender: 'bot', text: "Hello! I'm your MediPredict health assistant. How can I help you today?" }
  ]);
  const [messageInput, setMessageInput] = useState('');
  const [reviewForm, setReviewForm] = useState({
    title: '',
    content: '',
    rating: '5'
  });

  // ← ADD THIS PART HERE
  const allDoctors = [
    { id: 1, name: "Dr. Sarah Lee", age: 40, degree: "MBBS, MD", experience: 15, rating: 4.8, image: "https://thumbs.dreamstime.com/b/female-doctor-23301058.jpg" },
    { id: 2, name: "Dr. John Smith", age: 38, degree: "MBBS, MS", experience: 12, rating: 4.5, image: "https://static.vecteezy.com/system/resources/previews/026/375/249/non_2x/ai-generative-portrait-of-confident-male-doctor-in-white-coat-and-stethoscope-standing-with-arms-crossed-and-looking-at-camera-photo.jpg" },
    { id: 3, name: "Dr. Priya Sharma", age: 35, degree: "MBBS, MD", experience: 10, rating: 4.7, image: "https://i.pinimg.com/originals/68/12/31/681231a788e1aef1edd1d719349ff3ec.jpg" }
  ];

  const handleSearchDoctors = () => {
    if (symptomInput.trim() === '') {
      setDoctorResults([]);
    } else {
      setDoctorResults(allDoctors);
    }
  };


  useEffect(() => {
    axios.get('http://localhost:5000/api/myrecords')
      .then(response => setRecordsData(response.data))
      .catch(error => console.error('Error fetching my records:', error));
  }, []);

  // Sidebar click
  const handleNavClick = (section) => {
    setActiveSection(section);
    setSelectedRecord(null);
  };

  // Appointment form change
  const handleAppointmentChange = (e) => {
    const { name, value } = e.target;
    setAppointmentForm({ ...appointmentForm, [name]: value });
  };

  // Chatbot send
  const handleSendMessage = () => {
    if (!messageInput.trim()) return;
    const newMessages = [...chatMessages, { sender: 'user', text: messageInput }];
    setChatMessages(newMessages);
    setMessageInput('');

    setTimeout(() => {
      setChatMessages([
        ...newMessages,
        { sender: 'bot', text: "I understand. Could you provide more details about your symptoms so I can assist you better?" }
      ]);
    }, 1000);
  };

  // Review form change
  const handleReviewChange = (e) => {
  const {name, value} = e.target;
  setReviewForm(prev => ({...prev, [name]: value}));
};

const handleReviewSubmit = (e) => {
  e.preventDefault();
  const newReview = {
    title: reviewForm.title,
    content: reviewForm.content,
    rating: parseInt(reviewForm.rating),
    author: `Sarah Johnson, ${new Date().toLocaleDateString()}`
  };
  setReviews([newReview, ...reviews]); // add to top
  setReviewForm({title: '', content: '', rating: '5'}); // reset form
  alert('Review submitted!');
};


  // Render content section
  const renderSection = () => {
    switch (activeSection) {

      // MY RECORDS
      case 'my-records':
        return (
          <div className="content-section active">
            <h2 className="section-title">My Medical Records</h2>

            {/* Profile Summary */}
            {recordsData?.profile && (
              <div className="profile-summary-card">
                <h3>Health Profile</h3>
                <div className="profile-details">
                  <p><strong>NAME:</strong> {recordsData.profile.name || 'SARAH JOHNSON'}</p>
                  <p><strong>Age:</strong> {recordsData.profile.age}</p>
                  <p><strong>Weight:</strong> {recordsData.profile.weight}</p>
                  <p><strong>Blood Group:</strong> {recordsData.profile.bloodGroup}</p>
                  <p><strong>Last Checkup:</strong> {recordsData.profile.lastCheckup}</p>
                </div>
              </div>
            )}

            {/* Records Grid */}
            {recordsData?.records && (
              <div className="records-grid">
                {recordsData.records.map((record, index) => (
                  <div
                    key={index}
                    className={`record-card ${selectedRecord === record.title ? 'active' : ''}`}
                    onClick={() => setSelectedRecord(record.title)}
                  >
                    <h3>{record.title}</h3>
                    <p>Last updated: {record.lastUpdated}</p>
                    <p>{record.description}</p>
                  </div>
                ))}
              </div>
            )}

            {/* Selected Record Details */}
            {selectedRecord && (
              <div className="record-details">
                <h3>{selectedRecord} Details</h3>
                <p>{recordsData.records.find(r => r.title === selectedRecord)?.details || 'No details available'}</p>
              </div>
            )}
          </div>
        );

      // APPOINTMENTS
      case 'appointments':
  return (
    <div className="content-section">
      <h2 className="section-title">Find Doctor</h2>

      {/* Search Bar */}
      <div className="doctor-search">
        <input
          type="text"
          placeholder="Type your symptoms..."
          value={symptomInput}
          onChange={(e) => setSymptomInput(e.target.value)}
        />
        <button onClick={handleSearchDoctors}>Search</button>
      </div>

      {/* Doctor Cards */}
      <div className="doctor-results">
        {doctorResults.map(doctor => (
          <div key={doctor.id} className="doctor-card" onClick={() => selectDoctor(doctor)}>
            <img src={doctor.image} alt={doctor.name} />
            <h4>{doctor.name}</h4>
            <p>{doctor.degree}</p>
            <p>Exp: {doctor.experience} yrs | Rating: {doctor.rating}</p>
          </div>
        ))}
      </div>
  
      {/* Appointment Form (shows when doctor clicked) */}
      {selectedDoctor && (
        <div className="appointment-form">
          <h3>Book Appointment with {selectedDoctor.name}</h3>
          <input name="name" placeholder="Your Name" value={appointmentForm.name} onChange={handleAppointmentChange} />
          <input name="age" placeholder="Your Age" value={appointmentForm.age} onChange={handleAppointmentChange} />
          <input name="symptoms" placeholder="Symptoms" value={appointmentForm.symptoms} onChange={handleAppointmentChange} />
          <input type="date" name="date" value={appointmentForm.date} onChange={handleAppointmentChange} />
          <input type="time" name="time" value={appointmentForm.time} onChange={handleAppointmentChange} />
          <button onClick={submitAppointment}>Schedule Appointment</button>
          {successMsg && <p className="success-message">{successMsg}</p>}

          {/* {successMsg && <p className="success-msg">{successMsg}</p>} */}
        </div>
      )}
    </div>
    
  );


      // HOSPITALS
     case 'hospitals':
  return (
    <div className="content-section">
      <h2 className="section-title">Find Hospitals & Book Beds</h2>

      {/* ✅ success message */}
      {successMsg && <div className="success-message">{successMsg}</div>}

      <div className="hospital-cards">
        {[
          { name: 'City General Hospital', beds: 12, rating: 4.5, contact: '(555) 123-4567', img: 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80' },
          { name: 'MediCare Center', beds: 8, rating: 4.7, contact: '(555) 987-6543', img: 'https://images.unsplash.com/photo-1599045118108-bf9954418b76?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80' },
          { name: 'Unity Health Campus', beds: 5, rating: 4.3, contact: '(555) 456-7890', img: 'https://images.unsplash.com/photo-1586773860418-d37222d8fce3?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80' },
        ].map((h, i) => (
          <div key={i} className="hospital-card">
            <img src={h.img} alt={h.name} />
            <div className="hospital-info">
              <h3>{h.name}</h3>
              <p>⭐ {h.rating} ({Math.floor(Math.random() * 2000)} reviews)</p>
              <p>Available Beds: {h.beds}</p>
              <p>Contact: {h.contact}</p>
              {/* 👇 changed button */}
              <button className="btn" onClick={() => handleBookClick(h)}>Book Bed</button>
            </div>
          </div>
        ))}
      </div>

      {/* ✅ modal form */}
      {selectedHospital && (
        <div className="modal">
          <div className="modal-content">
            <h3>Book Bed at {selectedHospital.name}</h3>
            <form onSubmit={handleSubmit}>
              <input
                type="text"
                name="name"
                placeholder="Your Name"
                value={formData.name}
                onChange={handleChange}
                required
              />
              <input
                type="tel"
                name="phone"
                placeholder="Phone Number"
                value={formData.phone}
                onChange={handleChange}
                required
              />
              <input
                type="date"
                name="date"
                value={formData.date}
                onChange={handleChange}
                required
              />
              <div className="modal-actions">
                <button type="submit" className="btn">Confirm Booking</button>
                <button onClick={openApp2}>Open App 2</button>
                <button
                  type="button"
                  className="btn cancel"
                  onClick={() => setSelectedHospital(null)}
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );


      // REVIEWS
      case 'reviews':
  return (
    <div className="content-section">
      <h2 className="section-title">Patient Reviews</h2>

      {/* Review Form */}
      <div className="review-form">
        <h3>Share Your Experience</h3>
        <div className="form-group">
          <input
            type="text"
            className="form-control"
            id="review-title"
            placeholder="Enter a title for your review"
            name="title"
            value={reviewForm.title}
            onChange={handleReviewChange}
          />
        </div>
        <div className="form-group">
          <textarea
            className="form-control"
            id="review-content"
            rows="3"
            placeholder="Share your experience"
            name="content"
            value={reviewForm.content}
            onChange={handleReviewChange}
          ></textarea>
        </div>
        <div className="form-group">
          <select
            className="form-control"
            id="rating"
            name="rating"
            value={reviewForm.rating}
            onChange={handleReviewChange}
          >
            <option value="5">★★★★★ (5 stars)</option>
            <option value="4">★★★★ (4 stars)</option>
            <option value="3">★★★ (3 stars)</option>
            <option value="2">★★ (2 stars)</option>
            <option value="1">★ (1 star)</option>
          </select>
        </div>
        <button 
          className="btn submit-review" 
          onClick={handleReviewSubmit}
>
          Submit Review
</button>

      </div>

      {/* Recent Reviews */}
      <h3 className="recent-reviews-title">Recent Reviews</h3>
<div className="review-cards">
  {reviews.map((r, index) => (
    <div key={index} className="review-card">
      <div className="review-header">
        <strong>{r.title}</strong>
        <span className="rating">{'★'.repeat(r.rating)}</span>
      </div>
      <p className="review-content">{r.content}</p>
      <p className="review-author">- {r.author}, {r.date}</p>
    </div>
  ))}
</div>

      <h3 className="recent-reviews-title">Recent Reviews</h3>
      <div className="review-cards">
        <div className="review-card">
          <div className="review-header">
            <strong>Excellent Care</strong>
            <span className="rating">★★★★★</span>
          </div>
          <p className="review-content">
            The doctors were very attentive and the facilities were top-notch.
          </p>
          <p className="review-author">
            - Michael Chen, July 12, 2023
          </p>
        </div>

        <div className="review-card">
          <div className="review-header">
            <strong>Good Experience</strong>
            <span className="rating">★★★★</span>
          </div>
          <p className="review-content">
            Wait times were a bit long but the care received was excellent.
          </p>
          <p className="review-author">
            - Jessica Williams, July 8, 2023
          </p>
        </div>

        <div className="review-card">
          <div className="review-header">
            <strong>Professional Staff</strong>
            <span className="rating">★★★★★</span>
          </div>
          <p className="review-content">
            The nursing staff was incredibly professional and caring during my stay.
          </p>
          <p className="review-author">
            - Robert Johnson, June 30, 2023
          </p>
        </div>
      </div>
    </div>
  );


      default:
        return <div className="content-section">Select a section from the menu</div>;
    }
  };

  return (
    <div className="dashboard-container">
      <div className="sidebar">
        <div className="logo"><h2>MediPredict</h2></div>
        <ul className="nav-menu">
          <li className={`nav-item ${activeSection==='my-records'?'active':''}`} onClick={()=>handleNavClick('my-records')}>📁 My Records</li>
          <li className={`nav-item ${activeSection==='appointments'?'active':''}`} onClick={()=>handleNavClick('appointments')}>📅 Appointments</li>
          <li className={`nav-item ${activeSection==='chatbot'?'active':''}`} onClick={()=>handleNavClick('chatbot')}>💬 Chatbot</li>
          <li className={`nav-item ${activeSection==='hospitals'?'active':''}`} onClick={()=>handleNavClick('hospitals')}>🏥 Hospitals</li>
          <li className={`nav-item ${activeSection==='reviews'?'active':''}`} onClick={()=>handleNavClick('reviews')}>⭐ Reviews</li>
        </ul>
      </div>

      <div className="main-content">
        <div className="header">
          <div className="welcome-message">
            <h1>Welcome, Sarah!</h1>
            <p>Here's your health dashboard</p>
          </div>
          <div className="user-profile">
            <img src="https://ui-avatars.com/api/?name=Sarah+Johnson&background=random" alt="User Profile" />
            <span>Sarah Johnson</span>
          </div>
        </div>
        <div className="dashboard-content">{renderSection()}</div>
      </div>
    </div>
  );
};


export default MediPredictDashboard;
