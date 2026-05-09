import { useState } from "react";
import axios from "axios";
import {useNavigate,Link} from "react-router-dom";
const API = "https://backend-auth-b4tp.onrender.com"


export default function Login (){
    const [email,setEmail] = useState("");
    const [password,setPassword] = useState("");
    const [message,setMessage] = useState("");
    const [loading,setLoading] = useState(false);
      
        const navigate = useNavigate();

    const handleLogin = async() => {
        try{
            setLoading(true)
            setMessage("");

            const res = await axios.post (
                `${API}/api/auth/login`,
                {email,
                    password
                }
            )

            localStorage.setItem("token", res.data.token)
            setMessage("LogIn successful")

            console.log("User",res.data.user);
            console.log("Token:",res.data.token)
            setLoading(false)
            navigate("/dashboard")

        }catch(error){
            setLoading(false);
            setMessage(error.message|| "something went wrong");
        }
    }

    return(
        <div className="h-screen flex justify-center items-center  bg-gray-100">
            <div className="w-96 bg-white p-8 rounded-xl shadow-lg">
                <h1 className="text-2xl font-bold text-center mb-4 text-blue-500">Welcome Back</h1>

                <input type="text"
                placeholder="Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full border border-gray-300 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 mb-4"/>

                <input type="password"
                value={password}
                placeholder="Password"
                onChange={(e) => setPassword(e.target.value)}
                className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 mb-4"/>
                
                <button onClick={handleLogin}
                disabled={loading}
                className="w-full bg-blue-500 p-3 rounded-lg text-white font-bold mb-3 hover:bg-blue-400 disabled:bg-gray-400">
                    {loading ? "loading" : "Login"}
                </button>

                {message && (
                    <p className="text-white mt-4 font-semibold uppercase">
                        {message}
                    </p>
                )}

                <div className="text-right text-sm font-semibold text-blue-700">
                    <Link to="/register">Create Account</Link>
                </div>
            </div>
        </div>
    )
}