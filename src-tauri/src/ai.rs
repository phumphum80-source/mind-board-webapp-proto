use serde::{Deserialize, Serialize};

#[derive(Serialize, Deserialize, Debug, Clone)]
pub struct OllamaModel {
    pub name: String,
}

#[derive(Serialize, Deserialize, Debug, Clone)]
pub struct OllamaTagsResponse {
    pub models: Vec<OllamaModel>,
}

#[derive(Serialize, Deserialize, Debug, Clone)]
pub struct OllamaGenerateRequest {
    pub model: String,
    pub prompt: String,
    pub stream: bool,
    #[serde(skip_serializing_if = "Option::is_none")]
    pub keep_alive: Option<i32>,
}

#[derive(Serialize, Deserialize, Debug, Clone)]
pub struct OllamaGenerateResponse {
    pub response: String,
}

#[tauri::command]
pub fn check_ollama_status() -> Result<Vec<String>, String> {
    let response = ureq::get("http://localhost:11434/api/tags")
        .call()
        .map_err(|e| e.to_string())?;

    if response.status() == 200 {
        let tags: OllamaTagsResponse = response.into_json().map_err(|e| e.to_string())?;
        let model_names = tags.models.into_iter().map(|m| m.name).collect();
        Ok(model_names)
    } else {
        Err(format!("Ollama returned status {}", response.status()))
    }
}

#[tauri::command]
pub fn generate_ollama_insight(model: String, prompt: String) -> Result<String, String> {
    let request_body = OllamaGenerateRequest {
        model,
        prompt,
        stream: false,
        keep_alive: Some(300), // Keep in memory for 5 minutes
    };

    let response = ureq::post("http://localhost:11434/api/generate")
        .send_json(serde_json::to_value(request_body).map_err(|e| e.to_string())?)
        .map_err(|e| e.to_string())?;

    if response.status() == 200 {
        let gen_response: OllamaGenerateResponse = response.into_json().map_err(|e| e.to_string())?;
        Ok(gen_response.response)
    } else {
        Err(format!("Ollama returned status {}", response.status()))
    }
}

#[tauri::command]
pub fn unload_ollama_model(model: String) -> Result<(), String> {
    let request_body = OllamaGenerateRequest {
        model,
        prompt: "".to_string(),
        stream: false,
        keep_alive: Some(0), // Unload immediately
    };

    let response = ureq::post("http://localhost:11434/api/generate")
        .send_json(serde_json::to_value(request_body).map_err(|e| e.to_string())?)
        .map_err(|e| e.to_string())?;

    if response.status() == 200 {
        Ok(())
    } else {
        Err(format!("Failed to unload model, status: {}", response.status()))
    }
}
