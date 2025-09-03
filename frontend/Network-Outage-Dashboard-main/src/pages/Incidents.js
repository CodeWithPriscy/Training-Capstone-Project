import { useState, useEffect } from 'react';
import IncidentTable from '../components/IncidentTable';

const Incidents = () => {
  const [incidents, setIncidents] = useState([]);
  const [filterStatus, setFilterStatus] = useState('all');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function fetchAllIncidents() {
      try {
        const res = await fetch('http://localhost:8096/api/incidents');
        if (!res.ok) throw new Error('Failed to fetch incidents');
        const data = await res.json();

        const mappedData = data.map((item) => ({
          incId: item.incId ?? item.inc_id ?? "-",
          region: item.region ?? "-",
          area: item.area ?? "-",
          severity: item.severity ?? "-",
          status: item.status ?? "-",
          startTime: item.startTime ?? item.start_time ?? "-",
          assignedEngineer:
            (item.assignedEngineer &&
              (item.assignedEngineer.engineerName || item.assignedEngineer.engId)) ||
            item.assigned_engineer_id ||
            "-",
        }));

        setIncidents(mappedData);
        setLoading(false);
      } catch (err) {
        setError('Could not load incidents');
        setLoading(false);
      }
    }
    fetchAllIncidents();
  }, []);

  if (loading)
    return (
      <div className="flex justify-center items-center min-h-screen text-xl font-semibold">
        Loading incidents...
      </div>
    );

  if (error)
    return (
      <div className="flex justify-center items-center min-h-screen text-red-600 font-semibold">
        Error: {error}
      </div>
    );

  const filteredIncidents =
    filterStatus === 'all'
      ? incidents
      : incidents.filter((inc) => inc.status.toLowerCase() === filterStatus.toLowerCase());

  return (
    <div className="p-8 bg-gray-100 min-h-screen">
      <h2 className="text-2xl font-bold mb-4">All Incidents</h2>

      <div className="mb-4">
        <select
          value={filterStatus}
          onChange={(e) => setFilterStatus(e.target.value)}
          className="px-4 py-2 border rounded text-gray-700"
        >
          <option value="all">All</option>
          <option value="pending">Pending</option>
          <option value="in_progress">In Progress</option>
          <option value="completed">Completed</option>
        </select>
      </div>

      <IncidentTable incidents={filteredIncidents} />
    </div>
  );
};

export default Incidents;
