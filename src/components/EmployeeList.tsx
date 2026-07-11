import EmployeeCard from "./EmployeeCard";
import type { Employee } from "../types/Employee";

type EmployeeListProps = {
  employees: Employee[];
  onEdit: (employee: Employee) => void;
  onDelete: (id: number) => void;
};

const EmployeeList = ({
  employees,
  onEdit,
  onDelete,
}: EmployeeListProps) => {
  if (employees.length === 0) {
    return (
      <div className="container mt-4">
        <div className="alert alert-warning text-center">
          No employees found.
        </div>
      </div>
    );
  }

  return (
    <div className="container mt-4">
      <div className="row">
        {employees.map((employee) => (
          <EmployeeCard
            key={employee.id}
            employee={employee}
            onEdit={onEdit}
            onDelete={onDelete}
          />
        ))}
      </div>
    </div>
  );
};

export default EmployeeList;