import { useState } from "react"
import { z } from "zod"

// 1. Fixed the schemas (Corrected email syntax)
let user_schema = z.string().min(6, 'username must be atleast 6 characters').max(16, 'username cannot exceed 16 characters')
let password_schema = z.string().min(8, 'password must be atleast 8 characters').max(16, 'password cannot exceed 16 characters')
let email_schema = z.string().email('Invalid email format').min(5, 'email must be atleast 5 characters')
let role_schema = z.string().min(1, 'role cannot be empty')

// 2. Fixed Helper Function to prevent "Empty Value" appearing on initial load
function validate(schema, value) {
    if (!value) return '' 
    let result = schema.safeParse(value)
    if (!result.success)
        return result.error.issues[0].message
    return ''
}

function Register() {
    const [username, setusername] = useState('')
    const [password, setpassword] = useState('')
    const [email, setemail] = useState('')
    const [role, setrole] = useState('')

    let sendDetails = async (e) => {
        e.preventDefault()
        
        // Final sanity check before calling backend server
        if (
            validate(user_schema, username) || 
            validate(password_schema, password) || 
            validate(email_schema, email) || 
            validate(role_schema, role)
        ) {
            alert("Please fix the validation errors before submitting.")
            return
        }

        try {
            let response = await fetch('https://ecommerce-yewh.onrender.com/register', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({ username, password, email, role })
            })

            let data = await response.json()
            if (data.token) {
                localStorage.setItem('token', data.token)
            }
            alert(data.msg || "Registration successful!")
        } catch (error) {
            console.error("Registration failed:", error)
            alert("Connection error: Unable to connect to registration server.")
        }
    }

    return (
        <div className="form-container">
            <div className="form-header">
                <h2>Open a Zerodha account</h2>
                <p>Join over 1.5+ crore investors and traders.</p>
            </div>

            <form onSubmit={sendDetails}>
                <div className="form-group">
                    <input
                        className="form-input"
                        value={username}
                        onChange={(e) => setusername(e.target.value)}
                        type="text"
                        placeholder="Username"
                        required
                    />
                </div>
                <p style={{ color: "red", fontSize: "14px", margin: "4px 0 12px 0" }}>
                    {validate(user_schema, username)}
                </p>

                <div className="form-group">
                    <input
                        className="form-input"
                        value={password}
                        onChange={(e) => setpassword(e.target.value)}
                        type="password"
                        placeholder="Password"
                        required
                    />
                </div>
                <p style={{ color: "red", fontSize: "14px", margin: "4px 0 12px 0" }}>
                    {validate(password_schema, password)}
                </p>

                <div className="form-group">
                    <input
                        className="form-input"
                        value={email}
                        onChange={(e) => setemail(e.target.value)}
                        type="email"
                        placeholder="Email"
                        required
                    />
                </div>
                <p style={{ color: "red", fontSize: "14px", margin: "4px 0 12px 0" }}>
                    {validate(email_schema, email)}
                </p>

                <div className="form-group">
                    <input
                        className="form-input"
                        value={role}
                        onChange={(e) => setrole(e.target.value)}
                        type="text"
                        placeholder="Role (e.g. Investor, Trader)"
                        required
                    />
                </div>
                <p style={{ color: "red", fontSize: "14px", margin: "4px 0 12px 0" }}>
                    {validate(role_schema, role)}
                </p>

                <button type="submit" className="form-btn">Sign Up</button>
            </form>
        </div>
    )
}

export default Register;