import axios from 'axios';
import { useEffect, useState } from 'react';
import './App.css';

function App() {
  const [data, setData] = useState(null);
  const [isEditing, setIsEditing] = useState(false);

  // Individual state for each editable field
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [address, setAddress] = useState('');
  const [linkedinUrl, setLinkedinUrl] = useState('');
  const [githubUrl, setGithubUrl] = useState('');

  const userId= "699f11eaa5e45dc21eebdc5f";

  useEffect(() => {
    getUser();
  }, []);

  const getUser = async () => {
    try {
      const response = await axios.get(`http://localhost:5000/api/users/${userId}`);
      setData(response.data.data);

      // Set each field state from fetched data
      setFirstName(response.data.data.first_name || '');
      setLastName(response.data.data.last_name || '');
      setEmail(response.data.data.email || '');
      setPhoneNumber(response.data.data.phone_number || '');
      setAddress(response.data.data.address || '');
      setLinkedinUrl(response.data.data.linkedin_url || '');
      setGithubUrl(response.data.data.github_url || '');
    } catch (error) {
      console.error('Error fetching data:', error);
    }
  }

  const updateUser = async () => {
    try {
      const response = await axios.put(`http://localhost:5000/api/users/${userId}`, {
        first_name: firstName,
        last_name: lastName,
        email: email,
        phone_number: phoneNumber,
        address: address,
        linkedin_url: linkedinUrl,
        github_url: githubUrl,
      });
      setData(response.data.data);
      setIsEditing(false);
    } catch (error) {
      console.error('Error updating data:', error);
    }
  }

  const handleEditClick = () => {
    // Reset fields to current data before editing
    setFirstName(data.first_name || '');
    setLastName(data.last_name || '');
    setEmail(data.email || '');
    setPhoneNumber(data.phone_number || '');
    setAddress(data.address || '');
    setLinkedinUrl(data.linkedin_url || '');
    setGithubUrl(data.github_url || '');
    setIsEditing(true);
  }

  const handleCancelClick = () => {
    // Reset fields back to original data
    setFirstName(data.first_name || '');
    setLastName(data.last_name || '');
    setEmail(data.email || '');
    setPhoneNumber(data.phone_number || '');
    setAddress(data.address || '');
    setLinkedinUrl(data.linkedin_url || '');
    setGithubUrl(data.github_url || '');
    setIsEditing(false);
  }

  const handleSaveClick = () => {
    updateUser();
  }

  return (
    <>
      <section className="w-full min-h-screen bg-neutral-200 flex justify-center p-6">

        {/* Edit / Cancel / Save buttons */}
        <div className="fixed top-4 right-4 z-10 flex gap-2">
          {!isEditing ? (
            <button
              onClick={handleEditClick}
              className="bg-orange-500 text-white px-4 py-2 rounded shadow hover:bg-orange-600 transition cursor-pointer"
            >
              ✏️ Edit
            </button>
          ) : (
            <>
              <button
                onClick={handleCancelClick}
                className="bg-gray-400 text-white px-4 py-2 rounded shadow hover:bg-gray-500 transition cursor-pointer"
              >
                Cancel
              </button>
              <button
                onClick={handleSaveClick}
                className="bg-green-500 text-white px-4 py-2 rounded shadow hover:bg-green-600 transition cursor-pointer"
              >
                💾 Save
              </button>
            </>
          )}
        </div>

  <div className="w-[900px] bg-white shadow-xl flex">

    {/* LEFT SIDEBAR */}
    <div className="w-1/3 bg-gray-100 p-6 flex flex-col items-center">

      {/* Profile Image */}
      <img
        src='src/assets/c88d2da29b40958925213d3f2acecbf2.jpg'
        alt="Profile"
        className="w-40 h-40 object-cover mb-4"
      />

      {/* Job title */}
      <div className="bg-orange-500 text-white px-4 py-2 mb-4">
        Student
      </div>

      {/* Name */}
      {isEditing ? (
        <div className="w-full mb-6">
          <input
            className="w-full border border-gray-300 rounded px-2 py-1 text-center text-xl font-bold mb-2 focus:outline-none focus:border-orange-500"
            value={firstName}
            onChange={(e) => setFirstName(e.target.value)}
            placeholder="First Name"
          />
          <input
            className="w-full border border-gray-300 rounded px-2 py-1 text-center text-xl font-light focus:outline-none focus:border-orange-500"
            value={lastName}
            onChange={(e) => setLastName(e.target.value)}
            placeholder="Last Name"
          />
        </div>
      ) : (
        <>
          <h1 className="text-3xl font-bold text-center">{data?.first_name}</h1>
          <h1 className="text-3xl font-light text-gray-400 mb-6 text-center">
            {data?.last_name}
          </h1>
        </>
      )}

      {/* Contact */}
      <div className="text-sm space-y-2 mb-6 w-full">
        {isEditing ? (
          <>
            <div className="flex items-center gap-2">
              <span>📍</span>
              <input className="w-full border border-gray-300 rounded px-2 py-1 text-sm focus:outline-none focus:border-orange-500" value={address} onChange={(e) => setAddress(e.target.value)} placeholder="Address" />
            </div>
            <div className="flex items-center gap-2">
              <span>📞</span>
              <input className="w-full border border-gray-300 rounded px-2 py-1 text-sm focus:outline-none focus:border-orange-500" value={phoneNumber} onChange={(e) => setPhoneNumber(e.target.value)} placeholder="Phone" />
            </div>
            <div className="flex items-center gap-2">
              <span>✉</span>
              <input className="w-full border border-gray-300 rounded px-2 py-1 text-sm focus:outline-none focus:border-orange-500" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Email" />
            </div>
            <div className="flex items-center gap-2">
              <span>💼</span>
              <input className="w-full border border-gray-300 rounded px-2 py-1 text-sm focus:outline-none focus:border-orange-500" value={linkedinUrl} onChange={(e) => setLinkedinUrl(e.target.value)} placeholder="LinkedIn URL" />
            </div>
            <div className="flex items-center gap-2">
              <span>💻</span>
              <input className="w-full border border-gray-300 rounded px-2 py-1 text-sm focus:outline-none focus:border-orange-500" value={githubUrl} onChange={(e) => setGithubUrl(e.target.value)} placeholder="GitHub URL" />
            </div>
          </>
        ) : (
          <>
            <p>📍 {data?.address}</p>
            <p>📞 {data?.phone_number}</p>
            <p>✉ {data?.email}</p>
            <p>💼 {data?.linkedin_url}</p>
            <p>💻 {data?.github_url}</p>
          </>
        )}
      </div>

      {/* Skills */}
      <div className="w-full">
        <h2 className="font-semibold text-lg mb-2">Skills</h2>
        {data?.skills?.map((skill, index) => (
          <div className="mb-2" key={index}>
            <p>{skill}</p>
            <div className="w-full bg-gray-300 h-2">
              <div className="bg-orange-500 h-2 w-4/5"></div>
            </div>
          </div>
        ))}
      </div>

    </div>


    {/* RIGHT CONTENT */}
    <div className="w-2/3 p-8">

      {/* About */}
      <div className="mb-6">
        <h2 className="text-xl font-semibold mb-2">About Me</h2>
        <p className="text-gray-700">
          {data?.about_me_description}
        </p>
      </div>



      <div className="mb-6">
        <h2 className="text-xl font-semibold mb-2">Experience</h2>

        {
          data?.experience?.map((experience, index) => (
            <div className="mb-4" key={index}>
              <h3 className="font-semibold">
                {experience.title}
              </h3>
              <p className="text-sm text-gray-600">
                {experience.company} | {experience.start_date} - {experience.end_date}
              </p>
              <ul className="list-disc ml-5 text-gray-700">
                <li>{experience.description}</li>
              </ul>
            </div>
          ))
        }
      </div>

      <div>
        <h2 className="text-xl font-semibold mb-2">Education</h2>
        {
          data?.education?.map((education, index) => (
            <div className="mb-4" key={index}>
              <h3 className="font-semibold">
                {education.degree}
              </h3>
              <p className="text-sm text-gray-600">
                {education.university} | {education.start_date} - {education.end_date}
              </p>
            </div>
          ))
        }
      </div>

    </div>

  </div>

</section>
    </>
  )
}

export default App
