import { useEffect, useState } from "react";
import "./styles/style.css";

import Navbar from "./components/Navbar";
import Stats from "./components/Stats";
import SearchBar from "./components/SearchBar";
import DepartmentFilter from "./components/DepartmentFilter";
import EmployeeForm from "./components/EmployeeForm";
import EmployeeList from "./components/EmployeeList";

import { employees as initialEmployees } from "./data/employees";
import type { Employee } from "./types/Employee";

function App() {
  const [employees, setEmployees] = useState<Employee[]>([]);
  const [search, setSearch] = useState("");
const [department, setDepartment] = useState("All");

const [formData, setFormData] = useState<Employee>({
  id: 0,
  name: "",
  email: "",
  phone: "",
  department: "IT",
  position: "",
  salary: 0,
});

const [isEditing, setIsEditing] = useState(false);

useEffect(() => {
  setEmployees(initialEmployees);
}, []);
  // ...
    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (isEditing) {
      setEmployees((prev) =>
        prev.map((emp) =>
          emp.id === formData.id ? formData : emp
        )
      );

      setIsEditing(false);
    } else {
      const newEmployee: Employee = {
        ...formData,
        id: Date.now(),
      };

      setEmployees((prev) => [...prev, newEmployee]);
    }

    setFormData({
      id: 0,
      name: "",
      email: "",
      phone: "",
      department: "IT",
      position: "",
      salary: 0,
    });
  };

  const handleEdit = (employee: Employee) => {
    setFormData(employee);
    setIsEditing(true);
  };

  const handleDelete = (id: number) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this employee?"
    );

    if (confirmDelete) {
      setEmployees((prev) =>
        prev.filter((emp) => emp.id !== id)
      );
    }
  };

  const filteredEmployees = employees.filter((employee) => {
    const matchesSearch = employee.name
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesDepartment =
      department === "All" ||
      employee.department === department;

    return matchesSearch && matchesDepartment;
  });
    return (
    <>
      <Navbar />

      <Stats totalEmployees={filteredEmployees.length} />

      <SearchBar
        search={search}
        setSearch={setSearch}
      />

      <DepartmentFilter
        department={department}
        setDepartment={setDepartment}
      />

      <EmployeeForm
        formData={formData}
        setFormData={setFormData}
        handleSubmit={handleSubmit}
        isEditing={isEditing}
      />

      <EmployeeList
        employees={filteredEmployees}
        onEdit={handleEdit}
        onDelete={handleDelete}
      />
    </>
  );
}

export default App;