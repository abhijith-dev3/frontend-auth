import { useNavigate } from "react-router-dom";

export default function Dashboard(){

  const navigate = useNavigate();

  const handleLogOut = () => {
    localStorage.removeItem("token");
    navigate("/");
  }

  return(
    <div className="h-screen bg-gray-100 text-white">
      <div className="flex justify-between px-8 py-5 bg-gray-900 shadow-md items-center">
        <h1 className="text-xl font-bold tracking-wide">IronTrack 🚀</h1>

        <button onClick={handleLogOut}
        className="bg-red-500 px-3 py-2 rounded-lg hover:bg-red-700 font-semibold">
          LogOut
        </button>
      </div>

      <div className="flex flex-col justify-center items-center h-[calc(100vh-64px)] bg-gray-800">
        <h1 className="text-5xl font-bold mb-8">Welcome to DashBoard</h1>
        <p className="text-slate-300 text-sm">You are successfully logged In</p>
      </div>
    </div>
  )

}