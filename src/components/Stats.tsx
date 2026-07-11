type StatsProps = {
  totalEmployees: number;
};

const Stats = ({ totalEmployees }: StatsProps) => {
  return (
    <div className="container mt-4">
      <div className="card shadow-sm border-0">
        <div className="card-body text-center">
          <h4 className="fw-bold text-primary">Employee Statistics</h4>

          <h2 className="display-5 fw-bold mt-3">
            {totalEmployees}
          </h2>

          <p className="text-muted mb-0">
            Total Employees
          </p>
        </div>
      </div>
    </div>
  );
};

export default Stats;