import type { Employee } from "../types/Employee";

type EmployeeFormProps = {
  formData: Employee;
  setFormData: React.Dispatch<React.SetStateAction<Employee>>;
  handleSubmit: (e: React.FormEvent<HTMLFormElement>) => void;
  isEditing: boolean;
};

const EmployeeForm = ({
  formData,
  setFormData,
  handleSubmit,
  isEditing,
}: EmployeeFormProps) => {
  return (
    <div className="container mt-4">
      <div className="card shadow-sm border-0">
        <div className="card-body">

          <h3 className="text-primary fw-bold mb-4">
            {isEditing ? "Update Employee" : "Add New Employee"}
          </h3>

          <form onSubmit={handleSubmit}>

            <div className="row">

              <div className="col-md-6 mb-3">
                <label className="form-label">Employee Name</label>

                <input
                  type="text"
                  className="form-control"
                  placeholder="Enter employee name"
                  value={formData.name}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      name: e.target.value,
                    })
                  }
                  required
                />
              </div>

              <div className="col-md-6 mb-3">
                <label className="form-label">Email</label>

                <input
                  type="email"
                  className="form-control"
                  placeholder="Enter email"
                  value={formData.email}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      email: e.target.value,
                    })
                  }
                  required
                />
              </div>

              <div className="col-md-6 mb-3">
                <label className="form-label">Phone</label>

                <input
                  type="text"
                  className="form-control"
                  placeholder="03XXXXXXXXX"
                  value={formData.phone}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      phone: e.target.value,
                    })
                  }
                  required
                />
              </div>
                            <div className="col-md-6 mb-3">
                <label className="form-label">Department</label>

                <select
                  className="form-select"
                  value={formData.department}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      department: e.target.value,
                    })
                  }
                >
                  <option value="IT">IT</option>
                  <option value="HR">HR</option>
                  <option value="Finance">Finance</option>
                  <option value="Design">Design</option>
                  <option value="Marketing">Marketing</option>
                </select>
              </div>

              <div className="col-md-6 mb-3">
                <label className="form-label">Position</label>

                <input
                  type="text"
                  className="form-control"
                  placeholder="Enter position"
                  value={formData.position}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      position: e.target.value,
                    })
                  }
                  required
                />
              </div>

              <div className="col-md-6 mb-3">
                <label className="form-label">Salary</label>

                <input
                  type="number"
                  className="form-control"
                  placeholder="Enter salary"
                  value={formData.salary}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      salary: Number(e.target.value),
                    })
                  }
                  required
                />
              </div>
            </div>

            <button
              type="submit"
              className={`btn ${
                isEditing ? "btn-warning" : "btn-primary"
              } mt-3`}
            >
              {isEditing ? "Update Employee" : "Add Employee"}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default EmployeeForm;