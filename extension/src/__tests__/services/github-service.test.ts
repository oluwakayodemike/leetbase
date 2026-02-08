import axios from "axios";
import { describe, it, expect, vi, beforeEach } from "vitest";

import { GitHubService } from "~/services/github-service";
import { mockGitHubUser, mockGitHubToken, mockLeetCodeProblem } from "../mocks/data";

vi.mock("axios");

describe("GitHubService", () => {
  const mockedAxios = axios as any;

  beforeEach(() => {
    vi.clearAllMocks();
  });

  describe("getAuthUrl", () => {
    it("should generate correct GitHub OAuth URL", async () => {
      const authUrl = await GitHubService.getAuthUrl();

      expect(authUrl).toContain("https://github.com/login/oauth/authorize");
      expect(authUrl).toContain("client_id=");
      expect(authUrl).toContain("redirect_uri=");
      expect(authUrl).toContain("scope=");
    });

    it("should include all required OAuth parameters", async () => {
      const authUrl = await GitHubService.getAuthUrl();
      const url = new URL(authUrl);

      expect(url.searchParams.has("client_id")).toBe(true);
      expect(url.searchParams.has("redirect_uri")).toBe(true);
      expect(url.searchParams.has("scope")).toBe(true);
    });
  });

  describe("exchangeCodeForToken", () => {
    it("should successfully exchange code for access token", async () => {
      mockedAxios.post.mockResolvedValue({ data: mockGitHubToken });

      const result = await GitHubService.exchangeCodeForToken("test_code");

      expect(result).toEqual(mockGitHubToken);
      expect(mockedAxios.post).toHaveBeenCalledWith(
        expect.any(String),
        expect.objectContaining({
          code: "test_code",
        }),
        expect.any(Object)
      );
    });

    it("should throw error on API error response", async () => {
      mockedAxios.post.mockResolvedValue({
        data: {
          error: "invalid_grant",
          error_description: "The code has expired",
        },
      });

      await expect(GitHubService.exchangeCodeForToken("invalid_code")).rejects.toThrow(
        "The code has expired"
      );
    });

    it("should throw error on network failure", async () => {
      mockedAxios.post.mockRejectedValue(new Error("Network error"));
      mockedAxios.isAxiosError.mockReturnValue(false);

      await expect(GitHubService.exchangeCodeForToken("test_code")).rejects.toThrow(
        "Network error"
      );
    });

    it("should handle axios error with response data", async () => {
      const axiosError = {
        response: {
          data: {
            error_description: "Invalid credentials",
          },
        },
        message: "Request failed",
      };
      mockedAxios.post.mockRejectedValue(axiosError);
      mockedAxios.isAxiosError.mockReturnValue(true);

      await expect(GitHubService.exchangeCodeForToken("test_code")).rejects.toThrow(
        "Failed to exchange token: Invalid credentials"
      );
    });
  });

  describe("getUserInfo", () => {
    it("should fetch user information successfully", async () => {
      mockedAxios.get.mockResolvedValue({ data: mockGitHubUser });

      const result = await GitHubService.getUserInfo("test_token");

      expect(result).toEqual(mockGitHubUser);
      expect(mockedAxios.get).toHaveBeenCalledWith(
        expect.any(String),
        expect.objectContaining({
          headers: expect.objectContaining({
            Authorization: "token test_token",
          }),
        })
      );
    });

    it("should throw error on failed user info fetch", async () => {
      mockedAxios.get.mockRejectedValue(new Error("Unauthorized"));
      mockedAxios.isAxiosError.mockReturnValue(false);

      await expect(GitHubService.getUserInfo("invalid_token")).rejects.toThrow("Unauthorized");
    });

    it("should handle axios error gracefully", async () => {
      const axiosError = {
        message: "Request failed with status code 401",
      };
      mockedAxios.get.mockRejectedValue(axiosError);
      mockedAxios.isAxiosError.mockReturnValue(true);

      await expect(GitHubService.getUserInfo("invalid_token")).rejects.toThrow(
        "Failed to fetch user info"
      );
    });
  });

  describe("createOrUpdateFile", () => {
    const testParams = {
      accessToken: "test_token",
      owner: "testuser",
      repo: "leetcode-solutions",
      path: "Easy/two-sum.js",
      content: "console.log('test');",
      message: "Add solution",
    };

    it("should create a new file when file does not exist", async () => {
      mockedAxios.get.mockRejectedValue({
        response: { status: 404 },
      });
      mockedAxios.isAxiosError.mockReturnValue(true);
      mockedAxios.put.mockResolvedValue({ data: {} });

      await GitHubService.createOrUpdateFile(
        testParams.accessToken,
        testParams.owner,
        testParams.repo,
        testParams.path,
        testParams.content,
        testParams.message
      );

      expect(mockedAxios.put).toHaveBeenCalledWith(
        expect.stringContaining(testParams.path),
        expect.objectContaining({
          message: testParams.message,
          content: expect.any(String),
        }),
        expect.any(Object)
      );
    });

    it("should update existing file with sha", async () => {
      mockedAxios.get.mockResolvedValue({
        data: {
          sha: "existing_sha",
          content: btoa("old content"),
          encoding: "base64",
        },
      });
      mockedAxios.put.mockResolvedValue({ data: {} });

      await GitHubService.createOrUpdateFile(
        testParams.accessToken,
        testParams.owner,
        testParams.repo,
        testParams.path,
        testParams.content,
        testParams.message
      );

      expect(mockedAxios.put).toHaveBeenCalledWith(
        expect.any(String),
        expect.objectContaining({
          sha: "existing_sha",
        }),
        expect.any(Object)
      );
    });

    it("should skip update if content is identical", async () => {
      const existingContent = "console.log('test');";
      mockedAxios.get.mockResolvedValue({
        data: {
          sha: "existing_sha",
          content: btoa(existingContent),
          encoding: "base64",
        },
      });

      await GitHubService.createOrUpdateFile(
        testParams.accessToken,
        testParams.owner,
        testParams.repo,
        testParams.path,
        existingContent,
        testParams.message
      );

      expect(mockedAxios.put).not.toHaveBeenCalled();
    });

    it("should throw error on file creation failure", async () => {
      mockedAxios.get.mockRejectedValue({
        response: { status: 404 },
      });
      mockedAxios.isAxiosError.mockReturnValue(true);
      mockedAxios.put.mockRejectedValue({
        response: {
          data: { message: "Permission denied" },
        },
        message: "Request failed",
      });

      await expect(
        GitHubService.createOrUpdateFile(
          testParams.accessToken,
          testParams.owner,
          testParams.repo,
          testParams.path,
          testParams.content,
          testParams.message
        )
      ).rejects.toThrow("Failed to create/update file");
    });
  });

  describe("checkFileExists", () => {
    it("should return true when file exists", async () => {
      mockedAxios.get.mockResolvedValue({ data: {} });

      const exists = await GitHubService.checkFileExists(
        "test_token",
        "testuser",
        "repo",
        "file.js"
      );

      expect(exists).toBe(true);
    });

    it("should return false when file does not exist (404)", async () => {
      mockedAxios.get.mockRejectedValue({
        response: { status: 404 },
      });
      mockedAxios.isAxiosError.mockReturnValue(true);

      const exists = await GitHubService.checkFileExists(
        "test_token",
        "testuser",
        "repo",
        "nonexistent.js"
      );

      expect(exists).toBe(false);
    });

    it("should return false on other errors", async () => {
      mockedAxios.get.mockRejectedValue(new Error("Network error"));
      mockedAxios.isAxiosError.mockReturnValue(false);

      const exists = await GitHubService.checkFileExists(
        "test_token",
        "testuser",
        "repo",
        "file.js"
      );

      expect(exists).toBe(false);
    });
  });

  describe("updateReadme", () => {
    it("should create README with header and table when it does not exist", async () => {
      mockedAxios.get.mockRejectedValue({
        response: { status: 404 },
      });
      mockedAxios.isAxiosError.mockReturnValue(true);
      mockedAxios.put.mockResolvedValue({ data: {} });

      await GitHubService.updateReadme(
        "test_token",
        "testuser",
        "repo",
        mockLeetCodeProblem,
        "Easy/two-sum.js"
      );

      expect(mockedAxios.put).toHaveBeenCalled();
      const putCall = mockedAxios.put.mock.calls[0];
      const requestBody = putCall[1];

      // Decode the base64 content
      const decodedContent = atob(requestBody.content);

      expect(decodedContent).toContain("# LeetBase");
      expect(decodedContent).toContain("Created using [LeetBase]");
      expect(decodedContent).toContain("| Number | Title | Difficulty");
    });

    it("should append new problem entry to existing README", async () => {
      const existingContent =
        "# LeetBase\n\nCreated using [LeetBase]\n\n| Number | Title | Difficulty | Category | Solution |\n| --- | --- | --- | --- | --- |\n";

      mockedAxios.get.mockResolvedValue({
        data: {
          sha: "existing_sha",
          content: btoa(existingContent),
          encoding: "base64",
        },
      });
      mockedAxios.put.mockResolvedValue({ data: {} });

      await GitHubService.updateReadme(
        "test_token",
        "testuser",
        "repo",
        mockLeetCodeProblem,
        "Easy/two-sum.js"
      );

      expect(mockedAxios.put).toHaveBeenCalled();
      const putCall = mockedAxios.put.mock.calls[0];
      const requestBody = putCall[1];

      expect(requestBody.sha).toBe("existing_sha");

      const decodedContent = atob(requestBody.content);
      expect(decodedContent).toContain(mockLeetCodeProblem.title);
      expect(decodedContent).toContain(mockLeetCodeProblem.difficulty);
    });

    it("should not duplicate problem entries", async () => {
      const existingContent = `# LeetBase\n\nCreated using [LeetBase]\n\n| Number | Title | Difficulty | Category | Solution |\n| --- | --- | --- | --- | --- |\n| 1 | [Two Sum](https://leetcode.com/problems/two-sum/) | Easy | Array | [Code](Easy/two-sum.js) |`;

      mockedAxios.get.mockResolvedValue({
        data: {
          sha: "existing_sha",
          content: btoa(existingContent),
          encoding: "base64",
        },
      });

      await GitHubService.updateReadme(
        "test_token",
        "testuser",
        "repo",
        mockLeetCodeProblem,
        "Easy/two-sum.js"
      );

      // Should not call put if entry already exists with exact same content
      expect(mockedAxios.put).not.toHaveBeenCalled();
    });
  });

  describe("createRepository", () => {
    it("should create repository successfully", async () => {
      mockedAxios.post.mockResolvedValue({ data: { name: "test-repo" } });

      await GitHubService.createRepository("test_token", "test-repo");

      expect(mockedAxios.post).toHaveBeenCalledWith(
        "https://api.github.com/user/repos",
        {
          name: "test-repo",
          description:
            "Collection of LeetCode questions to ace the coding interview! - Created using [LeetBase](https://github.com/Adedoyin-Emmanuel/leetbase)",
          private: false,
        },
        expect.objectContaining({
          headers: expect.objectContaining({
            Authorization: "token test_token",
          }),
        })
      );
    });

    it("should handle creation errors", async () => {
      const axiosError = {
        isAxiosError: true,
        response: {
          data: {
            message: "Repository already exists",
          },
        },
      };
      mockedAxios.isAxiosError.mockReturnValue(true);
      mockedAxios.post.mockRejectedValue(axiosError);

      await expect(GitHubService.createRepository("test_token", "test-repo")).rejects.toThrow(
        "Failed to create repository: Repository already exists"
      );
    });
  });
});
