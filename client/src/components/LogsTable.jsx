export default function LogsTable({ logs }) {
  return (
    <div className="card">
      <h2>Bitácora de sincronizaciones</h2>

      {logs.length === 0 ? (
        <p>No hay ejecuciones registradas.</p>
      ) : (
        <div className="table-wrapper">
          <table>
            <thead>
              <tr>
                <th>Fecha</th>
                <th>Estatus</th>
                <th>Duración</th>
                <th>Registros</th>
                <th>Mensaje</th>
              </tr>
            </thead>
            <tbody>
              {logs.map((log) => (
                <tr key={log.id}>
                  <td>{new Date(log.executed_at).toLocaleString()}</td>
                  <td>
                    <span
                      className={
                        log.status === 'success'
                          ? 'badge badge-success'
                          : 'badge badge-error'
                      }
                    >
                      {log.status}
                    </span>
                  </td>
                  <td>{log.duration_ms} ms</td>
                  <td>{log.records_count}</td>
                  <td>{log.message}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}