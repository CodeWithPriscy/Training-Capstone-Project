import React from 'react';

const IncidentTable = ({ incidents }) => {
  const getStatusBadge = (status) => {
    const baseStyle = {
      padding: '4px 8px',
      borderRadius: '12px',
      fontWeight: 'bold',
      fontSize: '12px',
      textTransform: 'uppercase',
      display: 'inline-block',
    };

    switch ((status || '').toLowerCase()) {
      case 'completed':
        return { ...baseStyle, backgroundColor: '#d1fae5', color: '#065f46' };
      case 'in_progress':
      case 'in progress':
        return { ...baseStyle, backgroundColor: '#dbeafe', color: '#1e3a8a' };
      case 'pending':
        return { ...baseStyle, backgroundColor: '#fef3c7', color: '#92400e' };
      default:
        return { ...baseStyle, backgroundColor: '#e5e7eb', color: '#374151' };
    }
  };

  return (
    <div className="overflow-x-auto bg-white shadow-md rounded-lg p-6">
      {incidents.length === 0 ? (
        <p className="text-gray-500">No incidents to display.</p>
      ) : (
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Incident ID
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Region
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Area
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Severity
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Status
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Start Time
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Assigned Engineer ID
              </th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {incidents.map((incident) => (
              <tr key={incident.incId}>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{incident.incId}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{incident.region}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{incident.area}</td>
                <td
                  className={`px-6 py-4 whitespace-nowrap text-sm font-semibold ${
                    incident.severity === 'High' ? 'text-red-600' : 'text-yellow-600'
                  }`}
                >
                  {incident.severity}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm">
                  <span style={getStatusBadge(incident.status)}>{incident.status}</span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                  {incident.startTime && incident.startTime !== '-'
                    ? new Date(incident.startTime).toLocaleString()
                    : '-'}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                  {incident.assignedEngineer}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default IncidentTable;
