pub mod system;

#[tauri::command]
pub fn get_system_info() -> Result<serde_json::Value, String> {
    Ok(serde_json::json!({
        "product_name": system::get_product_name().unwrap_or_default(),
        "product_family": system::get_product_family().unwrap_or_default(),
        "bios_version": system::get_bios_version().unwrap_or_default(),
    }))
}