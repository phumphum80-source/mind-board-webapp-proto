mod db;
mod ai;

use tauri::Manager;

#[cfg_attr(mobile, tauri::mobile_entry_point)]
pub fn run() {
    tauri::Builder::default()
        .plugin(tauri_plugin_opener::init())
        .setup(|app| {
            let app_data_dir = app.path().app_data_dir().expect("Failed to get app data dir");
            std::fs::create_dir_all(&app_data_dir).expect("Failed to create app data dir");
            let db_path = app_data_dir.join("mindboard.db");
            
            let conn = rusqlite::Connection::open(db_path).expect("Failed to open database");
            db::init_db(&conn).expect("Failed to initialize database schema");
            
            app.manage(db::DbState(std::sync::Mutex::new(conn)));
            Ok(())
        })
        .on_window_event(|_window, event| {
            if let tauri::WindowEvent::Destroyed = event {
                // Free VRAM/RAM by unloading models on app close
                let _ = ai::unload_ollama_model("qwen3:8b".to_string());
                let _ = ai::unload_ollama_model("gemma4:12b".to_string());
                let _ = ai::unload_ollama_model("qwen2.5:7b".to_string());
                let _ = ai::unload_ollama_model("llama3".to_string());
            }
        })
        .invoke_handler(tauri::generate_handler![
            db::save_diary,
            db::get_diaries,
            db::delete_diary,
            db::get_questions,
            db::add_question,
            db::toggle_question_favorite,
            db::get_themes,
            db::get_diary_themes,
            db::search_diaries,
            db::toggle_billboard,
            ai::check_ollama_status,
            ai::generate_ollama_insight,
            ai::unload_ollama_model
        ])
        .run(tauri::generate_context!())
        .expect("error while running tauri application");
}
