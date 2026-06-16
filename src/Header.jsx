import { Link } from 'react-router-dom';

function Header() {

  let togglemode = () => {
    document.body.classList.toggle("change");
  };

  return (
    <>
      <header style={{ display: "flex", justifyContent: "space-evenly" }}>
        <img height={30} width={100} src="https://zerodha.com/static/images/logo.svg" alt="logo" />

        <nav style={{ display: "flex", gap: "20px", alignItems: "center" }}>
          <Link to='/register'>Signup</Link>
          <Link to='/About'>About</Link>
          <Link to='/'>Pricing</Link>
          <Link to='/Products'>Products</Link>
          {/* Note: Your App.jsx route maps '/Login' to the <Login/> component, 
              even though the text here says Support */}
          <Link to='/Login'>Support</Link>
          
          <button onClick={togglemode}>dark/light</button>
        </nav>
      </header>
    </>
  );
}

export default Header;