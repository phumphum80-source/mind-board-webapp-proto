use rusqlite::{params, Connection};
use serde::{Deserialize, Serialize};
use std::sync::Mutex;

pub struct DbState(pub Mutex<Connection>);

#[derive(Debug, Serialize, Deserialize, Clone)]
pub struct Diary {
    pub id: Option<i64>,
    pub date: String,
    pub one_line_thought: Option<String>,
    pub energy: Option<i32>,
    pub focus: Option<i32>,
    pub mood: Option<i32>,
    pub sleep: Option<i32>,
    pub energy_positive: Option<String>,
    pub energy_negative: Option<String>,
    pub meaningful_moment: Option<String>,
    pub success: Option<String>,
    pub improvement: Option<String>,
    pub tomorrow_insight: Option<String>,
    pub question_id: Option<i64>,
    pub question_answer: Option<String>,
    pub youtube: Option<String>,
    pub created_at: Option<String>,
    pub updated_at: Option<String>,
    pub deleted_at: Option<String>,
}

#[derive(Debug, Serialize, Deserialize, Clone)]
pub struct Question {
    pub id: Option<i64>,
    pub category: Option<String>,
    pub content: String,
    pub is_favorite: i32,
    pub created_at: Option<String>,
    pub updated_at: Option<String>,
}

#[derive(Debug, Serialize, Deserialize, Clone)]
pub struct Theme {
    pub id: Option<i64>,
    pub name: String,
    pub confidence: f64,
    pub last_detected: String,
    pub updated_at: String,
}

pub fn init_db(conn: &Connection) -> Result<(), rusqlite::Error> {
    conn.execute(
        "CREATE TABLE IF NOT EXISTS diaries (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            date TEXT NOT NULL,
            one_line_thought TEXT,
            energy INTEGER,
            focus INTEGER,
            mood INTEGER,
            sleep INTEGER,
            energy_positive TEXT,
            energy_negative TEXT,
            meaningful_moment TEXT,
            success TEXT,
            improvement TEXT,
            tomorrow_insight TEXT,
            question_id INTEGER,
            question_answer TEXT,
            youtube TEXT,
            created_at TEXT,
            updated_at TEXT,
            deleted_at TEXT
        )",
        [],
    )?;

    conn.execute(
        "CREATE TABLE IF NOT EXISTS questions (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            category TEXT,
            content TEXT NOT NULL,
            is_favorite INTEGER DEFAULT 0,
            created_at TEXT,
            updated_at TEXT
        )",
        [],
    )?;

    conn.execute(
        "CREATE TABLE IF NOT EXISTS themes (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            name TEXT NOT NULL,
            confidence REAL,
            last_detected TEXT,
            updated_at TEXT
        )",
        [],
    )?;

    conn.execute(
        "CREATE TABLE IF NOT EXISTS diary_themes (
            diary_id INTEGER,
            theme_id INTEGER,
            PRIMARY KEY(diary_id, theme_id),
            FOREIGN KEY(diary_id) REFERENCES diaries(id),
            FOREIGN KEY(theme_id) REFERENCES themes(id)
        )",
        [],
    )?;

    // Seeding initial questions if empty
    let count: i64 = conn.query_row("SELECT COUNT(*) FROM questions", [], |row| row.get(0))?;
    if count == 0 {
        let initial_questions = vec![
            ("daily", "오늘 당신이 자신을 위해 한 가장 친절한 일은 무엇인가요?"),
            ("daily", "오늘 하루 중 가장 마음이 가벼웠던 순간은 언제인가요?"),
            ("daily", "오늘 누군가에게 들은 말 중 기억에 남는 한마디가 있나요?"),
            ("daily", "오늘 있었던 작은 성취나 잘 해낸 일은 무엇인가요?"),
            ("daily", "오늘 나를 힘들게 했던 감정을 한 단어로 요약한다면?"),
            ("weekly", "이번 주를 돌아보며 나 자신에게 칭찬하고 싶은 행동은 무엇인가요?"),
            ("weekly", "이번 주에 새롭게 시도해보았거나 배운 점이 있나요?"),
            ("weekly", "이번 주에 고마웠던 주변 사람들과 그 이유는 무엇인가요?"),
            ("monthly", "이번 달의 나를 대표하는 세 가지 키워드는 무엇인가요?"),
            ("monthly", "이번 달에 겪은 가장 큰 변화와 그 변화가 내게 준 배움은 무엇인가요?"),
        ];
        let now = chrono::Local::now().to_rfc3339();
        for (cat, content) in initial_questions {
            conn.execute(
                "INSERT INTO questions (category, content, is_favorite, created_at, updated_at) 
                 VALUES (?1, ?2, 0, ?3, ?4)",
                params![cat, content, now, now],
            )?;
        }
    }

    Ok(())
}

#[tauri::command]
pub fn save_diary(state: tauri::State<DbState>, diary: Diary) -> Result<i64, String> {
    let conn = state.0.lock().map_err(|e| e.to_string())?;
    
    let now = chrono::Local::now().to_rfc3339();
    
    if let Some(id) = diary.id {
        conn.execute(
            "UPDATE diaries SET 
                date = ?1,
                one_line_thought = ?2,
                energy = ?3,
                focus = ?4,
                mood = ?5,
                sleep = ?6,
                energy_positive = ?7,
                energy_negative = ?8,
                meaningful_moment = ?9,
                success = ?10,
                improvement = ?11,
                tomorrow_insight = ?12,
                question_id = ?13,
                question_answer = ?14,
                youtube = ?15,
                updated_at = ?16
            WHERE id = ?17",
            params![
                diary.date,
                diary.one_line_thought,
                diary.energy,
                diary.focus,
                diary.mood,
                diary.sleep,
                diary.energy_positive,
                diary.energy_negative,
                diary.meaningful_moment,
                diary.success,
                diary.improvement,
                diary.tomorrow_insight,
                diary.question_id,
                diary.question_answer,
                diary.youtube,
                now,
                id
            ],
        ).map_err(|e| e.to_string())?;
        
        // CLEAR old themes and re-extract
        let _ = conn.execute("DELETE FROM diary_themes WHERE diary_id = ?1", params![id]);
        let _ = extract_and_save_themes(&conn, id, &diary);
        
        Ok(id)
    } else {
        conn.execute(
            "INSERT INTO diaries (
                date, one_line_thought, energy, focus, mood, sleep, 
                energy_positive, energy_negative, meaningful_moment, 
                success, improvement, tomorrow_insight, question_id, 
                question_answer, youtube, created_at, updated_at
            ) VALUES (?1, ?2, ?3, ?4, ?5, ?6, ?7, ?8, ?9, ?10, ?11, ?12, ?13, ?14, ?15, ?16, ?17)",
            params![
                diary.date,
                diary.one_line_thought,
                diary.energy,
                diary.focus,
                diary.mood,
                diary.sleep,
                diary.energy_positive,
                diary.energy_negative,
                diary.meaningful_moment,
                diary.success,
                diary.improvement,
                diary.tomorrow_insight,
                diary.question_id,
                diary.question_answer,
                diary.youtube,
                now,
                now
            ],
        ).map_err(|e| e.to_string())?;
        let last_id = conn.last_insert_rowid();
        
        let _ = extract_and_save_themes(&conn, last_id, &diary);
        
        Ok(last_id)
    }
}

#[tauri::command]
pub fn get_diaries(state: tauri::State<DbState>) -> Result<Vec<Diary>, String> {
    let conn = state.0.lock().map_err(|e| e.to_string())?;
    let mut stmt = conn
        .prepare("SELECT id, date, one_line_thought, energy, focus, mood, sleep, 
                         energy_positive, energy_negative, meaningful_moment, 
                         success, improvement, tomorrow_insight, question_id, 
                         question_answer, youtube, created_at, updated_at, deleted_at 
                  FROM diaries 
                  WHERE deleted_at IS NULL 
                  ORDER BY date DESC")
        .map_err(|e| e.to_string())?;
    
    let diaries_iter = stmt.query_map([], |row| {
        Ok(Diary {
            id: Some(row.get(0)?),
            date: row.get(1)?,
            one_line_thought: row.get(2)?,
            energy: row.get(3)?,
            focus: row.get(4)?,
            mood: row.get(5)?,
            sleep: row.get(6)?,
            energy_positive: row.get(7)?,
            energy_negative: row.get(8)?,
            meaningful_moment: row.get(9)?,
            success: row.get(10)?,
            improvement: row.get(11)?,
            tomorrow_insight: row.get(12)?,
            question_id: row.get(13)?,
            question_answer: row.get(14)?,
            youtube: row.get(15)?,
            created_at: row.get(16)?,
            updated_at: row.get(17)?,
            deleted_at: row.get(18)?,
        })
    }).map_err(|e| e.to_string())?;
    
    let mut diaries = Vec::new();
    for diary in diaries_iter {
        diaries.push(diary.map_err(|e| e.to_string())?);
    }
    
    Ok(diaries)
}

#[tauri::command]
pub fn delete_diary(state: tauri::State<DbState>, id: i64) -> Result<(), String> {
    let conn = state.0.lock().map_err(|e| e.to_string())?;
    let now = chrono::Local::now().to_rfc3339();
    conn.execute(
        "UPDATE diaries SET deleted_at = ?1 WHERE id = ?2",
        params![now, id],
    ).map_err(|e| e.to_string())?;
    Ok(())
}

#[tauri::command]
pub fn get_questions(state: tauri::State<DbState>) -> Result<Vec<Question>, String> {
    let conn = state.0.lock().map_err(|e| e.to_string())?;
    let mut stmt = conn
        .prepare("SELECT id, category, content, is_favorite, created_at, updated_at 
                  FROM questions 
                  ORDER BY id ASC")
        .map_err(|e| e.to_string())?;
    
    let iter = stmt.query_map([], |row| {
        Ok(Question {
            id: Some(row.get(0)?),
            category: row.get(1)?,
            content: row.get(2)?,
            is_favorite: row.get(3)?,
            created_at: row.get(4)?,
            updated_at: row.get(5)?,
        })
    }).map_err(|e| e.to_string())?;
    
    let mut list = Vec::new();
    for q in iter {
        list.push(q.map_err(|e| e.to_string())?);
    }
    Ok(list)
}

#[tauri::command]
pub fn add_question(state: tauri::State<DbState>, category: String, content: String) -> Result<i64, String> {
    let conn = state.0.lock().map_err(|e| e.to_string())?;
    let now = chrono::Local::now().to_rfc3339();
    conn.execute(
        "INSERT INTO questions (category, content, is_favorite, created_at, updated_at) 
         VALUES (?1, ?2, 0, ?3, ?4)",
        params![category, content, now, now],
    ).map_err(|e| e.to_string())?;
    Ok(conn.last_insert_rowid())
}

#[tauri::command]
pub fn toggle_question_favorite(state: tauri::State<DbState>, id: i64) -> Result<(), String> {
    let conn = state.0.lock().map_err(|e| e.to_string())?;
    let now = chrono::Local::now().to_rfc3339();
    conn.execute(
        "UPDATE questions SET 
            is_favorite = 1 - is_favorite,
            updated_at = ?1
         WHERE id = ?2",
        params![now, id],
    ).map_err(|e| e.to_string())?;
    Ok(())
}

pub fn extract_and_save_themes(conn: &Connection, diary_id: i64, diary: &Diary) -> Result<(), rusqlite::Error> {
    let mut combined_text = String::new();
    if let Some(ref val) = diary.one_line_thought { combined_text.push_str(val); }
    if let Some(ref val) = diary.energy_positive { combined_text.push_str(val); }
    if let Some(ref val) = diary.energy_negative { combined_text.push_str(val); }
    if let Some(ref val) = diary.meaningful_moment { combined_text.push_str(val); }
    if let Some(ref val) = diary.success { combined_text.push_str(val); }
    if let Some(ref val) = diary.improvement { combined_text.push_str(val); }
    if let Some(ref val) = diary.tomorrow_insight { combined_text.push_str(val); }
    if let Some(ref val) = diary.question_answer { combined_text.push_str(val); }
    let combined_text = combined_text.to_lowercase();

    let rules = vec![
        ("자기계발 / 학습", vec!["공부", "배움", "개발", "프로그래밍", "코딩", "독서", "강의", "연습"], 0.90),
        ("인간관계 / 소통", vec!["친구", "대화", "가족", "동료", "소통", "사람", "이야기", "연인"], 0.85),
        ("번아웃 / 멘탈 관리", vec!["힘들", "피곤", "지침", "스트레스", "우울", "쉬고 싶", "고민", "걱정"], 0.95),
        ("신체 건강 / 운동", vec!["운동", "헬스", "산책", "달리기", "러닝", "건강", "식단", "요가", "수영"], 0.80),
        ("일상의 소소한 행복", vec!["커피", "카페", "맛집", "영화", "여행", "휴식", "행복", "맛있는"], 0.75),
    ];

    let now = chrono::Local::now().to_rfc3339();

    for (name, keywords, base_confidence) in rules {
        let mut matched = false;
        for kw in keywords {
            if combined_text.contains(kw) {
                matched = true;
                break;
            }
        }

        if matched {
            // Find or create theme
            let mut stmt = conn.prepare("SELECT id FROM themes WHERE name = ?1")?;
            let mut rows = stmt.query([name])?;
            let theme_id = if let Some(row) = rows.next()? {
                Some(row.get::<_, i64>(0)?)
            } else {
                None
            };

            let id = match theme_id {
                Some(id) => {
                    // Update theme confidence and last_detected
                    conn.execute(
                        "UPDATE themes SET confidence = MIN(1.0, confidence + 0.05), last_detected = ?1, updated_at = ?2 WHERE id = ?3",
                        params![now, now, id],
                    )?;
                    id
                }
                None => {
                    conn.execute(
                        "INSERT INTO themes (name, confidence, last_detected, updated_at) VALUES (?1, ?2, ?3, ?4)",
                        params![name, base_confidence, now, now],
                    )?;
                    conn.last_insert_rowid()
                }
            };

            // Link to diary
            conn.execute(
                "INSERT OR IGNORE INTO diary_themes (diary_id, theme_id) VALUES (?1, ?2)",
                params![diary_id, id],
            )?;
        }
    }

    Ok(())
}

#[tauri::command]
pub fn get_themes(state: tauri::State<DbState>) -> Result<Vec<Theme>, String> {
    let conn = state.0.lock().map_err(|e| e.to_string())?;
    let mut stmt = conn
        .prepare("SELECT id, name, confidence, last_detected, updated_at FROM themes ORDER BY confidence DESC")
        .map_err(|e| e.to_string())?;
    
    let iter = stmt.query_map([], |row| {
        Ok(Theme {
            id: Some(row.get(0)?),
            name: row.get(1)?,
            confidence: row.get(2)?,
            last_detected: row.get(3)?,
            updated_at: row.get(4)?,
        })
    }).map_err(|e| e.to_string())?;
    
    let mut list = Vec::new();
    for t in iter {
        list.push(t.map_err(|e| e.to_string())?);
    }
    Ok(list)
}

#[tauri::command]
pub fn get_diary_themes(state: tauri::State<DbState>, diary_id: i64) -> Result<Vec<Theme>, String> {
    let conn = state.0.lock().map_err(|e| e.to_string())?;
    let mut stmt = conn
        .prepare("SELECT t.id, t.name, t.confidence, t.last_detected, t.updated_at 
                  FROM themes t 
                  INNER JOIN diary_themes dt ON t.id = dt.theme_id 
                  WHERE dt.diary_id = ?1")
        .map_err(|e| e.to_string())?;
    
    let iter = stmt.query_map([diary_id], |row| {
        Ok(Theme {
            id: Some(row.get(0)?),
            name: row.get(1)?,
            confidence: row.get(2)?,
            last_detected: row.get(3)?,
            updated_at: row.get(4)?,
        })
    }).map_err(|e| e.to_string())?;
    
    let mut list = Vec::new();
    for t in iter {
        list.push(t.map_err(|e| e.to_string())?);
    }
    Ok(list)
}

#[tauri::command]
pub fn search_diaries(state: tauri::State<DbState>, query: String) -> Result<Vec<Diary>, String> {
    let conn = state.0.lock().map_err(|e| e.to_string())?;
    let match_query = format!("%{}%", query);
    
    let mut stmt = conn
        .prepare("SELECT id, date, one_line_thought, energy, focus, mood, sleep, 
                         energy_positive, energy_negative, meaningful_moment, 
                         success, improvement, tomorrow_insight, question_id, 
                         question_answer, youtube, created_at, updated_at, deleted_at 
                  FROM diaries 
                  WHERE deleted_at IS NULL AND (
                      one_line_thought LIKE ?1 OR
                      energy_positive LIKE ?2 OR
                      energy_negative LIKE ?3 OR
                      meaningful_moment LIKE ?4 OR
                      success LIKE ?5 OR
                      improvement LIKE ?6 OR
                      tomorrow_insight LIKE ?7 OR
                      question_answer LIKE ?8
                  )
                  ORDER BY date DESC")
        .map_err(|e| e.to_string())?;
    
    let diaries_iter = stmt.query_map(
        params![
            match_query,
            match_query,
            match_query,
            match_query,
            match_query,
            match_query,
            match_query,
            match_query
        ],
        |row| {
            Ok(Diary {
                id: Some(row.get(0)?),
                date: row.get(1)?,
                one_line_thought: row.get(2)?,
                energy: row.get(3)?,
                focus: row.get(4)?,
                mood: row.get(5)?,
                sleep: row.get(6)?,
                energy_positive: row.get(7)?,
                energy_negative: row.get(8)?,
                meaningful_moment: row.get(9)?,
                success: row.get(10)?,
                improvement: row.get(11)?,
                tomorrow_insight: row.get(12)?,
                question_id: row.get(13)?,
                question_answer: row.get(14)?,
                youtube: row.get(15)?,
                created_at: row.get(16)?,
                updated_at: row.get(17)?,
                deleted_at: row.get(18)?,
            })
        },
    ).map_err(|e| e.to_string())?;
    
    let mut diaries = Vec::new();
    for diary in diaries_iter {
        diaries.push(diary.map_err(|e| e.to_string())?);
    }
    
    Ok(diaries)
}

#[tauri::command]
pub fn toggle_billboard(app: tauri::AppHandle, open: bool) -> Result<(), String> {
    use tauri::Manager;
    let window = app.get_webview_window("billboard");
    if open {
        if window.is_none() {
            let _ = tauri::WebviewWindowBuilder::new(
                &app,
                "billboard",
                tauri::WebviewUrl::App("index.html?window=billboard".into())
            )
            .title("MindBoard Billboard")
            .inner_size(800.0, 60.0)
            .resizable(false)
            .decorations(false)
            .transparent(true)
            .always_on_top(true)
            .build()
            .map_err(|e| e.to_string())?;
        } else {
            let w = window.unwrap();
            let _ = w.show().map_err(|e| e.to_string())?;
            let _ = w.set_focus().map_err(|e| e.to_string())?;
        }
    } else {
        if let Some(w) = window {
            let _ = w.close().map_err(|e| e.to_string())?;
        }
    }
    Ok(())
}


