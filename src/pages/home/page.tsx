import { useSystemInfo } from "../../hooks/useSystemInfo";

function HomePage() {
  const { systemInfo, error, loading } = useSystemInfo();

  if (loading) return <div>Cargando información del sistema...</div>;
  if (error) return <div className="text-destructive">Error: {error}</div>;
  if (!systemInfo) return null;
  return (
    <div className="space-y-2">
      {/* Power Settings Header */}
      <div className="bg-primary/10 rounded-lg p-1 border-2 border-primary">
        <h1 className="text-2xl font-bold text-center">
          Home
        </h1>
      </div>

      {/* Greet Section (temporal) */}
      <div className="space-y-4">
        <div>
          <span className="font-semibold">Product:</span> {systemInfo.product_name}
        </div>
        <div>
          <span className="font-semibold">Family:</span> {systemInfo.product_family}
        </div>
        <div>
          <span className="font-semibold">BIOS:</span> {systemInfo.bios_version}
        </div>
      </div>
    </div>
  );
}

export default HomePage;

