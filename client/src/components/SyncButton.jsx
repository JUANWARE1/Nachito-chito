export default function SyncButton({ onSync, loading }) {
  return (
    <button onClick={onSync} disabled={loading} className="sync-button">
      {loading ? 'Sincronizando...' : 'Ejecutar sincronización'}
    </button>
  );
}