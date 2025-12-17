import { useEffect, useState } from "react"
import { NavLink, useNavigate } from "react-router-dom";
function Sidebar() {
  const [sidebarofuser, setSidebarofuser] = useState([]);
  const navigate = useNavigate();
  let permission1 = [
    { title: 'Manage Resources', path: '/manageresources' },
    { title: 'Current Openings', path: '/current_openings' },
    { title: 'Manage Projects', path: '/manageprojects' },
    { title: 'Leave Management', path: '/leave_management' }
  ]
  let permission2 = [
    { title: 'Manage Resources', path: '/manageresources' },
    { title: 'Current Openings', path: '/current_openings' },
    { title: 'Manage Projects', path: '/manageprojects' },
    { title: 'Leave Management', path: '/leave_management' }
  ]
  let permission3 = [
    { title: 'My Profile', path: '/manageresources' },
    { title: 'Current Openings', path: '/current_openings' },
    { title: 'My Projects', path: '/manageprojects' },
    { title: 'Applied Openings', path: '/manageresources' },
    { title: 'Leave Management', path: '/leave_management' }
  ]
  let permission4 = [
    { title: 'Manage Resources', path: '/manageresources' },
    { title: 'Current Openings', path: '/current_openings' },
    { title: 'Manage Projects', path: '/manageprojects' }
  ]
  let permission5 = [
    { title: 'Current Openings', path: '/current_openings' },
    { title: 'Manage Projects', path: '/manageprojects' }
  ]
  useEffect(() => {
    let temp_permissionid = localStorage.getItem("permissionid");
    if (temp_permissionid === '1') {
      setSidebarofuser(permission1);
    }
    else if (temp_permissionid === "2") {
      setSidebarofuser(permission2);
    }
    else if (temp_permissionid === "3") {
      setSidebarofuser(permission3);
    }
    else if (temp_permissionid === "4") {
      setSidebarofuser(permission4);
    }
    else {
      setSidebarofuser(permission5);
    }
  }, [])

  return (
    <div className="p-4 flex flex-col text-gray-900">
      <p className="text-lg font-bold text-yellow-500 mb-4">RESOURCE TRACKER</p>

      {/* {sidebarofuser.map((item, ind) => (
        <p
          key={ind}
          onClick={() => navigate(item.path)}
          className="cursor-pointer font-bold hover:text-yellow-400 mb-2 transition-colors md:py-6"
        >
          {item.title}
        </p>
      ))} */}

      {sidebarofuser.map((item, ind) => (
        <NavLink
          key={ind}
          to={item.path}
          className={({ isActive }) =>
            `cursor-pointer font-bold hover:text-yellow-400 mb-2 transition-colors md:py-6 ${isActive
              ? "text-yellow-500"
              : "text-gray-900 hover:text-yellow-400"
            }`
          }
        >
          {item.title}
        </NavLink>
      ))}
    </div>
  );
}
export default Sidebar;