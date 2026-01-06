import { ModeToggle } from "./components/mode-toggle";

function SettingsPage() {
  return (
    <div className="space-y-2">
      {/* Power Settings Header */}
      <div className="bg-primary/10 rounded-lg p-1 border-2 border-primary">
        <h1 className="text-2xl font-bold text-center">
          App settings
        </h1>
      </div>
      <ModeToggle />
    </div>
  );
}

export default SettingsPage;
