import { useState } from "react";

function Login() {

  const [username, setusername] = useState('');
  const [password, setpassword] = useState('');

  let senddetails = async (e) => {

    e.preventDefault();

let jwttoken = localStorage.getItem('token')
    let response = await fetch(
      'https://ecommerce-yewh.onrender.com/login',
      {
        method: 'POST',

        headers: {
          "Content-type": "application/json",
          Authorization:`Bearer ${jwttoken}`
        },

        body: JSON.stringify({
          username,
          password
        })
      }
    );

    let data = await response.json();


    alert(data.msg);
  }

  return (
    <>
      <section className="flex flex-col items-center justify-center min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
        <div className="w-full max-w-md p-8 space-y-6 bg-white rounded-lg shadow-md">
          <h1 className="text-3xl font-bold text-center text-gray-900">Login to your account</h1>
          
          <form onSubmit={senddetails} className="space-y-4">
            <div>
              <input 
                className="w-full px-4 py-2 mt-2 text-gray-700 bg-white border border-gray-300 rounded-md focus:border-blue-500 focus:outline-none focus:ring focus:ring-blue-200"
                onChange={(e) => {
                  setusername(e.target.value)
                }}
                type="text"
                placeholder="Username"
                required
              />
            </div>
            
            <div>
              <input 
                className="w-full px-4 py-2 mt-2 text-gray-700 bg-white border border-gray-300 rounded-md focus:border-blue-500 focus:outline-none focus:ring focus:ring-blue-200"
                onChange={(e) => {
                  setpassword(e.target.value)
                }}
                type="password"
                placeholder="Password"
                required
              />
            </div>
            
            <button 
              className="w-full px-4 py-2 tracking-wide text-white transition-colors duration-200 transform bg-blue-600 rounded-md hover:bg-blue-500 focus:outline-none focus:bg-blue-500" 
              type="submit">
              Login
            </button>
          </form>
        </div>
      </section>
    </>
  )
}

export default Login;