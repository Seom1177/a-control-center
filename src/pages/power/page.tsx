import { useState } from "react";
import { Label } from "../../components/ui/label";
import { Slider } from "../../components/ui/slider";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../../components/ui/select";
import { Switch } from "../../components/ui/switch";

function PowerPage() {
  // TODO: get real value
    const [chargeValue, setChargeValue] = useState([100]);
    
  return (
    <div className="space-y-2">
      {/* Power Settings Header */}
      <div className="bg-primary/10 rounded-lg p-1 border-2 border-primary">
        <h1 className="text-2xl font-bold text-center">
          Power Settings
        </h1>
      </div>

      {/* Charge Limit Section */}
      <div className="bg-muted/50 rounded-lg p-2 flex flex-row items-center justify-between gap-2">
        <div className="flex flex-row items-center gap-2 basis-sm">
          <Label className="text-base font-bold basis-4/5">Charge limit</Label>
          {/* TODO: There is not a input number on Shdcn ui */}
          {/* <Input
            className="basis-1/4"
            type="text" 
            min={20} 
            max={100} 
            value={chargeValue[0]} 
            onChange={(e) => handleValueChange([Number(e.target.value)])}
          /> */}
          <span className="text-base font-medium basis-1/5">{chargeValue[0]}</span>
        </div>
        <Slider
          value={chargeValue}
          max={100}
          step={5}
          min={20}
          onValueChange={setChargeValue}
          className="basis-full"
        />
      </div>
      
      {/* Platform profile Section */}
      <div className="bg-muted/50 rounded-lg p-2 flex flex-row items-center justify-between gap-2">
        <Label className="text-base font-bold basis-4/5">Platform profile</Label>
        <Select
          defaultValue="Balanced">
          <SelectTrigger className="w-45">
            <SelectValue placeholder="Theme" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="Balanced">Balanced</SelectItem>
            <SelectItem value="Performance">Performance</SelectItem>
            <SelectItem value="Quiet">Quiet</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="bg-primary/10 rounded-lg p-1 border-2 border-primary">
        <h1 className="text-2xl font-bold text-center">
          Energy performance preference (EPP) Settings
        </h1>
      </div>
      <div className="flex items-center gap-2">
        <div className="grid flex-1 gap-2">
          <div className="bg-muted/50 rounded-lg p-2 flex flex-row items-center justify-between gap-2">
            <Label htmlFor="EPP-mode" className="text-base font-bold basis-4/5">
              Change EPP based on throttle policy
            </Label>
            <Switch id="EPP-mode" checked={true} />
          </div>
          <div className="bg-muted/50 rounded-lg p-2 flex flex-row items-center justify-between gap-2">
            <Label className="text-base font-bold">EPP for performance policy</Label>
            <Select
              defaultValue="Default">
              <SelectTrigger className="w-45 basis-4/12">
                <SelectValue placeholder="Theme" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Default">Default</SelectItem>
                <SelectItem value="Performance">Performance</SelectItem>
                <SelectItem value="BalancedPerformance">Balance performance</SelectItem>
                <SelectItem value="BalancedPower">Balance power</SelectItem>
                <SelectItem value="Power">Power</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="bg-muted/50 rounded-lg p-2 flex flex-row items-center justify-between gap-2">
            <Label className="text-base font-bold">EPP for balanced policy</Label>
            <Select
              defaultValue="BalancedPerformance">
              <SelectTrigger className="w-45 basis-4/12">
                <SelectValue placeholder="Theme" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Default">Default</SelectItem>
                <SelectItem value="Performance">Performance</SelectItem>
                <SelectItem value="BalancedPerformance">Balance performance</SelectItem>
                <SelectItem value="BalancedPower">Balance power</SelectItem>
                <SelectItem value="Power">Power</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="bg-muted/50 rounded-lg p-2 flex flex-row items-center justify-between gap-2">
            <Label className="text-base font-bold">EPP for power policy</Label>
            <Select
              defaultValue="Power">
              <SelectTrigger className="w-45 basis-4/12">
                <SelectValue placeholder="Theme" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Default">Default</SelectItem>
                <SelectItem value="Performance">Performance</SelectItem>
                <SelectItem value="BalancedPerformance">Balance performance</SelectItem>
                <SelectItem value="BalancedPower">Balance power</SelectItem>
                <SelectItem value="Power">Power</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="bg-primary/10 rounded-lg p-1 border-2 border-primary">
            <h1 className="text-2xl font-bold text-center">
              Throttle policy for power state
            </h1>
          </div>
          <div className="bg-muted/50 rounded-lg p-2 flex flex-row items-center justify-between gap-2">
            <Label className="text-base font-bold">Throttle policy on AC</Label>
            <Select
              defaultValue="Performance">
              <SelectTrigger className="w-45 basis-4/12">
                <SelectValue placeholder="Theme" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Balanced">Balanced</SelectItem>
                <SelectItem value="Performance">Performance</SelectItem>
                <SelectItem value="Quiet">Quiet</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="bg-muted/50 rounded-lg p-2 flex flex-row items-center justify-between gap-2">
            <Label className="text-base font-bold">Throttle policy on battery</Label>
            <Select
              defaultValue="Quiet">
              <SelectTrigger className="w-45 basis-4/12">
                <SelectValue placeholder="Theme" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Balanced">Balanced</SelectItem>
                <SelectItem value="Performance">Performance</SelectItem>
                <SelectItem value="Quiet">Quiet</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
      </div>

    </div>
  );
}

export default PowerPage;
