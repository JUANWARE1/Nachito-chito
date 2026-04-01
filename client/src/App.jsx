import { useEffect, useState } from 'react';
import api from './services/api';
import SyncButton from './components/SyncButton';
import LogsTable from './components/LogsTable';
import ApplicationsTable from './components/ApplicationsTable';
import './index.css';

export default function App() {
  const [logs, setLogs] = useState([]);
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');

  const fetchData = async () => {
    try {
      const [logsRes, applicationsRes] = await Promise.all([
        api.get('/logs'),
        api.get('/applications'),
      ]);

      setLogs(logsRes.data);
      setApplications(applicationsRes.data);
    } catch (error) {
      setMessage('Error al cargar datos');
    }
  };

  const handleSync = async () => {
    try {
      setLoading(true);
      setMessage('');

      const response = await api.post('/sync');

      setMessage(
        `${response.data.message} | Registros procesados: ${response.data.records_count}`,
      );

      await fetchData();
    } catch (error) {
      setMessage(error.response?.data?.message || 'Error al sincronizar');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  return (
    <div className="container">
      <header className="hero">
        <h1>Nachito Chito</h1>
        <p>
          Nachito Chito es una empresa del sector fintech especializada en ofrecer soluciones financieras 
          como créditos, seguros, préstamos y tarjetas de crédito, 
          mediante procesos ágiles, accesibles y orientados a las necesidades de sus clientes.
        </p>

        <SyncButton onSync={handleSync} loading={loading} />

        {message && <div className="message">{message}</div>}
      </header>

      <LogsTable logs={logs} />
      <ApplicationsTable applications={applications} />
    </div>
  );
}