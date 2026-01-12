use std::fs;

pub fn get_product_name() -> Result<String, String> {
    fs::read_to_string("/sys/class/dmi/id/product_name")
        .map(|content| content.trim().to_string())
        .map_err(|e| format!("Error reading product_name: {}", e))
}

pub fn get_product_family() -> Result<String, String> {
    fs::read_to_string("/sys/class/dmi/id/product_family")
        .map(|content| content.trim().to_string())
        .map_err(|e| format!("Error reading product_family: {}", e))
}

pub fn get_bios_version() -> Result<String, String> {
    fs::read_to_string("/sys/class/dmi/id/bios_version")
        .map(|content| content.trim().to_string())
        .map_err(|e| format!("Error reading bios_version: {}", e))
}