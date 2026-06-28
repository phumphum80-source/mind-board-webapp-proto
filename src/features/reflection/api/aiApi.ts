import { invoke } from '@tauri-apps/api/core';

const isTauri = typeof window !== 'undefined' && (window as any).__TAURI_INTERNALS__ !== undefined;

export async function checkOllamaStatus(): Promise<string[]> {
  if (isTauri) {
    try {
      return await invoke<string[]>('check_ollama_status');
    } catch (e) {
      console.warn('Ollama server is not running or unreachable:', e);
      throw new Error('Ollama 서버에 연결할 수 없어. 로컬에 Ollama가 켜져있는지 확인해봐!');
    }
  }
  
  // Browser fallback (simulate Ollama server running with some models)
  return ['qwen2.5:7b', 'gemma:7b', 'llama3'];
}

export async function generateOllamaInsight(model: string, prompt: string): Promise<string> {
  if (isTauri) {
    try {
      return await invoke<string>('generate_ollama_insight', { model, prompt });
    } catch (e) {
      console.error('Failed to generate AI insight:', e);
      throw e;
    }
  }

  // Browser fallback (simulate AI response delay)
  await new Promise(resolve => setTimeout(resolve, 1500));
  return "오늘 하루를 가만히 들여다보니, 나를 짓누르던 무거운 고민들을 털어놓고 한결 가벼워진 마음이 느껴져. 스스로에 대해 아쉬운 부분이나 부족함이 먼저 보일 수도 있겠지만, 그 자체로도 충분히 아름답고 존재 가치 있는 하루였어. 내일은 조금 더 부드러운 마음으로 나 자신에게 맛있는 커피 한 잔 대접하는 여유를 주는 게 어떨까? 🩹☘️";
}

export async function unloadOllamaModel(model: string): Promise<void> {
  if (isTauri) {
    try {
      await invoke<void>('unload_ollama_model', { model });
    } catch (e) {
      console.error('Failed to unload model:', e);
    }
  }
}
