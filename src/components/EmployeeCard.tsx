import type { Employee } from "../types/Employee";

type EmployeeCardProps = {
  employee: Employee;
  onEdit: (employee: Employee) => void;
  onDelete: (id: number) => void;
};

const EmployeeCard = ({
  employee,
  onEdit,
  onDelete,
}: EmployeeCardProps) => {
  return (
    <div className="col-lg-4 col-md-6 mb-4">
      <div className="card shadow-sm border-0 h-100">

        <div className="card-body">

          <div className="text-center mb-3">
            <div
              className="bg-primary text-white rounded-circle d-inline-flex justify-content-center align-items-center fw-bold"
              style={{
                width: "70px",
                height: "70px",
                fontSize: "24px",
              }}
            >
              {employee.name.charAt(0).toUpperCase()}
            </div>
          </div>

          <h4 className="text-center fw-bold">
            {employee.name}
          </h4>

          <hr />

          <p>
            <strong>Email:</strong> {employee.email}
          </p>

          <p>
            <strong>Phone:</strong> {employee.phone}
          </p>

          <p>
            <strong>Department:</strong> {employee.department}
          </p>

          <p>
            <strong>Position:</strong> {employee.position}
          </p>

          <p>
            <strong>Salary:</strong> Rs. {employee.salary}
          </p>

          <div className="d-flex justify-content-between mt-4">

            <button
              className="btn btn-warning"
              onClick={() => onEdit(employee)}
            >
              Edit
            </button>

            <button
              className="btn btn-danger"
              onClick={() => onDelete(employee.id)}
            >
              Delete
            </button>

          </div>
        </div>
      </div>
    </div>
  );
};

export default EmployeeCard;