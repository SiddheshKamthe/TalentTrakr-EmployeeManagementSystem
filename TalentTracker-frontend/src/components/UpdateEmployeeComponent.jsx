import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import EmployeeService from "../services/EmployeeService";

const UpdateEmployeeComponent = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [employee, setEmployee] = useState({
    firstName: "",
    lastName: "",
    emailid: "",
  });

  useEffect(() => {
    EmployeeService.getEmployeeById(id)
      .then((res) => {
        const employeeData = res.data;
        setEmployee({
          firstName: employeeData.firstName,
          lastName: employeeData.lastName,
          emailid: employeeData.emailid, // Note the change here
        });
      })
      .catch((error) => {
        console.error("Error fetching employee:", error);
        navigate("/employees"); // Redirect if employee not found
      });
  }, [id, navigate]);

  const updateEmployee = (e) => {
    e.preventDefault();
    const employeeForBackend = {
      firstName: employee.firstName,
      lastName: employee.lastName,
      emailid: employee.emailid,
    };
    EmployeeService.updateEmployee(employeeForBackend, id).then((res) => {
      navigate("/employees");
    });
  };

  const handleInputChange = (event) => {
    const { name, value } = event.target;
    setEmployee((prevState) => ({
      ...prevState,
      [name]: value,
    }));
  };

  const cancel = () => {
    navigate("/employees");
  };

  return (
    <div>
      <br></br>
      <div className="container">
        <div className="row">
          <div className="card col-md-6 offset-md-3">
            <h3 className="text-center">Update Employee</h3>
            <div className="card-body">
              <form>
                <div className="form-group">
                  <label>First Name: </label>
                  <input
                    placeholder="First Name"
                    name="firstName"
                    className="form-control"
                    value={employee.firstName}
                    onChange={handleInputChange}
                  />
                </div>
                <div className="form-group">
                  <label>Last Name: </label>
                  <input
                    placeholder="Last Name"
                    name="lastName"
                    className="form-control"
                    value={employee.lastName}
                    onChange={handleInputChange}
                  />
                </div>
                <div className="form-group">
                  <label>Email Id: </label>
                  <input
                    placeholder="Email Address"
                    name="emailid"
                    className="form-control"
                    value={employee.emailid}
                    onChange={handleInputChange}
                  />
                </div>

                <button className="btn btn-success" onClick={updateEmployee}>
                  Save
                </button>
                <button
                  className="btn btn-danger"
                  onClick={cancel}
                  style={{ marginLeft: "10px" }}
                >
                  Cancel
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UpdateEmployeeComponent;
