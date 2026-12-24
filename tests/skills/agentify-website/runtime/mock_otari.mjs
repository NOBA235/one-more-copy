import { createHash } from "node:crypto";
import { MockOpenRouter } from "./mock_openrouter.mjs";

/**
 * A mock Otari: the sign-in, the key exchange and the chat endpoint of each region.
 *
 * approve() plays the visitor approving on the consent screen. It returns the address
 * Otari would send the visitor back to. As Otari does with an unregistered site, it
 * accepts the sign-in only when the client ID is the callback's origin. Each region signs
 * in, names itself as issuer and swaps codes on its own host, and its keys carry its own
 * prefix. The key exchange checks the region, the client, the callback and the PKCE
 * verifier, and each code works once. Each chat request records the key, model and region.
 * The keys are made-up strings.
 */
export class MockOtari {
  /**
   * The page that starts a US sign-in.
   */
  static AUTHORIZE_URL = "https://api.otari.ai/api/v1/oauth/apps/authorize";

  /**
   * The issuer a US sign-in names in its reply: the US API host.
   */
  static ISSUER = "https://api.otari.ai";

  /**
   * The page that starts an EU sign-in.
   */
  static EU_AUTHORIZE_URL = "https://eu.api.otari.ai/api/v1/oauth/apps/authorize";

  /**
   * The issuer an EU sign-in names in its reply: the EU API host.
   */
  static EU_ISSUER = "https://eu.api.otari.ai";

  /**
   * Start with no codes, exchanges or chat requests.
   */
  constructor() {
    this.codes = new Map();
    this.approvals = [];
    this.exchanges = [];
    this.chats = [];
    this.issued = 0;
  }

  /**
   * Approve the sign-in on the mock consent screen.
   *
   * :param authUrl: The address the page sent the visitor to.
   * :return: The callback address with `code`, `state` and `iss`.
   * :raises Error: When the address is not a region's sign-in page, the client ID is not
   *   the callback's origin, or it has no S256 challenge.
   */
  approve(authUrl) {
    const url = new URL(authUrl);
    const page = url.origin + url.pathname;
    let region = "";
    if (page === MockOtari.AUTHORIZE_URL) {
      region = "us";
    } else if (page === MockOtari.EU_AUTHORIZE_URL) {
      region = "eu";
    } else {
      throw new Error(`Not an Otari sign-in page: ${authUrl}`);
    }
    const params = url.searchParams;
    const back = new URL(params.get("redirect_uri"));
    if (params.get("client_id") !== back.origin || params.get("response_type") !== "code") {
      throw new Error("Unknown app or redirect URI");
    }
    const challenge = params.get("code_challenge") || "";
    if (!challenge || params.get("code_challenge_method") !== "S256") {
      throw new Error("The sign-in has no S256 code challenge.");
    }
    this.issued += 1;
    const code = `mock-code-${this.issued}`.padEnd(43, "x");
    this.codes.set(code, {
      challenge,
      clientId: params.get("client_id"),
      redirectUri: params.get("redirect_uri"),
      // A code works only at the token endpoint of the region that issued it.
      host: url.host,
      key: `${region === "eu" ? "otk_v1_eu_" : "otk_v1_"}mock-key-${this.issued}`,
    });
    this.approvals.push({
      region,
      limit: params.get("limit"),
      expiration: params.get("expiration"),
    });
    back.searchParams.set("code", code);
    back.searchParams.set("state", params.get("state") || "");
    back.searchParams.set("iss", region === "eu" ? MockOtari.EU_ISSUER : MockOtari.ISSUER);
    return back.href;
  }

  /**
   * Answer a request to otari.ai or one of its APIs.
   *
   * :param url: The request's address.
   * :param init: The fetch options.
   * :return: The response.
   */
  async answer(url, init) {
    const { host, pathname } = new URL(url);
    const apiHost = host === "api.otari.ai" || host === "eu.api.otari.ai";
    if (init.method === "POST" && apiHost && pathname === "/api/v1/oauth/apps/token") {
      return this.exchangeCode(host, init);
    }
    if (init.method === "POST" && pathname === "/api/v1/chat/completions") return this.chat(host, init);
    return MockOpenRouter.json(404, { detail: "Not Found" });
  }

  /**
   * Swap a code for a key when the region, the client, the callback and the verifier match.
   *
   * :param host: The API host the request went to.
   * :param init: The fetch options of the request.
   * :return: The key, or a 400 error as Otari sends it.
   */
  exchangeCode(host, init) {
    const body = Object.fromEntries(new URLSearchParams(String(init.body)));
    this.exchanges.push({ ...body, host });
    const entry = this.codes.get(body.code);
    const challenge = createHash("sha256").update(String(body.code_verifier || "")).digest("base64url");
    const matches = entry && entry.host === host && body.grant_type === "authorization_code"
      && body.client_id === entry.clientId && body.redirect_uri === entry.redirectUri
      && challenge === entry.challenge;
    if (!matches) {
      return MockOpenRouter.json(400, {
        error: "invalid_grant",
        error_description: "Invalid authorization code",
      });
    }
    this.codes.delete(body.code);
    return MockOpenRouter.json(200, {
      access_token: entry.key,
      token_type: "Bearer",
      scope: "inference:run",
      manage_url: "https://otari.ai/dashboard/keys",
    });
  }

  /**
   * Record a chat request's region, key and model, and answer with one streamed message.
   *
   * :param host: The API host the request went to.
   * :param init: The fetch options of the request.
   * :return: A server-sent events response with one chunk.
   */
  chat(host, init) {
    const body = JSON.parse(init.body);
    this.chats.push({
      host,
      authorization: new Headers(init.headers).get("authorization"),
      model: body.model,
    });
    const chunk = {
      model: body.model,
      choices: [
        {
          delta: { content: "Hello from the mock." },
          finish_reason: "stop",
        },
      ],
    };
    return new Response(`data: ${JSON.stringify(chunk)}\n\ndata: [DONE]\n\n`, {
      status: 200,
      headers: { "Content-Type": "text/event-stream" },
    });
  }
}
