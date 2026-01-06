import { useState } from "react";
import { Label } from "../../components/ui/label";
import { Slider } from "../../components/ui/slider";
import { Switch } from "../../components/ui/switch";

function ArmouryPage() {
  const [chargeValue, setChargeValue] = useState([100]);
    // const [greetMsg, setGreetMsg] = useState("");
    // const [name, setName] = useState("");
  
    // async function greet() {
    //   // Learn more about Tauri commands at https://tauri.app/develop/calling-rust/
    //   setGreetMsg(await invoke("greet", { name }));
    // }
  
    const handleValueChange = (values: number[]) => {
      setChargeValue(values);
    };
  return (
    <div className="space-y-2">
      {/* Armoury Settings Header */}
      <div className="bg-primary/10 rounded-lg p-1 border-2 border-primary">
        <h1 className="text-2xl font-bold text-center">
          Armoury Settings
        </h1>
      </div>

      <div className="flex flex-row gap-2">
        <div className="bg-muted/50 rounded-lg p-2 flex flex-row items-center justify-between gap-2 grow">
          <Label htmlFor="EPP-mode" className="text-base font-bold basis-4/5">
            Panel Overdrive
          </Label>
          <Switch id="EPP-mode" checked={true} />
        </div>
        <div className="bg-muted/50 rounded-lg p-2 flex flex-row items-center justify-between gap-2 grow">
          <Label htmlFor="EPP-mode" className="text-base font-bold basis-4/5">
            Post boot sound
          </Label>
          <Switch id="EPP-mode" checked={false} />
        </div>
      </div>

      <div className="bg-muted/50 rounded-lg p-2 flex flex-row items-center justify-between gap-2">
        <div className="flex flex-row items-center gap-2 basis-sm">
          <Label className="text-base font-bold basis-4/5">APU sustained power limit</Label>
          <span className="text-base font-medium basis-1/5">{chargeValue[0]}</span>
        </div>
        <Slider
          value={chargeValue}
          max={100}
          step={5}
          min={20}
          onValueChange={handleValueChange}
          className="basis-full"
        />
      </div>

      <div className="bg-muted/50 rounded-lg p-2 flex flex-row items-center justify-between gap-2">
        <div className="flex flex-row items-center gap-2 basis-sm">
          <Label className="text-base font-bold basis-4/5">Platform sustained power limit</Label>
          <span className="text-base font-medium basis-1/5">{chargeValue[0]}</span>
        </div>
        <Slider
          value={chargeValue}
          max={100}
          step={5}
          min={20}
          onValueChange={handleValueChange}
          className="basis-full"
        />
      </div>
    </div>
  );
}

export default ArmouryPage;
