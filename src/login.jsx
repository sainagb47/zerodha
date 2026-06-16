import { useState } from "react";

function Login() {

  const [username, setusername] = useState('');
  const [password, setpassword] = useState('');

  let senddetails = async (e) => {

    e.preventDefault();

let jwttoken = localStorage.getItem('token')
    let response = await fetch(
      'http://localhost:3000/login',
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
      <section style={{
        textAlign: "center"
      }}>

        <h1 class="text-3xl font-bold underline">Login to your account</h1>
        <br />
        <form onSubmit={senddetails}>

          <input class="border-2 border-solid"
            onChange={(e) => {
              setusername(e.target.value)
            }}
            type="text"
            placeholder="username"
          />
          <br />
          <br />
          <input class="border-2 border-solid"
            onChange={(e) => {
              setpassword(e.target.value)
            }}
            type="password"
            placeholder="password"
          />
          <br />
          <br />
          <button class=" bg-sky-400 rounded-b-md" type="submit">
            Login
          </button>

        </form>

      </section>
    </>
  )
}

export default Login;