import './App.css'

function App() {
  return (
    <>
      <section style={{ textAlign: "center" }}>
        <header style={{ display: "flex", justifyContent: "space-evenly" }}>
          <img
            height={"38px"}
            width={"90px"}
            src="https://zerodha.com/static/images/logo.svg"
            alt="Zerodha logo"
          />

          <nav style={{ display: "flex", gap: "25px", alignItems: "center" }}>
            <a href="">Signup</a>
            <a href="">About</a>
            <a href="">Products</a>
            <a href="">Pricing</a>
            <a href="">Support</a>
          </nav>
        </header>

        <img  height={"500px"} width={"700px"} src="https://zerodha.com/static/images/landing.svg" alt="zerodha" />
        <h3>Invest in Everything</h3>
        <p>
          Online platform to invest in stocks, derivatives, mutual funds, ETFs,
          bonds, and more.
        </p>

        <button className="signup-btn">
          Sign up for free
        </button>
      </section>
    </>
  )
}

export default App
