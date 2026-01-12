import { invoke } from "@tauri-apps/api/core";

export interface SystemInfo {
  product_name: string;
  product_family: string;
  bios_version: string;
}

export const tauriApi = {
  // System Info
  getSystemInfo: () => invoke<SystemInfo>("get_system_info"),
};
