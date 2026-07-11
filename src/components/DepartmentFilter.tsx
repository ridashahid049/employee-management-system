type DepartmentFilterProps = {
  department: string;
  setDepartment: React.Dispatch<React.SetStateAction<string>>;
};

const DepartmentFilter = ({
  department,
  setDepartment,
}: DepartmentFilterProps) => {
  return (
    <div className="container mt-4">
      <div className="card shadow-sm border-0">
        <div className="card-body">
          <label className="form-label fw-semibold">
            Filter by Department
          </label>

          <select
            className="form-select"
            value={department}
            onChange={(e) => setDepartment(e.target.value)}
          >
            <option value="All">All Departments</option>
            <option value="IT">IT</option>
            <option value="HR">HR</option>
            <option value="Finance">Finance</option>
            <option value="Design">Design</option>
            <option value="Marketing">Marketing</option>
          </select>
        </div>
      </div>
    </div>
  );
};

export default DepartmentFilter;