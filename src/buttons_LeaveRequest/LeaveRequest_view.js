import React, { useEffect, useState } from "react";
import Header from "../Header";
import Sidebar from "../Sidebar";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function LeaveRequest_view() {
  const [resData, setResData] = useState(null);
  const navigate = useNavigate();
  const [storedId,setStoredId]=useState('');
  useEffect(() => {
    let sid=localStorage.getItem("rid");
    setStoredId(sid);
    if (sid) {
      axios
        .get(`http://localhost:8098/api/v1/leave/${sid}`)
        .then((res) => {
          console.log(res);
          setResData(res.data);
        })
        .catch((err) => {
          console.error("Error fetching leave:", err);
        });
    }
  }, []);

  return (
<div className="min-h-screen flex">
  <aside className="w-64 bg-gradient-to-b from-blue-500 to-yellow-400 min-h-screen">
    <Sidebar />
  </aside>
  <div className="flex-1 flex flex-col">
    <header className="border-b border-gray-300">
      <Header />
    </header>
    <main className="flex-1 bg-white p-8">
      <div className="max-w-5xl mx-auto my-8 p-8 bg-white rounded-lg shadow-md">
        <h2 className="text-xl font-bold p-6 text-gray-900 rounded-t bg-gradient-to-r from-blue-600 via-blue-400 to-yellow-400 mb-6 shadow">
          Leave Request Details
        </h2>

        {resData && (
          <div className="space-y-6">
        
              <div >
                <label className="font-semibold block text-gray-700 mb-1">Leave Type</label>
                <input type="text" value={resData.leaveTypeDTO?.type||""} disabled className="w-full border-2 border-yellow-400 p-2 rounded bg-gray-100 text-gray-800 text-sm" />
              </div>
              
              <div>
                <label className="font-semibold block text-gray-700 mb-1">Leave From</label>
                <input type="text" value={new Date(resData.absenceFrom).toISOString().split("T")[0]} disabled className="w-full border-2 border-yellow-400 p-2 rounded bg-gray-100 text-gray-800 text-sm" />
              </div>

              <div>
                <label className="font-semibold block text-gray-700 mb-1">Leave To</label>
                <input type="text" value={new Date(resData.absenceTo).toISOString().split("T")[0]} disabled className="w-full border-2 border-yellow-400 p-2 rounded bg-gray-100 text-gray-800 text-sm" />
              </div>
           
              <div>
                <label className="font-semibold block text-gray-700 mb-1">Reason</label>
                <input type="text" value={resData.reason} disabled className="w-full border-2 border-yellow-400 p-2 rounded bg-gray-100 text-gray-800 text-sm" />
              </div>

              <div>
                <label className="font-semibold block text-gray-700 mb-1">Status</label>
                <input type="text" value={resData.leaveStatus} disabled className="w-full border-2 border-yellow-400 p-2 rounded bg-gray-100 text-gray-800 text-sm" />
              </div>
           
          </div>
        )}

        <div className="flex gap-4 p-4 items-center justify-center mt-8">
          <button onClick={() => navigate("/leave_management")} className="border-2 rounded-2xl border-gray-900 px-4 py-2 cursor-pointer">
            Back
          </button>
        </div>
      </div>
    </main>
  </div>
</div>
  )
}

export default LeaveRequest_view;
