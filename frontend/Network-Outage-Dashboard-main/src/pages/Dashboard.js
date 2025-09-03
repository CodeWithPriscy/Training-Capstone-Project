import { useState, useEffect } from 'react';
import IncidentTable from '../components/IncidentTable';
import MapView from '../components/MapView';

const Dashboard = () => {
  const [incidentsToday, setIncidentsToday] = useState([]);
  const [incidentsPending, setIncidentsPending] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('today');
  const [error, setError] = useState(null);

  useEffect(() => {
    async function fetchIncidents() {
      try {
        const [todayRes, pendingRes] = await Promise.all([
          fetch('http://localhost:8100/api/admin/dashboard/today-incidents'),
          fetch('http://localhost:8100/api/admin/dashboard/pending-incidents'),
        ]);
        if (!todayRes.ok || !pendingRes.ok) throw new Error('Failed to fetch incidents');

        const todayData = await todayRes.json();
        const pendingData = await pendingRes.json();

        const mapIncidents = (data) => data.map((item) => ({
          incId: item.incId ?? item.inc_id ?? "-",
          region: item.region ?? "-",
          area: item.area ?? "-",
          severity: item.severity ?? "-",
    status: item.status ?? "-",
    startTime: item.startTime ?? item.start_time ?? "-",
    assignedEngineer:
      item.assignedEngineerName ||
      (item.assignedEngineer && item.assignedEngineer.engineerName) ||
      (item.assignedEngineer && item.assignedEngineer.engId) ||
      item.assigned_engineer_id ||
      "-",
  }));


        setIncidentsToday(mapIncidents(todayData));
        setIncidentsPending(mapIncidents(pendingData));
        setLoading(false);
      } catch (err) {
        setError('Could not fetch incidents');
        setLoading(false);
      }
    }
    fetchIncidents();
  }, []);

  if (loading)
    return <div className="flex justify-center items-center min-h-screen text-xl font-semibold">Loading incidents...</div>;

  if (error)
    return <div className="flex justify-center items-center min-h-screen text-red-600 font-semibold">Error: {error}</div>;

  const displayedIncidents = filter === 'today' ? incidentsToday : incidentsPending;

  return (
    <div className="p-8 space-y-8 bg-gray-100 min-h-screen flex flex-col">
      <div className="flex-grow flex-shrink-0 h-[600px]">
        <MapView incidents={displayedIncidents} />
      </div>

      <div className="flex gap-4 justify-end mb-4">
        <button
          onClick={() => setFilter('today')}
          className={`px-4 py-2 rounded font-semibold ${filter === 'today' ? 'bg-blue-600 text-white' : 'bg-gray-200 text-gray-700'}`}
        >
          Today's Incidents
        </button>
        <button
          onClick={() => setFilter('pending')}
          className={`px-4 py-2 rounded font-semibold ${filter === 'pending' ? 'bg-blue-600 text-white' : 'bg-gray-200 text-gray-700'}`}
        >
          Pending Last 7 Days
        </button>
      </div>

      <IncidentTable incidents={displayedIncidents} />
    </div>
  );
};

export default Dashboard;
