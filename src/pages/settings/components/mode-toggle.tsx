import { Moon, Sun } from "lucide-react"

import { useTheme } from "@/components/theme-provider"
import { Label } from "../../../components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../../../components/ui/select"

export function ModeToggle() {
  const { theme, setTheme } = useTheme();

  return (
    <div>
      {/* Theme toggle Section */}
      <div className="bg-muted/50 rounded-lg p-2 flex flex-row items-center justify-between gap-2">
        {theme === "dark" ? (
          <Moon />
        ) : (
          <Sun />
        )}
        <Label className="text-base font-bold basis-4/5">Toggle theme</Label>
        <Select
          onValueChange={setTheme}
          defaultValue={theme}>
          <SelectTrigger className="w-45">
            <SelectValue placeholder="Theme" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="system">System</SelectItem>
            <SelectItem value="light">Light</SelectItem>
            <SelectItem value="dark">Dark</SelectItem>
          </SelectContent>
        </Select>
      </div>
    </div>
  )
}