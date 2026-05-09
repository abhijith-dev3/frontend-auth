import { useState } from "react";
import axios from "axios";
import {Link} from "react-router-dom";
const API = "https://backend-auth-b4tp.onrender.com"

export default function Register(){
    const [name,setName] = useState("");
    const [email,setEmail] = useState("");
    const [password,setPassword] = useState("");
    const [message,setMessage] = useState("");
    const [loading,setLoading] = useState(false);

    const  handleRegister = async () => {
        try{
            setLoading(true);
            setMessage("");

            const res = await axios.post(
                `${API}/api/auth/register`,
                {
                    name,
                    email,
                    password
                }
            )

            console.log(res.data);
            setMessage("registration successful");
        }catch(error){
            console.log("full error", error);
            console.log("response",error.message);
            setMessage(error.message || "something went wrong")
        }
    }
    return(
        <div className=" h-screen flex justify-center items-center bg-gray-100 ">
            <div className="w-full max-w-md bg-white p-8 rounded-2xl shadow-lg">
                <h1
                className="text-2xl text-center font-bold mb-6">Create Account</h1>

                <input 
                type="text"
                placeholder="Name"
                onChange={(e) => setName(e.target.value)}
                value={name}
                className="w-full border border-gray-300 p-3 mb-4 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />

                <input 
                type="email"
                placeholder="Email"
                onChange={(e) => setEmail(e.target.value)}
                value={email}
                className="w-full border border-gray-300 p-3 rounded-lg mb-4 focus:outline-none focus:ring-2 focus:ring-blue-500"/>

                <input type="password"
                placeholder="Password"
                onChange={(e) => setPassword(e.target.value)}
                value={password}
                className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 mb-4"/>

                <button onClick={handleRegister}
                disabled={loading}
                className="w-full bg-blue-600 p-3 rounded-lg text-white hover:bg-blue-500 transition duration-200 disabled:bg-gray-400">
                {loading ?"Registering..." : "Register"}
                </button>

                {message && (
                    <p className="mt-4 text-center text-sm text-red-500">{message} </p>
                )}

                <div className="mt-6 text-center">
                    <Link to="/" className="text-blue-700 ">
                    <span className="text-black">Already have account?</span> Login</Link>
                </div>

            </div>
        </div>
    )
}


















