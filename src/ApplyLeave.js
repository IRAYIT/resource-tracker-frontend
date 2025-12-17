import { useState } from "react";
import Header from "./Header";
import Sidebar from "./Sidebar";
import axios from "axios";
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { ClipLoader } from "react-spinners";
function ApplyLeave() {
  const navigate = useNavigate();
  const [leaveTypeId, setLeaveTypeId] = useState("");
  const [leaveTypes, setLeaveTypes] = useState([]);

  const [absenceFrom, setAbsenceFrom] = useState("");
  const [absenceTo, setAbsenceTo] = useState("");
  const [reason, setReason] = useState("");
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const resourceId = localStorage.getItem("employeeid");

  useEffect(() => {
    axios.get("http://localhost:8098/api/v1/leave/leaveTypes")
      .then(res => {
        console.log("LeaveTypes ", res.data);
        setLeaveTypes(res.data);
      })
      .catch(err => console.error(err));
  }, []);

  const validateFields = () => {
    const newErrors = {};

    //if (!department.trim()) newErrors.department = "Department is required.";
    if (!leaveTypeId) newErrors.leaveTypeId = "Leave type is required.";
    if (!absenceFrom) newErrors.absenceFrom = "Start date is required.";
    if (!absenceTo) newErrors.absenceTo = "End date is required.";
    if (!reason.trim()) newErrors.reason = "Reason is required.";

    return newErrors;
  };


  const save = () => {
    const newErrors = validateFields();
    setErrors(newErrors);
    console.log("errors", errors);
    if (Object.keys(newErrors).length > 0) {
      return; // stop submission
    }
    setLoading(true);

    let payload = {
      leaveTypeId: Number(leaveTypeId),
      absenceFrom,
      absenceTo,
      reason,
      resourceId: Number(resourceId)
    };
    axios.post("http://localhost:8098/api/v1/leave", payload)
      .then(() => {
        // alert("Leave applied successfully");
        navigate("/leave_management");
      })
      .catch(err => console.error(err))
      .finally(() => setLoading(false));
  };
  return (<div className="min-h-full flex">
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
            Apply Leave
          </h2>
          {loading ? (
            <div className="flex justify-center items-center h-[400px]">
              <ClipLoader size={60} color="#FACC15" />
            </div>
          ) : (

            <div className="space-y-6">

              {/* <div className="flex flex-wrap gap-4 justify-between">
              <label className="font-semibold mb-1 block">Department  <span className="text-pink-800">*</span></label>
              <input
                type="text"
                onChange={(e) => {
  setDepartment(e.target.value);
  if (errors.department) setErrors(prev => ({ ...prev, department: '' }));
}}
                value={department}
                placeholder="Enter Department"
                className={`border p-3 rounded w-full text-sm text-gray-500 focus:outline-none focus:ring-2 border-gray-300 focus:ring-blue-300 ${
                  errors.department ? 'border-red-500 focus:ring-red-300' : 'border-gray-300 focus:ring-blue-300'
                }`}
              />
              {errors.department && <p className="text-red-600 text-sm mt-1">{errors.department}</p>}
                   
          </div> */}

              <div>
                <label className="font-semibold mb-1 block">Leave Type</label>
                <select
                  value={leaveTypeId}
                  onChange={(e) => setLeaveTypeId(e.target.value)}
                  className="border p-3 rounded w-full text-sm text-gray-500 focus:outline-none focus:ring-2 border-gray-300 focus:ring-blue-300"
                >
                  <option value="">Select Leave Type</option>
                  {leaveTypes.map((lt) => (
                    <option key={lt.id} value={lt.id}>{lt.type}</option>
                  ))}
                </select>
                {errors.leaveTypeId && (
                  <p className="text-red-600 text-sm">{errors.leaveTypeId}</p>
                )}
              </div>
              {/* Dates */}
              <div>
                <label className="font-semibold">Leave From </label>
                <input
                  type="date"
                  value={absenceFrom}
                  onChange={(e) => setAbsenceFrom(e.target.value)}
                  className="border p-3 rounded w-full text-sm appearance-none placeholder-gray-300 text-gray-500 focus:outline-none focus:ring-2 border-gray-300 focus:ring-blue-300"
                />
                {errors.absenceFrom && (
                  <p className="text-red-600 text-sm">{errors.absenceFrom}</p>
                )}
              </div>

              <div>
                <label className="font-semibold">LeaveTo </label>
                <input
                  type="date"
                  value={absenceTo}
                  min={absenceFrom}
                  onChange={(e) => setAbsenceTo(e.target.value)}
                  className="border p-3 rounded w-full text-sm appearance-none placeholder-gray-300 text-gray-500 focus:outline-none focus:ring-2 border-gray-300 focus:ring-blue-300"
                />
                {errors.absenceTo && (
                  <p className="text-red-600 text-sm">{errors.absenceTo}</p>
                )}
              </div>

              {/* Reason */}
              <div>
                <label className="font-semibold">Reason </label>
                <textarea
                  value={reason}
                  onChange={(e) => setReason(e.target.value)}
                  rows={3}
                  className="border p-3 rounded w-full text-sm placeholder-gray-400 focus:outline-none focus:ring-2 border-gray-300 focus:ring-blue-300"
                />
                {errors.reason && (
                  <p className="text-red-600 text-sm">{errors.reason}</p>
                )}
              </div>




              {/* Buttons */}
              <div className="flex gap-4 p-4 items-center justify-center mt-8">
                <button
                  onClick={() => navigate('/leave_management')}
                  className="px-6 py-2 rounded-md border border-gray-400 bg-white text-gray-800 hover:bg-gray-100 transition cursor-pointer"
                >
                  Back
                </button>
                <button
                  onClick={save}
                  className="bg-green-600 hover:bg-green-700 text-white px-6 py-2 rounded-md font-semibold transition"
                >
                  Save
                </button>
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  </div>

  );
}
export default ApplyLeave;