import './App.css'

function App() {
  return (
    <>
      <section className="w-full min-h-screen bg-neutral-200 flex justify-center p-6">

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
      <h1 className="text-3xl font-bold text-center">ROJINA</h1>
      <h1 className="text-3xl font-light text-gray-400 mb-6 text-center">
        POUDEL
      </h1>

      {/* Contact */}
      <div className="text-sm space-y-2 mb-6 w-full">
        <p>📍 Kathmandu, Nepal</p>
        <p>📞 +977 9804444000</p>
        <p>✉ rojina.poudel@example.com</p>
        <p>💼 linkedin.com/in/rojina-poudel</p>
        <p>💻 github.com/rojinaaaaaa</p>
      </div>

      {/* Skills */}
      <div className="w-full">
        <h2 className="font-semibold text-lg mb-2">Skills</h2>

        <div className="mb-2">
          <p>React</p>
          <div className="w-full bg-gray-300 h-2">
            <div className="bg-orange-500 h-2 w-4/5"></div>
          </div>
        </div>

        <div className="mb-2">
          <p>JavaScript</p>
          <div className="w-full bg-gray-300 h-2">
            <div className="bg-orange-500 h-2 w-3/4"></div>
          </div>
        </div>

        <div className="mb-2">
          <p>DSA</p>
          <div className="w-full bg-gray-300 h-2">
            <div className="bg-orange-500 h-2 w-3/5"></div>
          </div>
        </div>

        <div className="mb-2">
          <p>Security Analysis</p>
          <div className="w-full bg-gray-300 h-2">
            <div className="bg-orange-500 h-2 w-2/3"></div>
          </div>
        </div>

      </div>

    </div>


    {/* RIGHT CONTENT */}
    <div className="w-2/3 p-8">

      {/* About */}
      <div className="mb-6">
        <h2 className="text-xl font-semibold mb-2">About Me</h2>
        <p className="text-gray-700">
          I am an ambitious student with an interest in technology and business management. I am currently learning MERN stack and Data Structures and Algorithms. I enjoy solving problems, learning new skills, and creating useful digital projects.
        </p>
      </div>



      <div className="mb-6">
        <h2 className="text-xl font-semibold mb-2">Experience</h2>

        <div className="mb-4">
          <h3 className="font-semibold">
            Personal CV Website (MERN Stack)
          </h3>
          <p className="text-sm text-gray-600">
            Personal Project | 2026
          </p>
          <ul className="list-disc ml-5 text-gray-700">
            <li>Developed responsive portfolio using React</li>
            <li>Used Node.js and MongoDB backend</li>
            <li>Implemented modern UI with Tailwind</li>
          </ul>
        </div>

        <div>
          <h3 className="font-semibold">
            Student Record Management System
          </h3>
          <p className="text-sm text-gray-600">
            Academic Project | 2025
          </p>
          <ul className="list-disc ml-5 text-gray-700">
            <li>Built Java desktop application</li>
            <li>Implemented CRUD operations</li>
            <li>Used sorting and searching algorithms</li>
          </ul>
        </div>

      </div>


      <div>
        <h2 className="text-xl font-semibold mb-2">Education</h2>

        <div className="mb-3">
          <h3 className="font-semibold">
            Bachelor in IT and Management
          </h3>
          <p className="text-sm text-gray-600">
            Orchid International College | 2025 – Present
          </p>
        </div>

        <div className="mb-3">
          <h3 className="font-semibold">
            Higher Secondary Education
          </h3>
          <p className="text-sm text-gray-600">
            Nepal Mega College| 2023 – 2025
          </p>
        </div>

        <div>
          <h3 className="font-semibold">
            Secondary Education
          </h3>
          <p className="text-sm text-gray-600">
            Royal Public School | 2010 – 2023
          </p>
        </div>

      </div>

    </div>

  </div>

</section>
    </>
  )
}

export default App
