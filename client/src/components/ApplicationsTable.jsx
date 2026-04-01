function getBadgeClass(service) {
  switch (service) {
    case 'seguros':
      return 'badge badge-seguros';
    case 'prestamos':
      return 'badge badge-prestamos';
    case 'creditos':
      return 'badge badge-creditos';
    case 'tarjetas':
      return 'badge badge-tarjetas';
    default:
      return 'badge badge-otros';
  }
}

export default function ApplicationsTable({ applications }) {
  return (
    <div className="card">
      <h2>Registros almacenados</h2>

      {applications.length === 0 ? (
        <p>No hay registros almacenados.</p>
      ) : (
        <div className="table-wrapper">
          <table>
            <thead>
              <tr>
                <th>Nombre</th>
                <th>Email</th>
                <th>Teléfono</th>
                <th>Interés original</th>
                <th>Categoría</th>
              </tr>
            </thead>
            <tbody>
              {applications.map((item) => (
                <tr key={item.id}>
                  <td>{item.full_name}</td>
                  <td>{item.email || '-'}</td>
                  <td>{item.phone || '-'}</td>
                  <td>{item.service_interest}</td>
                  <td>
                    <span className={getBadgeClass(item.normalized_service)}>
                      {item.normalized_service}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}