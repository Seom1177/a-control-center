import { useState } from "react";
import { Input } from "../../components/ui/input";
import { Button } from "../../components/ui/button";
import { invoke } from '@tauri-apps/api/core';

function HomePage() {
  const [greetMsg, setGreetMsg] = useState("");
  const [name, setName] = useState("");

  async function greet() {
    // Learn more about Tauri commands at https://tauri.app/develop/calling-rust/
    setGreetMsg(await invoke("greet", { name }));
  }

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
        <form
          onSubmit={(e) => {
            e.preventDefault();
            greet();
          }}
          className="flex gap-2"
        >
          <Input
            id="greet-input"
            onChange={(e) => setName(e.currentTarget.value)}
            placeholder="Enter a name..."
            className="flex-1 px-4 py-2 rounded-md border border-input bg-background"
          />
          <Button type="submit">Click me!!!</Button>
        </form>
        {greetMsg && <p className="text-center font-medium">{greetMsg}</p>}
      </div>
    </div>
  );
}

export default HomePage;

