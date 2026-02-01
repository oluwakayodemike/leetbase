export interface LocalSubmission {
  problemId: string;
  submissionId: string;
  language: string;
  code: string;
}

export class IndexedDBService {
  private static readonly DB_NAME = "LeetCode-problems";
  private static readonly STORE_NAME = "problem_code";

  // Check if we're running in a content script context (on leetcode.com)
  private static isContentScriptContext(): boolean {
    try {
      return window.location.hostname.includes("leetcode.com");
    } catch {
      return false;
    }
  }

  // Get all submissions - works from content script or via message passing
  static async getAllLocalSubmissions(): Promise<LocalSubmission[]> {
    // If we're in a content script on leetcode.com, read directly
    if (this.isContentScriptContext()) {
      return this.readDirectlyFromIndexedDB();
    }

    // Otherwise, send message to leetcode.com tabs
    return this.readViaMessagePassing();
  }

  // Direct IndexedDB read (for content script)
  private static async readDirectlyFromIndexedDB(): Promise<LocalSubmission[]> {
    return new Promise((resolve, reject) => {
      const request = indexedDB.open(this.DB_NAME);

      request.onerror = () => {
        console.error("Failed to open IndexedDB");
        resolve([]); // Return empty array on error
      };

      request.onsuccess = (event) => {
        const db = (event.target as IDBOpenDBRequest).result;

        if (!db.objectStoreNames.contains(this.STORE_NAME)) {
          console.log("problem_code store not found");
          db.close();
          resolve([]);
          return;
        }

        try {
          const transaction = db.transaction([this.STORE_NAME], "readonly");
          const store = transaction.objectStore(this.STORE_NAME);
          const getAllRequest = store.getAll();
          const getAllKeysRequest = store.getAllKeys();

          let codes: string[] = [];
          let keys: IDBValidKey[] = [];

          getAllRequest.onsuccess = () => {
            codes = getAllRequest.result;
          };

          getAllKeysRequest.onsuccess = () => {
            keys = getAllKeysRequest.result;
          };

          transaction.oncomplete = () => {
            const submissions: LocalSubmission[] = [];

            console.log(`📊 Processing ${keys.length} IndexedDB entries...`);

            for (let i = 0; i < keys.length; i++) {
              const key = keys[i] as string;
              const code = codes[i];

              // Skip entries with -updated-time suffix (these are timestamps)
              if (key && key.includes("-updated-time")) {
                console.log(`  ⏭️  Skipping timestamp entry: ${key}`);
                continue;
              }

              // Only process if key and code exist, and code is a string (not a number/timestamp)
              if (key && code && typeof code === "string") {
                const parsed = this.parseKey(key);
                if (parsed) {
                  console.log(
                    `  ✅ Parsed key "${key}" -> Problem ID: ${parsed.problemId}, Language: ${parsed.language}`
                  );
                  submissions.push({
                    ...parsed,
                    code,
                  });
                } else {
                  console.warn(`  ⚠️  Failed to parse key: ${key}`);
                }
              } else if (key) {
                console.log(`  ⏭️  Skipping non-code entry: ${key} (type: ${typeof code})`);
              }
            }

            console.log(
              `✅ Successfully parsed ${submissions.length} valid submissions from IndexedDB`
            );
            db.close();
            resolve(submissions);
          };

          transaction.onerror = () => {
            console.error("Transaction error");
            db.close();
            resolve([]);
          };
        } catch (error) {
          console.error("Failed to read from IndexedDB:", error);
          db.close();
          resolve([]);
        }
      };
    });
  }

  // Read via message passing (for background/popup)
  private static async readViaMessagePassing(): Promise<LocalSubmission[]> {
    try {
      // Find all leetcode.com tabs
      const tabs = await chrome.tabs.query({ url: "https://leetcode.com/*" });

      if (tabs.length === 0) {
        console.log("No LeetCode tabs found, IndexedDB not accessible");
        return [];
      }

      // Try the first tab
      const tab = tabs[0];
      const response = await chrome.tabs.sendMessage(tab.id!, {
        type: "READ_INDEXEDDB",
      });

      if (response?.success) {
        const submissions = response.submissions || [];

        // Filter out -updated-time entries and non-string values
        return submissions.filter((sub: LocalSubmission) => {
          const key = `${sub.problemId}_${sub.submissionId}_${sub.language}`;
          return !key.includes("-updated-time") && typeof sub.code === "string";
        });
      }

      return [];
    } catch (error) {
      console.error("Failed to read IndexedDB via message passing:", error);
      return [];
    }
  }

  static async getSubmissionCode(
    problemId: string,
    submissionId: string,
    language: string
  ): Promise<string | null> {
    // If in content script, read directly
    if (this.isContentScriptContext()) {
      return this.readCodeDirectly(problemId, submissionId, language);
    }

    // Otherwise, send message
    try {
      const tabs = await chrome.tabs.query({ url: "https://leetcode.com/*" });
      if (tabs.length === 0) return null;

      const response = await chrome.tabs.sendMessage(tabs[0].id!, {
        type: "GET_SUBMISSION_CODE",
        problemId,
        submissionId,
        language,
      });

      return response?.success ? response.code : null;
    } catch {
      return null;
    }
  }

  private static async readCodeDirectly(
    problemId: string,
    submissionId: string,
    language: string
  ): Promise<string | null> {
    return new Promise((resolve) => {
      const request = indexedDB.open(this.DB_NAME);

      request.onerror = () => {
        resolve(null);
      };

      request.onsuccess = (event) => {
        const db = (event.target as IDBOpenDBRequest).result;

        if (!db.objectStoreNames.contains(this.STORE_NAME)) {
          db.close();
          resolve(null);
          return;
        }

        try {
          const transaction = db.transaction([this.STORE_NAME], "readonly");
          const store = transaction.objectStore(this.STORE_NAME);

          // Try with the exact key format
          const key = `${problemId}_${submissionId}_${language.toLowerCase()}`;
          const getRequest = store.get(key);

          getRequest.onsuccess = () => {
            db.close();
            resolve(getRequest.result || null);
          };

          getRequest.onerror = () => {
            db.close();
            resolve(null);
          };
        } catch (error) {
          db.close();
          resolve(null);
        }
      };
    });
  }

  private static parseKey(key: string): Omit<LocalSubmission, "code"> | null {
    try {
      // Key format: problemId_submissionId_language
      const parts = key.split("_");

      if (parts.length < 3) return null;

      const problemId = parts[0];
      const submissionId = parts[1];
      const language = parts.slice(2).join("_"); // Handle languages with underscores

      return {
        problemId,
        submissionId,
        language,
      };
    } catch (error) {
      return null;
    }
  }

  static getLanguageFromKey(language: string): string {
    // Map IndexedDB language keys to proper language names
    const languageMap: { [key: string]: string } = {
      javascript: "javascript",
      python3: "python3",
      python: "python",
      java: "java",
      cpp: "cpp",
      c: "c",
      csharp: "csharp",
      typescript: "typescript",
      php: "php",
      swift: "swift",
      kotlin: "kotlin",
      dart: "dart",
      golang: "golang",
      ruby: "ruby",
      scala: "scala",
      rust: "rust",
      racket: "racket",
      erlang: "erlang",
      elixir: "elixir",
    };

    return languageMap[language.toLowerCase()] || language.toLowerCase();
  }
}
