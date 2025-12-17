import Header from "../Header";
import Sidebar from "../Sidebar";
import { useState, useEffect } from "react";
import { ClipLoader } from "react-spinners";
import { useNavigate } from "react-router-dom";
import axios from "axios";

function LeaveRequest_edit() {
  const [leaveRequestId,setLeaveRequestId]=useState('');
  const [leaveTypeId, setLeaveTypeId] = useState("");
  const [leaveTypes, setLeaveTypes] = useState([]);
  const [resData, setResData] = useState({});
  const [leaveType, setLeaveType] = useState("");
  const [absenceFrom, setAbsenceFrom] = useState("");
  const [absenceTo, setAbsenceTo] = useState("");
  const [reason, setReason] = useState("");
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});
  const navigate = useNavigate();

  const storedleaveRequestId  = localStorage.getItem("rid");
  const resourceId = localStorage.getItem("employeeid");

  useEffect(() => {
    axios
      .get("http://localhost:8098/api/v1/leave/leaveTypes")
      .then((res) => {
        setLeaveTypes(res.data);
      })
      .catch((err) => console.error(err));
  }, []);

  useEffect(() => {
    
    if (storedleaveRequestId) {
      axios
        .get(`http://localhost:8098/api/v1/leave/${storedleaveRequestId}`)
        .then((res) => {
          const data = res.data;
          setResData(data);
          // console.log(res.data);

          setLeaveRequestId(data.id);
          setLeaveTypeId(data.leaveTypeDTO?.id || "");
          setAbsenceFrom(new Date(data.absenceFrom).toISOString().split("T")[0] || "");
          setAbsenceTo(new Date(data.absenceTo).toISOString().split("T")[0] || "");
          setReason(data.reason || "");
        })
        .catch((err) => {
          console.error("Error fetching leave:", err);
        });
    }
  }, [storedleaveRequestId]);

  const validateFields = () => {
    const newErrors = {};

    if (!leaveTypeId) newErrors.leaveTypeId = "Leave Type is required.";
    if (!absenceFrom) newErrors.absenceFrom = "From Date is required.";
    if (!absenceTo) newErrors.absenceTo = "To Date is required.";
    if (!reason?.trim()) newErrors.reason = "Reason is required.";
    return newErrors;
  };


  const handleSubmit = (e) => {
    e.preventDefault();
    const newErrors = validateFields();
    setErrors(newErrors);

    if (Object.keys(newErrors).length > 0) {
      return; // stop submission
    }
    setLoading(true);

    let payload = {
      id: Number(leaveRequestId),
      leaveTypeId: Number(leaveTypeId),
      absenceFrom,
      absenceTo,
      reason,
      resourceId: Number(resourceId),
    };
    axios.put("http://localhost:8098/api/v1/leave", payload)
      .then(() => {
        // alert("Leave applied successfully");
        navigate("/leave_management");
      })
      .catch(err => console.error(err))
      .finally(() => setLoading(false));
  };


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
            Edit Leave Request
          </h2>
          {loading ? (
            <div className="flex justify-center items-center h-[400px]">
              <ClipLoader size={60} color="#FACC15" />
            </div>
          ) : (

            <form onSubmit={handleSubmit} className="space-y-6">

               <div>
                  <label className="font-semibold mb-1 block">Leave Type</label>
                  <select
                    value={leaveTypeId}
                    onChange={(e) => {
                      setLeaveTypeId(Number(e.target.value));
                      setErrors((p) => ({ ...p, leaveTypeId: "" }));
                    }}
                      className="border-2 border-yellow-400 p-2 rounded w-full"
                  >
                    <option value="">Select Leave Type</option>
                    {leaveTypes.map((lt) => (
                      <option key={lt.id} value={lt.id}>
                        {lt.type}
                      </option>
                    ))}
                  </select>
                  {errors.leaveTypeId && (
                    <p className="text-red-600 text-sm">{errors.leaveTypeId}</p>
                  )}
                </div> 

              <div>
                <label className="font-semibold mb-1">Leave From</label>
                 <input
                    type="date"
                    value={absenceFrom}
                    onChange={(e) => {
                      setAbsenceFrom(e.target.value);
                      setErrors((p) => ({ ...p, absenceFrom: "" }));
                    }}
                    className="border-2 border-yellow-400 p-2 rounded w-full"
                  />
                  {errors.absenceFrom && (
                    <p className="text-red-600 text-sm">{errors.absenceFrom}</p>
                  )}
                </div>
          
                <div>
                  <label className="font-semibold mb-1">Leave To</label>
                  <input
                    type="date"
                    value={absenceTo}
                    min={absenceFrom}
                    onChange={(e) => {
                      setAbsenceTo(e.target.value);
                      setErrors((p) => ({ ...p, absenceTo: "" }));
                    }}
                    className="border-2 border-yellow-400 p-2 rounded w-full"
                  />
                  {errors.absenceTo && (
                    <p className="text-red-600 text-sm">{errors.absenceTo}</p>
                  )}
                </div>

                <div >
                  <label className="font-semibold mb-1">Reason</label>
                  <textarea
                    value={reason}
                    onChange={(e) => {
                      setReason(e.target.value);
                      setErrors((p) => ({ ...p, reason: "" }));
                    }}
                    rows={3}
                    className="border-2 border-yellow-400 p-2 rounded w-full"
                  />
                  {errors.reason && (
                    <p className="text-red-600 text-sm">{errors.reason}</p>
                  )}
                </div>
           

              <div className="flex gap-4 justify-center mt-8">
                <button
                  onClick={() => navigate('/leave_management')}
                  type="button"
                  className="px-6 py-2 rounded-md border border-gray-400 bg-white text-gray-800 hover:bg-gray-100 transition cursor-pointer"
                >
                  Back
                </button>

                <button
                  type="submit"
                  className="bg-green-600 hover:bg-green-700 text-white px-6 py-2 rounded-md font-semibold transition"
                >
                  Save Changes
                </button>
              </div>
            </form>
          )}
        </div>
      </main>
    </div>
  </div>
)
}

export default LeaveRequest_edit;
