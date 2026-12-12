import { PKCE_SNIPPETS } from "@/components/resources/api-reference/pkce-snippets";

export type ApiCopy = { tr: string; en: string };

export type ApiParam = {
  name: string;
  where: "path" | "query" | "body" | "header";
  type: string;
  required: boolean;
  description: ApiCopy;
};

export type ApiSample = {
  title: ApiCopy;
  request: string;
  response: string;
};

export type ApiGuideSnippet = {
  id: string;
  label: string;
  language: string;
  code: string;
};

export type ApiGuide = {
  title: ApiCopy;
  paragraphs: ApiCopy[];
  snippets: ApiGuideSnippet[];
};

export type ApiDoc = {
  auth: "none" | "bearer";
  contentType?: string;
  description: ApiCopy;
  params: ApiParam[];
  samples: ApiSample[];
  guide?: ApiGuide;
};

const copy = (tr: string, en: string): ApiCopy => ({ tr, en });

const param = (
  name: string,
  where: ApiParam["where"],
  type: string,
  required: boolean,
  tr: string,
  en: string,
): ApiParam => ({
  name,
  where,
  type,
  required,
  description: copy(tr, en),
});

const ID = "65f1a2b3c4d5e6f7a8b9c0d1";
const PERSONAL = "65f1a2b3c4d5e6f7a8b9c0d6";
const SMS = "65f1a2b3c4d5e6f7a8b9c0d7";
const CONTACT = "65f1a2b3c4d5e6f7a8b9c0d2";
const APPOINTMENT = "65f1a2b3c4d5e6f7a8b9c0df";
const CAMPAIGN = "65f1a2b3c4d5e6f7a8b9c0e1";
const CAMPAIGN_NEXT = "65f1a2b3c4d5e6f7a8b9c0e2";
const CONVERSATION = "65f1a2b3c4d5e6f7a8b9c0d3";
const TEMPLATE = "65f1a2b3c4d5e6f7a8b9c0d4";
const WABA = "65f1a2b3c4d5e6f7a8b9c0d5";
const MESSAGE = "65f1a2b3c4d5e6f7a8b9c0d9";
const LABEL = "65f1a2b3c4d5e6f7a8b9c0dc";
const LABEL_KEEP = "65f1a2b3c4d5e6f7a8b9c0da";
const DEPARTMENT = "65f1a2b3c4d5e6f7a8b9c0dd";
const AGENT = "65f1a2b3c4d5e6f7a8b9c0de";
const CALL = "65f1a2b3c4d5e6f7a8b9c0dc";

const envelope = (data: string, meta = "null", message = "null") =>
  `{
  "success": true,
  "message": ${message},
  "data": ${data},
  "meta": ${meta}
}`;

export const API_DOCS: Record<string, ApiDoc> = {
  "oauth-meta": {
    auth: "none",
    description: copy(
      "Yetkilendirme sunucusunun RFC 8414 metadatası. Token gerekmez. issuer, authorize ve token adresleri ile desteklenen grant, PKCE yöntemi ve scope listesi döner.",
      "RFC 8414 authorization-server metadata. No token. Returns the issuer, authorize and token URLs, supported grants, the PKCE method, and the scope list.",
    ),
    params: [],
    samples: [
      {
        title: copy("Metadata", "Metadata"),
        request: `GET https://rest.omnider.com/.well-known/oauth-authorization-server`,
        response: `{
  "issuer": "https://rest.omnider.com",
  "authorization_endpoint": "https://rest.omnider.com/oauth/authorize",
  "token_endpoint": "https://rest.omnider.com/oauth/token",
  "response_types_supported": ["code"],
  "grant_types_supported": ["authorization_code", "refresh_token"],
  "code_challenge_methods_supported": ["S256"],
  "token_endpoint_auth_methods_supported": ["none"],
  "scopes_supported": ["messages:send", "contacts:list", "conversations:find"]
}`,
      },
    ],
  },
  "oauth-authorize": {
    auth: "none",
    contentType: "text/html",
    description: copy(
      "Giriş ve onay ekranı. İstemci authorization code ister. code_challenge, istemcinin sakladığı code_verifier değerinin S256 özetidir. Onaydan sonra tarayıcı redirect_uri adresine code ile döner. Giriş ve onay formları aynı yola POST edilir: action=login e-posta ve şifre ister, action=consent decision=approve veya deny gönderir.",
      "Login and consent screen. The client requests an authorization code. code_challenge is the S256 digest of the code_verifier the client keeps. After consent the browser returns to redirect_uri with a code. Login and consent POST to the same path: action=login sends email and password, action=consent sends decision=approve or deny.",
    ),
    params: [
      param("response_type", "query", "string", true, "Sabit değer: code.", "Fixed value: code."),
      param("client_id", "query", "string", true, "Kayıtlı OAuth istemci kimliği.", "Registered OAuth client id."),
      param("redirect_uri", "query", "string", true, "İstemciye kayıtlı geri dönüş adresi. Birebir eşleşmelidir.", "Redirect URI registered for the client. It must match exactly."),
      param("scope", "query", "string", true, "Boşlukla ayrılmış yetki listesi. Metadata’daki scopes_supported değerlerinden seçilir.", "Space-separated scopes, chosen from scopes_supported."),
      param("state", "query", "string", true, "İstemcinin ürettiği değer. Geri dönüşte aynen döner.", "Client-generated value. It is returned unchanged."),
      param("code_challenge", "query", "string", true, "code_verifier değerinin S256 özeti. Verifier kendisi gönderilmez.", "S256 digest of code_verifier. The verifier itself is not sent."),
      param("code_challenge_method", "query", "string", true, "Sabit değer: S256.", "Fixed value: S256."),
      param("action", "body", "string", false, "Form adımı. login veya consent. GET isteğinde yoktur.", "Form step: login or consent. Absent on GET."),
      param("email", "body", "string", false, "action=login iken çalışan e-postası.", "Employee email when action=login."),
      param("password", "body", "string", false, "action=login iken çalışan şifresi.", "Employee password when action=login."),
      param("decision", "body", "string", false, "action=consent iken approve veya deny.", "approve or deny when action=consent."),
    ],
    samples: [
      {
        title: copy("Onay ekranı", "Consent screen"),
        request: `GET /oauth/authorize?response_type=code&client_id=omnider-mcp&redirect_uri=https://app.example.com/oauth/callback&scope=messages:send%20contacts:list&state=demo-state&code_challenge=<s256>&code_challenge_method=S256`,
        response: `HTTP/1.1 200
Content-Type: text/html

Giriş ve onay sayfası. Başarıda tarayıcı şu adrese gider:
https://app.example.com/oauth/callback?code=<authorization_code>&state=demo-state`,
      },
    ],
    guide: {
      title: copy("code_challenge nasıl üretilir", "How code_challenge is produced"),
      paragraphs: [
        copy(
          "code_challenge_method her zaman S256 yazılır. Bu değer hesaplanmaz.",
          "code_challenge_method is always the literal S256. It is not calculated.",
        ),
        copy(
          "code_verifier istemcide üretilir ve saklanır. 43 ile 128 karakterdir. Harf, rakam, tire, nokta, alt çizgi ve tilde kullanılabilir. Yetkilendirme adresine gitmez. Onaydan dönen kodu token’a çevirirken POST /oauth/token gövdesinde gönderilir.",
          "code_verifier is created and stored by the client. It is 43 to 128 characters from letters, digits, hyphen, dot, underscore, and tilde. It is not sent on the authorize URL. Send it in the POST /oauth/token body when exchanging the returned code.",
        ),
        copy(
          "code_challenge, verifier’ın ASCII baytlarının SHA-256 özetidir. Özet base64url yapılır: + yerine -, / yerine _ yazılır ve sondaki = işaretleri silinir. RFC 7636 örneği: verifier dBjftJeZ4CVP-mB92K27uhbUJU1p1r_wW1gFWFOEjXk, challenge E9Melhoa2OwvFrEMTJguCHaoeK1t8URWbuGJSstw-cM.",
          "code_challenge is the SHA-256 digest of the verifier’s ASCII bytes, encoded as base64url: + becomes -, / becomes _, and trailing = signs are removed. The RFC 7636 example is verifier dBjftJeZ4CVP-mB92K27uhbUJU1p1r_wW1gFWFOEjXk and challenge E9Melhoa2OwvFrEMTJguCHaoeK1t8URWbuGJSstw-cM.",
        ),
      ],
      snippets: PKCE_SNIPPETS,
    },
  },
  "oauth-token": {
    auth: "none",
    contentType: "application/json",
    description: copy(
      "Authorization code veya refresh token ile access token alır. authorization_code için code, redirect_uri, client_id ve code_verifier zorunludur. refresh_token için refresh_token ve client_id zorunludur. Yanıt access_token, refresh_token, expires_in ve scope döner. Bu uç success zarfı kullanmaz.",
      "Exchanges an authorization code or a refresh token for an access token. authorization_code requires code, redirect_uri, client_id, and code_verifier. refresh_token requires refresh_token and client_id. The response returns access_token, refresh_token, expires_in, and scope. This endpoint does not use the success envelope.",
    ),
    params: [
      param("grant_type", "body", "string", true, "authorization_code veya refresh_token.", "authorization_code or refresh_token."),
      param("code", "body", "string", false, "authorization_code grant’inde zorunlu. Onay ekranından dönen kod.", "Required for authorization_code. The code returned from consent."),
      param("redirect_uri", "body", "string", false, "authorization_code grant’inde zorunlu. Authorize isteğindeki adresle aynı olmalıdır.", "Required for authorization_code. Must match the authorize request."),
      param("client_id", "body", "string", true, "OAuth istemci kimliği.", "OAuth client id."),
      param("code_verifier", "body", "string", false, "authorization_code grant’inde zorunlu. code_challenge’ı üreten gizli değer.", "Required for authorization_code. The secret that produced code_challenge."),
      param("refresh_token", "body", "string", false, "refresh_token grant’inde zorunlu.", "Required for the refresh_token grant."),
    ],
    samples: [
      {
        title: copy("Kod ile token", "Token from a code"),
        request: `POST /oauth/token
Content-Type: application/json

{
  "grant_type": "authorization_code",
  "code": "<authorization_code>",
  "redirect_uri": "https://app.example.com/oauth/callback",
  "client_id": "omnider-mcp",
  "code_verifier": "<code_verifier>"
}`,
        response: `{
  "access_token": "<access_token>",
  "token_type": "Bearer",
  "expires_in": 3600,
  "refresh_token": "<refresh_token>",
  "scope": "messages:send contacts:list"
}`,
      },
      {
        title: copy("Yenileme", "Refresh"),
        request: `POST /oauth/token
Content-Type: application/json

{
  "grant_type": "refresh_token",
  "refresh_token": "<refresh_token>",
  "client_id": "omnider-mcp"
}`,
        response: `{
  "access_token": "<access_token>",
  "token_type": "Bearer",
  "expires_in": 3600,
  "refresh_token": "<refresh_token>",
  "scope": "messages:send contacts:list"
}`,
      },
    ],
  },
  "conversations-list": {
    auth: "bearer",
    description: copy(
      "Sohbet konuşmalarını sayfalar. Sayfa başı 100 kayıt. E-posta konuşmaları dönmez; onlar GET /emails ile listelenir. Sıra son mesaj zamanına göredir. channel_id, contact_id, platform, status ve unread filtreleri opsiyoneldir. platform=email 400 PLATFORM_UNSUPPORTED döner. Geçersiz kimlik 400 INVALID_ID döner.",
      "Pages chat conversations, 100 per page. Email conversations are omitted; list those with GET /emails. Order is by the last message time. channel_id, contact_id, platform, status, and unread are optional. platform=email is 400 PLATFORM_UNSUPPORTED. An invalid id is 400 INVALID_ID.",
    ),
    params: [
      param("page", "query", "number", false, "Sayfa numarası. Varsayılan 1.", "Page number. Defaults to 1."),
      param("channel_id", "query", "string", false, "Yalnızca bu kanaldaki konuşmalar.", "Only conversations on this channel."),
      param("contact_id", "query", "string", false, "Yalnızca bu kişinin konuşmaları.", "Only this contact’s conversations."),
      param("platform", "query", "string", false, "Kanal türü. email kabul edilmez.", "Channel type. email is not accepted."),
      param("status", "query", "string", false, "open veya closed.", "open or closed."),
      param("unread", "query", "string", false, "true yalnızca okunmamışları, false okunmuşları döner.", "true returns unread conversations, false returns read ones."),
      param("search", "query", "string", false, "Konu veya son mesaj içinde arar.", "Matches the subject or the last message."),
    ],
    samples: [
      {
        title: copy("Açık konuşmalar", "Open conversations"),
        request: `GET /conversations?status=open&page=1
Authorization: Bearer <access_token>`,
        response: envelope(
          `[
    {
      "id": "${CONVERSATION}",
      "channel_id": "${ID}",
      "contact_id": "${CONTACT}",
      "platform": "whatsappbusiness",
      "status": "open",
      "subject": null,
      "last_message": "Merhaba, siparişiniz hazır.",
      "last_message_direction": "outgoing",
      "last_time": "2026-12-12T08:00:00.000Z",
      "unread_count": 0
    }
  ]`,
          `{ "total": 1, "page": 1, "limit": 100, "pages": 1 }`,
        ),
      },
    ],
  },
  "conversations-find": {
    auth: "bearer",
    description: copy(
      "Sohbet konuşmalarını kişi kimliği veya telefon ile bulur. E-posta konuşmaları bu uçta yoktur; onlar GET /emails/find ile aranır. contact_id veya phone zorunludur. Öncelik contact_id, sonra phone. contact_id doluysa telefon yok sayılır. Telefon birden fazla kişiye denk gelirse hepsinin sohbet konuşmaları döner. channel_id verilirse sonuç o kanalla sınırlanır. Kayıt yoksa boş dizi döner. Kimlik yoksa 400 IDENTITY_FILTER_REQUIRED. Geçersiz contact_id 400 INVALID_ID. Geçersiz telefon 400 PHONE_INVALID.",
      "Finds chat conversations by contact id or phone. Email conversations are not included; look those up with GET /emails/find. contact_id or phone is required. Priority is contact_id, then phone. A contact_id ignores phone. When a phone matches several contacts, every matching chat conversation is returned. channel_id limits the result to that channel. No rows returns an empty array. A missing identity is 400 IDENTITY_FILTER_REQUIRED. An invalid contact_id is 400 INVALID_ID. An invalid phone is 400 PHONE_INVALID.",
    ),
    params: [
      param("contact_id", "query", "string", false, "Kişi kimliği. Doluysa telefon yok sayılır.", "Contact id. When set, phone is ignored."),
      param("phone", "query", "string", false, "Telefon. contact_id yoksa kullanılır. Aynı numaradaki sohbet konuşmaları döner.", "Phone number. Used when contact_id is absent. Returns chat conversations for that number."),
      param("channel_id", "query", "string", false, "Verilirse yalnızca bu kanaldaki konuşmalar döner.", "When set, only conversations on this channel are returned."),
    ],
    samples: [
      {
        title: copy("Kişi kimliğiyle", "By contact id"),
        request: `GET /conversations/find?contact_id=${CONTACT}
Authorization: Bearer <access_token>`,
        response: envelope(`[
    {
      "id": "${CONVERSATION}",
      "channel_id": "${ID}",
      "contact_id": "${CONTACT}",
      "platform": "whatsappbusiness",
      "status": "open",
      "subject": null,
      "last_message": "Merhaba, siparişiniz hazır.",
      "last_message_direction": "outgoing",
      "last_time": "2026-12-12T08:00:00.000Z",
      "unread_count": 0
    }
  ]`),
      },
      {
        title: copy("Telefonla", "By phone"),
        request: `GET /conversations/find?phone=905551112233
Authorization: Bearer <access_token>`,
        response: envelope(`[
    {
      "id": "${CONVERSATION}",
      "channel_id": "${ID}",
      "contact_id": "${CONTACT}",
      "platform": "whatsappbusiness",
      "status": "open",
      "subject": null,
      "last_message": "Merhaba, siparişiniz hazır.",
      "last_message_direction": "outgoing",
      "last_time": "2026-12-12T08:00:00.000Z",
      "unread_count": 0
    }
  ]`),
      },
    ],
  },
  "conversation-messages": {
    auth: "bearer",
    description: copy(
      "Sohbet konuşmasındaki mesajları sayfalar. Sayfa başı 100 kayıt. E-posta kayıtları dönmez. E-posta konuşması 404 CONVERSATION_NOT_FOUND döner; o iletiler GET /emails/:id/messages ile okunur. Sıra eskiden yeniye doğrudur.",
      "Pages messages in a chat conversation, 100 per page. Email records are not returned. An email conversation is 404 CONVERSATION_NOT_FOUND; those emails are read with GET /emails/:id/messages. Order is oldest first.",
    ),
    params: [
      param("id", "path", "string", true, "Konuşma kimliği.", "Conversation id."),
      param("page", "query", "number", false, "Sayfa numarası. Varsayılan 1.", "Page number. Defaults to 1."),
    ],
    samples: [
      {
        title: copy("İleti listesi", "Message list"),
        request: `GET /conversations/${CONVERSATION}/messages?page=1
Authorization: Bearer <access_token>`,
        response: envelope(
          `[
    {
      "id": "${MESSAGE}",
      "conversation_id": "${CONVERSATION}",
      "channel_id": "${ID}",
      "contact_id": "${CONTACT}",
      "direction": "outgoing",
      "sender_type": "agent",
      "message_type": "text",
      "body": "Merhaba, siparişiniz hazır.",
      "send_status": "sent",
      "send_error": null,
      "sent_at": "2026-12-12T08:00:00.000Z",
      "is_delivered": true,
      "delivered_at": "2026-12-12T08:00:02.000Z",
      "is_read": false,
      "read_at": null,
      "images": [],
      "videos": [],
      "audios": [],
      "documents": [],
      "createdAt": "2026-12-12T08:00:00.000Z"
    }
  ]`,
          `{ "total": 1, "page": 1, "limit": 100, "pages": 1 }`,
        ),
      },
    ],
  },
  "conversations-assign-department": {
    auth: "bearer",
    contentType: "application/json",
    description: copy(
      "Görüşmeyi department_id ile seçilen aktif departmana devreder. Temsilci ataması temizlenir, assignee agent olur. Başka tenant’ın görüşmesi veya departmanı 404 döner. Geçersiz kimlik 400 INVALID_ID döner. Atama değişince kayıt actor_type api ve isteği yapan API token kimliğiyle yazılır. Aynı departmana tekrar istek görüşmeyi yeniden yazmaz ve ikinci bildirim üretmez.",
      "Assigns the conversation to an active department by department_id. The agent assignment is cleared and assignee becomes agent. Another tenant’s conversation or department is 404. An invalid id is 400 INVALID_ID. A change is stored with actor_type api and the calling API token id. Repeating the same department does not write again and does not send a second notification.",
    ),
    params: [
      param("id", "path", "string", true, "Konuşma kimliği.", "Conversation id."),
      param("department_id", "body", "string", true, "GET /departments ile alınan departman kimliği. agent_id ile birlikte gönderilmez.", "Department id from GET /departments. Do not send it with agent_id."),
    ],
    samples: [
      {
        title: copy("Departmana devret", "Assign to department"),
        request: `PATCH /conversations/${CONVERSATION}/assign
Authorization: Bearer <access_token>
Content-Type: application/json

{
  "department_id": "${DEPARTMENT}"
}`,
        response: envelope(
          `{
    "id": "${CONVERSATION}",
    "assignee": "agent",
    "agent_id": null,
    "department_id": "${DEPARTMENT}",
    "agent": null,
    "department": {
      "id": "${DEPARTMENT}",
      "name": "Satış"
    }
  }`,
          "null",
          `"Konuşma departmana devredildi."`,
        ),
      },
    ],
  },
  "conversations-assign-agent": {
    auth: "bearer",
    contentType: "application/json",
    description: copy(
      "Görüşmeyi agent_id ile seçilen aktif temsilciye devreder. Departman ataması temizlenir. Temsilci yanıtta id ve name ile görünür; e-posta dönmez. agent_id ve department_id aynı istekte 400 ASSIGNMENT_TARGET_CONFLICT döner. Pasif, silinmiş veya başka tenant’ın temsilcisi 404 AGENT_NOT_FOUND döner.",
      "Assigns the conversation to an active agent by agent_id. The department assignment is cleared. The response shows the agent id and name, and omits email. agent_id and department_id in one request return 400 ASSIGNMENT_TARGET_CONFLICT. An inactive, missing, or other-tenant agent is 404 AGENT_NOT_FOUND.",
    ),
    params: [
      param("id", "path", "string", true, "Konuşma kimliği.", "Conversation id."),
      param("agent_id", "body", "string", true, "GET /agents ile alınan temsilci kimliği. department_id ile birlikte gönderilmez.", "Agent id from GET /agents. Do not send it with department_id."),
    ],
    samples: [
      {
        title: copy("Temsilciye devret", "Assign to agent"),
        request: `PATCH /conversations/${CONVERSATION}/assign
Authorization: Bearer <access_token>
Content-Type: application/json

{
  "agent_id": "${AGENT}"
}`,
        response: envelope(
          `{
    "id": "${CONVERSATION}",
    "assignee": "agent",
    "agent_id": "${AGENT}",
    "department_id": null,
    "agent": {
      "id": "${AGENT}",
      "name": "Deniz Kaya"
    },
    "department": null
  }`,
          "null",
          `"Konuşma temsilciye devredildi."`,
        ),
      },
      {
        title: copy("Çelişen hedefler", "Conflicting targets"),
        request: `PATCH /conversations/${CONVERSATION}/assign
Authorization: Bearer <access_token>
Content-Type: application/json

{
  "agent_id": "${AGENT}",
  "department_id": "${DEPARTMENT}"
}`,
        response: `{
  "success": false,
  "message": "agent_id, department_id değeri geçersiz.",
  "code": "ASSIGNMENT_TARGET_CONFLICT"
}`,
      },
    ],
  },
  "conversations-assign-bot": {
    auth: "bearer",
    contentType: "application/json",
    description: copy(
      "Görüşmeyi bota devreder. Kanalda chatbot akışı veya AI modeli varsa önceki temsilci ve departman temizlenir, assignee bot olur. Kanalda bot yoksa 400 BOT_NOT_AVAILABLE döner ve atama değişmez. Messenger veya Instagram insan destek penceresinde (24 saat–7 gün) 400 BOT_ASSIGN_FORBIDDEN döner ve atama korunur.",
      "Assigns the conversation to the bot. When the channel has a chatbot flow or an AI model, the previous agent and department are cleared and assignee becomes bot. A channel without a bot returns 400 BOT_NOT_AVAILABLE and the assignment stays. During the Messenger or Instagram human-support window (24 hours–7 days) the response is 400 BOT_ASSIGN_FORBIDDEN and the assignment stays.",
    ),
    params: [
      param("id", "path", "string", true, "Konuşma kimliği.", "Conversation id."),
      param("assignee", "body", "string", true, "Yalnızca bot. agent_id veya department_id ile birlikte gönderilmez.", "bot only. Do not send it with agent_id or department_id."),
    ],
    samples: [
      {
        title: copy("Bota devret", "Assign to bot"),
        request: `PATCH /conversations/${CONVERSATION}/assign
Authorization: Bearer <access_token>
Content-Type: application/json

{
  "assignee": "bot"
}`,
        response: envelope(
          `{
    "id": "${CONVERSATION}",
    "assignee": "bot",
    "agent_id": null,
    "department_id": null,
    "agent": null,
    "department": null
  }`,
          "null",
          `"Konuşma bota devredildi."`,
        ),
      },
      {
        title: copy("Botu olmayan kanal", "Channel without a bot"),
        request: `PATCH /conversations/${CONVERSATION}/assign
Authorization: Bearer <access_token>
Content-Type: application/json

{
  "assignee": "bot"
}`,
        response: `{
  "success": false,
  "message": "Bu kanalda bot tanımlı değil. Konuşmayı bota devretmek için kanala bir chatbot akışı veya AI modeli atanmalıdır.",
  "code": "BOT_NOT_AVAILABLE"
}`,
      },
    ],
  },
  "conversations-close": {
    auth: "bearer",
    description: copy(
      "Açık görüşmeyi kapatır. Gövde yoktur. conversations:status scope’u gerekir; yoksa 403 döner. Görüşme kapalı görünür ve closed_at yazılır. API aktörü çalışan olmadığı için closed_by boş kalır. Aynı kapalı görüşmeye tekrar istek ilk closed_at değerini değiştirmez. Başka tenant’ın görüşmesi 404 CONVERSATION_NOT_FOUND döner. Geçersiz kimlik 400 INVALID_ID döner.",
      "Closes an open conversation. There is no body. Requires the conversations:status scope; otherwise the response is 403. The conversation appears closed and closed_at is stored. closed_by stays empty because the API actor is not an employee. Repeating the request on the same closed conversation does not change the first closed_at. Another tenant’s conversation is 404 CONVERSATION_NOT_FOUND. An invalid id is 400 INVALID_ID.",
    ),
    params: [
      param("id", "path", "string", true, "Konuşma kimliği.", "Conversation id."),
    ],
    samples: [
      {
        title: copy("Görüşmeyi kapat", "Close conversation"),
        request: `PATCH /conversations/${CONVERSATION}/close
Authorization: Bearer <access_token>`,
        response: envelope(
          `{
    "id": "${CONVERSATION}",
    "status": "closed",
    "closed_at": "2026-12-12T09:00:00.000Z",
    "closed_by": null
  }`,
          "null",
          `"Konuşma kapatıldı."`,
        ),
      },
    ],
  },
  "conversations-reopen": {
    auth: "bearer",
    description: copy(
      "Kapalı görüşmeyi yeniden açar. Gövde yoktur. conversations:status scope’u gerekir. Görüşme açık görünür. Önceki closed_at ve closed_by temizlenir. Başka tenant’ın görüşmesi 404 CONVERSATION_NOT_FOUND döner.",
      "Reopens a closed conversation. There is no body. Requires the conversations:status scope. The conversation appears open. The previous closed_at and closed_by are cleared. Another tenant’s conversation is 404 CONVERSATION_NOT_FOUND.",
    ),
    params: [
      param("id", "path", "string", true, "Konuşma kimliği.", "Conversation id."),
    ],
    samples: [
      {
        title: copy("Görüşmeyi yeniden aç", "Reopen conversation"),
        request: `PATCH /conversations/${CONVERSATION}/reopen
Authorization: Bearer <access_token>`,
        response: envelope(
          `{
    "id": "${CONVERSATION}",
    "status": "open",
    "closed_at": null,
    "closed_by": null
  }`,
          "null",
          `"Konuşma yeniden açıldı."`,
        ),
      },
    ],
  },
  "conversations-add-label": {
    auth: "bearer",
    description: copy(
      "Mevcut etiket kataloğundan seçilen etiketi görüşmeye uygular. Gövde yoktur. conversations:label scope’u gerekir; yoksa 403 döner. labelId, GET /labels içindeki id olmalıdır. Aynı etiket ikinci istekte bir kez durur ve mesaj “Etiket zaten mevcut.” olur. Silinmiş veya başka tenant’a ait etiket 404 LABEL_NOT_FOUND döner. Başka tenant’ın görüşmesi 404 CONVERSATION_NOT_FOUND döner. Geçersiz kimlik 400 INVALID_ID döner. Görüşmede 20 etiket varken yeni etiket 400 MAX_LABELS döner. Yanıt görüşmenin etiket listesidir; her kayıtta id ve name vardır.",
      "Applies a label from the existing catalog to the conversation. There is no body. Requires the conversations:label scope; otherwise the response is 403. labelId must be an id from GET /labels. The same label is stored once on a second request, and the message is “Etiket zaten mevcut.” A deleted label or a label from another tenant is 404 LABEL_NOT_FOUND. Another tenant’s conversation is 404 CONVERSATION_NOT_FOUND. An invalid id is 400 INVALID_ID. A new label when the conversation already has 20 is 400 MAX_LABELS. The response is the conversation’s label list. Each record has id and name.",
    ),
    params: [
      param("id", "path", "string", true, "Konuşma kimliği.", "Conversation id."),
      param("labelId", "path", "string", true, "Eklenecek etiket. GET /labels içindeki id.", "Label to add. An id from GET /labels."),
    ],
    samples: [
      {
        title: copy("Etiket ekle", "Add label"),
        request: `PUT /conversations/${CONVERSATION}/labels/${LABEL}
Authorization: Bearer <access_token>`,
        response: envelope(
          `{
    "id": "${CONVERSATION}",
    "labels": [
      {
        "id": "${LABEL_KEEP}",
        "name": "Web sitesi"
      },
      {
        "id": "${LABEL}",
        "name": "VIP"
      }
    ]
  }`,
          "null",
          `"Etiket eklendi."`,
        ),
      },
    ],
  },
  "conversations-remove-label": {
    auth: "bearer",
    description: copy(
      "Seçilen etiketin görüşmeyle ilişkisini kaldırır. Gövde yoktur. conversations:label scope’u gerekir. Yanıtta diğer etiketler kalır. Aynı çıkarma tekrarlanırsa liste değişmez ve mesaj “Etiket bulunamadı.” olur. Başka tenant’ın görüşmesi 404 CONVERSATION_NOT_FOUND döner. Geçersiz kimlik 400 INVALID_ID döner.",
      "Removes the selected label from the conversation. There is no body. Requires the conversations:label scope. The other labels stay in the response. Repeating the removal leaves the list unchanged and the message is “Etiket bulunamadı.” Another tenant’s conversation is 404 CONVERSATION_NOT_FOUND. An invalid id is 400 INVALID_ID.",
    ),
    params: [
      param("id", "path", "string", true, "Konuşma kimliği.", "Conversation id."),
      param("labelId", "path", "string", true, "Çıkarılacak etiket.", "Label to remove."),
    ],
    samples: [
      {
        title: copy("Etiket çıkar", "Remove label"),
        request: `DELETE /conversations/${CONVERSATION}/labels/${LABEL}
Authorization: Bearer <access_token>`,
        response: envelope(
          `{
    "id": "${CONVERSATION}",
    "labels": [
      {
        "id": "${LABEL_KEEP}",
        "name": "Web sitesi"
      }
    ]
  }`,
          "null",
          `"Etiket kaldırıldı."`,
        ),
      },
    ],
  },
  "conversations-send": {
    auth: "bearer",
    contentType: "application/json",
    description: copy(
      "WhatsApp Business kanalında 24 saatlik oturum açıkken gönderir. Son gelen mesaj 24 saatten yeniyse oturum açıktır. phone ile contact_id birlikte gitmez. Gövde serbest metin, tenant şablonu veya medyadır. Meta şablonu bu çağrıda kullanılmaz. name, email ve company_name doluysa kişi yazılır; boş alan mevcut değeri silmez. Yanıt kuyruğa alındığını bildirir, send_status pending döner.",
      "Sends on a WhatsApp Business channel while the 24-hour session is open. The session is open when the last inbound message is newer than 24 hours. phone and contact_id are mutually exclusive. The body is free text, a tenant template, or media. A Meta template is not used on this call. name, email, and company_name are written when present; an empty field does not clear the stored value. The response means the message was queued and send_status is pending.",
    ),
    params: [
      param("channel_id", "body", "string", true, "WhatsApp Business kanalı. ObjectId.", "WhatsApp Business channel. ObjectId."),
      param("contact_id", "body", "string", false, "Var olan kişi. phone ile birlikte gönderilmez.", "Existing contact. Do not send it together with phone."),
      param("phone", "body", "string", false, "Ülke kodlu numara, örneğin 905551112233. Kişi yoksa oluşturulur.", "Number with country code, for example 15125550148. A missing contact is created."),
      param("message", "body", "string", false, "Serbest metin. Medyada açıklama olarak gider. Şablon varken gönderilirse şablon metnini ezer.", "Free text. With media it is a caption. When a template is set, message replaces the template text."),
      param("template_id", "body", "string", false, "Tenant şablonu.", "Tenant template."),
      param("template_variables", "body", "object", false, "Tenant şablonundaki değişkenler. Anahtar şablondaki ad, değer metindir.", "Variables for the tenant template. Keys are template names, values are strings."),
      param("images", "body", "string[]", false, "Herkese açık resim URL’leri.", "Public image URLs."),
      param("videos", "body", "string[]", false, "Herkese açık video URL’leri.", "Public video URLs."),
      param("audios", "body", "string[]", false, "Herkese açık ses URL’leri.", "Public audio URLs."),
      param("documents", "body", "string[]", false, "Herkese açık belge URL’leri.", "Public document URLs."),
      param("name", "body", "string", false, "Kişi adı. Doluysa yazılır.", "Contact name. Written when present."),
      param("email", "body", "string", false, "Kişi e-postası. Doluysa yazılır.", "Contact email. Written when present."),
      param("company_name", "body", "string", false, "Şirket adı. Doluysa yazılır.", "Company name. Written when present."),
    ],
    samples: [
      {
        title: copy("Metin", "Text"),
        request: `POST /conversations/send
Authorization: Bearer <access_token>
Content-Type: application/json

{
  "channel_id": "${ID}",
  "phone": "905551112233",
  "message": "Merhaba, siparişiniz hazır."
}`,
        response: envelope(
          `{
    "message_id": "${MESSAGE}",
    "conversation_id": "${CONVERSATION}",
    "channel_id": "${ID}",
    "contact_id": "${CONTACT}",
    "send_status": "pending"
  }`,
          "null",
          '"Mesaj kuyruğa alındı"',
        ),
      },
    ],
  },
  "conversations-send-closed": {
    auth: "bearer",
    contentType: "application/json",
    description: copy(
      "WhatsApp Business kanalında oturum kapalıyken Meta şablonuyla gönderir. Konuşma yoksa veya son gelen mesaj 24 saatten eskiyse oturum kapalıdır. phone ile contact_id birlikte gitmez. whatsapp_template_id zorunludur; yoksa 400 WHATSAPP_TEMPLATE_REQUIRED döner. message doluysa şablon metnini ezer. Medya bu çağrıda gönderilmez. name, email ve company_name doluysa kişi yazılır. Yanıt kuyruğa alındığını bildirir, send_status pending döner.",
      "Sends a Meta template on a WhatsApp Business channel when the session is closed. The session is closed when there is no conversation or the last inbound message is older than 24 hours. phone and contact_id are mutually exclusive. whatsapp_template_id is required; without it the response is 400 WHATSAPP_TEMPLATE_REQUIRED. message replaces the template text when present. Media is not sent on this call. name, email, and company_name are written when present. The response means the message was queued and send_status is pending.",
    ),
    params: [
      param("channel_id", "body", "string", true, "WhatsApp Business kanalı. ObjectId.", "WhatsApp Business channel. ObjectId."),
      param("contact_id", "body", "string", false, "Var olan kişi. phone ile birlikte gönderilmez.", "Existing contact. Do not send it together with phone."),
      param("phone", "body", "string", false, "Ülke kodlu numara, örneğin 905551112233. Kişi yoksa oluşturulur.", "Number with country code, for example 15125550148. A missing contact is created."),
      param("whatsapp_template_id", "body", "string", true, "Meta WhatsApp şablonu.", "Meta WhatsApp template."),
      param("whatsapp_template_parameters", "body", "object", false, "header, body ve buttons. Şablonda değişken yoksa boş nesne yeter.", "header, body, and buttons. An empty object is enough when the template has no variables."),
      param("message", "body", "string", false, "Doluysa şablon metnini ezer.", "Replaces the template text when present."),
      param("name", "body", "string", false, "Kişi adı. Doluysa yazılır.", "Contact name. Written when present."),
      param("email", "body", "string", false, "Kişi e-postası. Doluysa yazılır.", "Contact email. Written when present."),
      param("company_name", "body", "string", false, "Şirket adı. Doluysa yazılır.", "Company name. Written when present."),
    ],
    samples: [
      {
        title: copy("Meta şablonu", "Meta template"),
        request: `POST /conversations/send
Authorization: Bearer <access_token>
Content-Type: application/json

{
  "channel_id": "${ID}",
  "phone": "905551112233",
  "whatsapp_template_id": "${WABA}",
  "whatsapp_template_parameters": {
    "header": { "1": "Sipariş bildirimi" },
    "body": { "1": "Ayşe", "2": "1042" },
    "buttons": { "0": { "url_suffix": "1042" } }
  },
  "name": "Ayşe Yılmaz"
}`,
        response: envelope(
          `{
    "message_id": "${MESSAGE}",
    "conversation_id": "${CONVERSATION}",
    "channel_id": "${ID}",
    "contact_id": "${CONTACT}",
    "send_status": "pending"
  }`,
          "null",
          '"Mesaj kuyruğa alındı"',
        ),
      },
    ],
  },
  "conversations-send-sms": {
    auth: "bearer",
    contentType: "application/json",
    description: copy(
      "SMS kanalından gönderir. phone ile contact_id birlikte gitmez. Gövde serbest metin veya tenant şablonudur. WhatsApp şablonu ve medya bu kanalda kullanılmaz. name, email ve company_name doluysa kişi yazılır. Yanıt kuyruğa alındığını bildirir, send_status pending döner.",
      "Sends on an SMS channel. phone and contact_id are mutually exclusive. The body is free text or a tenant template. WhatsApp templates and media are not used on this channel. name, email, and company_name are written when present. The response means the message was queued and send_status is pending.",
    ),
    params: [
      param("channel_id", "body", "string", true, "SMS kanalı. ObjectId.", "SMS channel. ObjectId."),
      param("contact_id", "body", "string", false, "Var olan kişi. phone ile birlikte gönderilmez.", "Existing contact. Do not send it together with phone."),
      param("phone", "body", "string", false, "Ülke kodlu numara, örneğin 905551112233. Kişi yoksa oluşturulur.", "Number with country code, for example 15125550148. A missing contact is created."),
      param("message", "body", "string", false, "SMS metni. Şablon varken gönderilirse şablon metnini ezer.", "SMS text. When a template is set, message replaces the template text."),
      param("template_id", "body", "string", false, "Tenant şablonu.", "Tenant template."),
      param("template_variables", "body", "object", false, "Tenant şablonundaki değişkenler. Anahtar şablondaki ad, değer metindir.", "Variables for the tenant template. Keys are template names, values are strings."),
      param("name", "body", "string", false, "Kişi adı. Doluysa yazılır.", "Contact name. Written when present."),
      param("email", "body", "string", false, "Kişi e-postası. Doluysa yazılır.", "Contact email. Written when present."),
      param("company_name", "body", "string", false, "Şirket adı. Doluysa yazılır.", "Company name. Written when present."),
    ],
    samples: [
      {
        title: copy("Metin", "Text"),
        request: `POST /conversations/send
Authorization: Bearer <access_token>
Content-Type: application/json

{
  "channel_id": "${SMS}",
  "phone": "905551112233",
  "message": "Siparişiniz kargoya verildi.",
  "name": "Ayşe Yılmaz"
}`,
        response: envelope(
          `{
    "message_id": "${MESSAGE}",
    "conversation_id": "${CONVERSATION}",
    "channel_id": "${SMS}",
    "contact_id": "${CONTACT}",
    "send_status": "pending"
  }`,
          "null",
          '"Mesaj kuyruğa alındı"',
        ),
      },
    ],
  },
  "conversations-send-personal": {
    auth: "bearer",
    contentType: "application/json",
    description: copy(
      "WhatsApp Personal kanalından gönderir. 24 saatlik oturum ve Meta şablonu yoktur; whatsapp_template_id kullanılmaz. phone ile contact_id birlikte gitmez. Gövde serbest metin, tenant şablonu veya medyadır. name, email ve company_name doluysa kişi yazılır; boş alan mevcut değeri silmez. Yanıt kuyruğa alındığını bildirir, send_status pending döner.",
      "Sends on a WhatsApp Personal channel. There is no 24-hour session and no Meta template; whatsapp_template_id is not used. phone and contact_id are mutually exclusive. The body is free text, a tenant template, or media. name, email, and company_name are written when present; an empty field does not clear the stored value. The response means the message was queued and send_status is pending.",
    ),
    params: [
      param("channel_id", "body", "string", true, "WhatsApp Personal kanalı. ObjectId.", "WhatsApp Personal channel. ObjectId."),
      param("contact_id", "body", "string", false, "Var olan kişi. phone ile birlikte gönderilmez.", "Existing contact. Do not send it together with phone."),
      param("phone", "body", "string", false, "Ülke kodlu numara, örneğin 905551112233. Kişi yoksa oluşturulur.", "Number with country code, for example 15125550148. A missing contact is created."),
      param("message", "body", "string", false, "Serbest metin. Medyada açıklama olarak gider. Şablon varken gönderilirse şablon metnini ezer.", "Free text. With media it is a caption. When a template is set, message replaces the template text."),
      param("template_id", "body", "string", false, "Tenant şablonu.", "Tenant template."),
      param("template_variables", "body", "object", false, "Tenant şablonundaki değişkenler. Anahtar şablondaki ad, değer metindir.", "Variables for the tenant template. Keys are template names, values are strings."),
      param("images", "body", "string[]", false, "Herkese açık resim URL’leri.", "Public image URLs."),
      param("videos", "body", "string[]", false, "Herkese açık video URL’leri.", "Public video URLs."),
      param("audios", "body", "string[]", false, "Herkese açık ses URL’leri.", "Public audio URLs."),
      param("documents", "body", "string[]", false, "Herkese açık belge URL’leri.", "Public document URLs."),
      param("name", "body", "string", false, "Kişi adı. Doluysa yazılır.", "Contact name. Written when present."),
      param("email", "body", "string", false, "Kişi e-postası. Doluysa yazılır.", "Contact email. Written when present."),
      param("company_name", "body", "string", false, "Şirket adı. Doluysa yazılır.", "Company name. Written when present."),
    ],
    samples: [
      {
        title: copy("Metin", "Text"),
        request: `POST /conversations/send
Authorization: Bearer <access_token>
Content-Type: application/json

{
  "channel_id": "${PERSONAL}",
  "phone": "905551112233",
  "message": "Merhaba, siparişiniz hazır.",
  "name": "Ayşe Yılmaz"
}`,
        response: envelope(
          `{
    "message_id": "${MESSAGE}",
    "conversation_id": "${CONVERSATION}",
    "channel_id": "${PERSONAL}",
    "contact_id": "${CONTACT}",
    "send_status": "pending"
  }`,
          "null",
          '"Mesaj kuyruğa alındı"',
        ),
      },
    ],
  },
  "contacts-list": {
    auth: "bearer",
    description: copy(
      "Kişileri sayfalar. Sayfa başı 100 kayıt. search; ad, telefon, e-posta, şirket ve platform_id alanlarında arar. channel_id ve platform ile süzülür.",
      "Pages contacts, 100 per page. search matches name, phone, email, company, and platform_id. Filter with channel_id and platform.",
    ),
    params: [
      param("page", "query", "number", false, "Sayfa numarası. Varsayılan 1.", "Page number. Defaults to 1."),
      param("search", "query", "string", false, "Ad, telefon, e-posta, şirket veya platform_id içinde arar.", "Matches name, phone, email, company, or platform_id."),
      param("channel_id", "query", "string", false, "Yalnızca bu kanaldaki kişiler.", "Only contacts on this channel."),
      param("platform", "query", "string", false, "Kanal türü. Örnek: whatsappbusiness, whatsapp, sms, email.", "Channel type. Examples: whatsappbusiness, whatsapp, sms, email."),
    ],
    samples: [
      {
        title: copy("Aramalı liste", "Filtered list"),
        request: `GET /contacts?page=1&search=Ayşe&platform=whatsappbusiness
Authorization: Bearer <access_token>`,
        response: envelope(
          `[
    {
      "id": "${CONTACT}",
      "channel_id": "${ID}",
      "platform": "whatsappbusiness",
      "platform_id": "905551112233",
      "name": "Ayşe Yılmaz",
      "phone": "905551112233",
      "email": "ayse@example.com",
      "company_name": "Acme A.Ş.",
      "is_active": true,
      "lead_status": "interested"
    }
  ]`,
          `{ "total": 1, "page": 1, "limit": 100, "pages": 1 }`,
        ),
      },
    ],
  },
  "contacts-find": {
    auth: "bearer",
    description: copy(
      "Telefon, WhatsApp veya e-posta ile kişiyi bulur. phone, whatsapp ve email sorgu alanlarından en az biri zorunludur; alanlar tekrarlanabilir. Telefon kişi platformunda, WhatsApp hem business hem personal, e-posta email platformunda aranır. Kayıt oluşturulmaz. Yanıtta yalnızca id, name, company_name, phone, email ve platform vardır.",
      "Finds a contact by phone, WhatsApp number, or email. At least one of phone, whatsapp, and email is required, and each may be repeated. A phone is looked up on the phone platform, WhatsApp on both business and personal, and an email on the email platform. Nothing is created. The response includes only id, name, company_name, phone, email, and platform.",
    ),
    params: [
      param("phone", "query", "string", false, "Kişi platformundaki numara. Ülke kodlu, 8–15 hane. Tekrarlanabilir.", "Number on the phone platform. Country code, 8–15 digits. Repeatable."),
      param("whatsapp", "query", "string", false, "WhatsApp business ve personal kayıtlarında aranır. Tekrarlanabilir.", "Matched on WhatsApp business and personal. Repeatable."),
      param("email", "query", "string", false, "E-posta platformunda aranır. Tekrarlanabilir.", "Matched on the email platform. Repeatable."),
    ],
    samples: [
      {
        title: copy("Kişi bul", "Find contact"),
        request: `GET /contacts/find?phone=905551112233&whatsapp=905551112233&email=ayse@example.com
Authorization: Bearer <access_token>`,
        response: envelope(`[
    {
      "id": "${CONTACT}",
      "name": "Ayşe Yılmaz",
      "company_name": "Acme A.Ş.",
      "phone": "905551112233",
      "email": null,
      "platform": "whatsappbusiness"
    }
  ]`),
      },
    ],
  },
  "contacts-detail": {
    auth: "bearer",
    description: copy(
      "Tek kişi. Yanıtta sağlayıcı kimliği yoktur. Kayıt yoksa 404 CONTACT_NOT_FOUND döner.",
      "One contact. The provider id is omitted. A missing record returns 404 CONTACT_NOT_FOUND.",
    ),
    params: [
      param("id", "path", "string", true, "Kişi kimliği.", "Contact id."),
    ],
    samples: [
      {
        title: copy("Kişi", "Contact"),
        request: `GET /contacts/${CONTACT}
Authorization: Bearer <access_token>`,
        response: envelope(`{
    "id": "${CONTACT}",
    "channel_id": "${ID}",
    "platform": "whatsappbusiness",
    "platform_id": "905551112233",
    "name": "Ayşe Yılmaz",
    "company_name": "Acme A.Ş.",
    "phone": "905551112233",
    "email": "ayse@example.com",
    "is_active": true,
    "lead_status": "interested",
    "language_code": "tr"
  }`),
      },
    ],
  },
  "contacts-create": {
    auth: "bearer",
    contentType: "application/json",
    description: copy(
      "Kişi açar. Kanal türü hangi kimliğin zorunlu olduğunu belirler. WhatsApp ve SMS’te phone veya platform_id yeter. E-posta kanalında email veya platform_id e-posta olmalıdır. Diğer kanallar platform_id ister. platform ve provider gövdeden alınmaz, kanaldan gelir. Başarı 201 döner.",
      "Creates a contact. The channel type decides which identity is required. WhatsApp and SMS accept phone or platform_id. An email channel needs email, or platform_id as an email address. Other channels require platform_id. platform and provider are taken from the channel, not the body. Success is 201.",
    ),
    params: [
      param("channel_id", "body", "string", true, "Kişinin bağlanacağı kanal.", "Channel the contact belongs to."),
      param("phone", "body", "string", false, "Telefon kanallarında kimlik. platform_id yoksa yeterlidir.", "Identity on phone channels. Enough when platform_id is absent."),
      param("email", "body", "string", false, "E-posta kanalında kimlik.", "Identity on an email channel."),
      param("platform_id", "body", "string", false, "Kanalın kendi kimliği. Telefon kanalında numara olarak da kullanılır.", "The channel’s own identity. On a phone channel it can be the number."),
      param("name", "body", "string", false, "Görünen ad.", "Display name."),
      param("company_name", "body", "string", false, "Şirket adı.", "Company name."),
    ],
    samples: [
      {
        title: copy("Telefonla oluştur", "Create from a phone"),
        request: `POST /contacts
Authorization: Bearer <access_token>
Content-Type: application/json

{
  "channel_id": "${ID}",
  "phone": "905551112233",
  "name": "Ayşe Yılmaz",
  "email": "ayse@example.com",
  "company_name": "Acme A.Ş."
}`,
        response: envelope(
          `{
    "id": "${CONTACT}",
    "channel_id": "${ID}",
    "platform": "whatsappbusiness",
    "platform_id": "905551112233",
    "name": "Ayşe Yılmaz",
    "phone": "905551112233",
    "email": "ayse@example.com",
    "company_name": "Acme A.Ş.",
    "is_active": true
  }`,
          "null",
          '"Kişi oluşturuldu"',
        ),
      },
    ],
  },
  "contacts-capture": {
    auth: "bearer",
    contentType: "application/json",
    description: copy(
      "phones, whatsapp veya emails dizilerinden en az biriyle kişiyi günceller ya da oluşturur. Telefon kişi platformunda, WhatsApp hem business hem personal, e-posta email platformunda aranır. Var olan kişi profil alanlarıyla güncellenir; yoksa açılır. Başarı 201 döner. data.created yeni kayıtlar, data.updated güncellenenlerdir. Her öğede id, name, company_name, phone, email ve platform vardır. Kimlik yoksa 400 IDENTITY_REQUIRED. tag_id bu tenant’ın etiketi olmalıdır; değilse 400 TAG_INVALID.",
      "Updates or creates contacts from at least one of phones, whatsapp, or emails. A phone is matched on the phone platform, WhatsApp on both business and personal, and an email on the email platform. An existing contact is updated with the profile fields; a missing one is created. Success is 201. data.created holds new records and data.updated holds the ones that changed. Each item has id, name, company_name, phone, email, and platform. Missing identity returns 400 IDENTITY_REQUIRED. tag_id must be a label of this tenant, or the response is 400 TAG_INVALID.",
    ),
    params: [
      param("phones", "body", "string[]", false, "Kişi platformu. Ülke kodlu numaralar. En fazla 15. Üç kimlik alanından en az biri dolu olmalıdır.", "Phone platform. Numbers with a country code. At most 15. At least one of the three identity fields is required."),
      param("whatsapp", "body", "string[]", false, "Her numara hem WhatsApp business hem personal olarak aranır. En fazla 15.", "Each number is matched on both WhatsApp business and personal. At most 15."),
      param("emails", "body", "string[]", false, "E-posta platformu. En fazla 15.", "Email platform. At most 15."),
      param("name", "body", "string", false, "Ad. En fazla 200 karakter. Boşsa şirket adı kullanılır.", "Name. At most 200 characters. The company name is used when this is empty."),
      param("company_name", "body", "string", false, "Şirket adı. En fazla 200 karakter.", "Company name. At most 200 characters."),
      param("website", "body", "string", false, "Web sitesi. http veya https.", "Website. http or https."),
      param("source_url", "body", "string", false, "Kaydın alındığı sayfa. http veya https.", "Page the lead was taken from. http or https."),
      param("description", "body", "string", false, "Kısa açıklama. En fazla 280 karakter.", "Short description. At most 280 characters."),
      param("address", "body", "string", false, "Adres. En fazla 300 karakter.", "Address. At most 300 characters."),
      param("city", "body", "string", false, "Şehir. En fazla 80 karakter.", "City. At most 80 characters."),
      param("country", "body", "string", false, "Ülke. En fazla 80 karakter. Örnek: TR.", "Country. At most 80 characters. Example: TR."),
      param("note", "body", "string", false, "Kişi notuna eklenir. En fazla 2000 karakter.", "Appended to the contact notes. At most 2000 characters."),
      param("tag_id", "body", "string", false, "Tenant etiketi. GET /labels içindeki id. Geçersizse 400 TAG_INVALID.", "Tenant label. An id from GET /labels. Invalid values return 400 TAG_INVALID."),
      param("socials", "body", "object[]", false, "platform ve url. platform: instagram, facebook, linkedin, x, youtube. En fazla 10.", "platform and url. platform is instagram, facebook, linkedin, x, or youtube. At most 10."),
    ],
    samples: [
      {
        title: copy("Yakala", "Capture"),
        request: `POST /contacts/capture
Authorization: Bearer <access_token>
Content-Type: application/json

{
  "phones": ["905551112233"],
  "whatsapp": ["905551112233"],
  "emails": ["ayse@example.com"],
  "name": "Ayşe Yılmaz",
  "company_name": "Acme A.Ş.",
  "website": "https://acme.example",
  "source_url": "https://example.com/listing",
  "description": "Vitrin iletişim bilgisi",
  "address": "Moda Cad. 1",
  "city": "İstanbul",
  "country": "TR",
  "note": "Web sitesinden alındı",
  "tag_id": "${LABEL}",
  "socials": [
    {
      "platform": "instagram",
      "url": "https://instagram.com/acme"
    }
  ]
}`,
        response: envelope(
          `{
    "created": [
      {
        "id": "${CONTACT}",
        "name": "Ayşe Yılmaz",
        "company_name": "Acme A.Ş.",
        "phone": "905551112233",
        "email": null,
        "platform": "whatsappbusiness"
      }
    ],
    "updated": []
  }`,
          "null",
          '"Kişi oluşturuldu"',
        ),
      },
    ],
  },
  "contacts-update": {
    auth: "bearer",
    contentType: "application/json",
    description: copy(
      "Gönderilen profil alanlarını günceller. phone ve platform_id yoksa kimlik değişmez. Telefon kanalında phone, platform_id olarak yeniden hesaplanır. Aynı kimlik başka kişideyse 409 CONTACT_PLATFORM_EXISTS döner.",
      "Updates the profile fields you send. Without phone and platform_id the identity stays. On a phone channel, phone is rewritten as platform_id. If that identity already belongs to someone else the response is 409 CONTACT_PLATFORM_EXISTS.",
    ),
    params: [
      param("id", "path", "string", true, "Güncellenecek kişi.", "Contact to update."),
      param("name", "body", "string", false, "Yeni ad.", "New name."),
      param("company_name", "body", "string", false, "Yeni şirket adı.", "New company name."),
      param("email", "body", "string", false, "Yeni e-posta.", "New email."),
      param("phone", "body", "string", false, "Yeni telefon. Kimliği de değiştirebilir.", "New phone. This can also change the identity."),
      param("lead_status", "body", "string", false, "Satış durumu. Örnek: interested, contacted, customer.", "Sales status. Examples: interested, contacted, customer."),
    ],
    samples: [
      {
        title: copy("Profil", "Profile"),
        request: `PUT /contacts/${CONTACT}
Authorization: Bearer <access_token>
Content-Type: application/json

{
  "name": "Ayşe Yılmaz",
  "company_name": "Acme A.Ş.",
  "email": "ayse@example.com"
}`,
        response: envelope(`{
    "id": "${CONTACT}",
    "name": "Ayşe Yılmaz",
    "company_name": "Acme A.Ş.",
    "email": "ayse@example.com",
    "phone": "905551112233"
  }`),
      },
    ],
  },
  "contacts-upsert": {
    auth: "bearer",
    contentType: "application/json",
    description: copy(
      "Kimlikle toplu günceller veya oluşturur. filter içinde contact_id, phone veya email alanlarından en az biri zorunludur. Eşleşen her kayıt payload ile güncellenir. Eşleşme yoksa phone veya email ile kişi açılır; payload’da o kimlik yoksa filter’daki değer kullanılır. payload yerine data da kabul edilir. referral gelen anahtarları mevcut kaynak bilgisiyle birleştirir.",
      "Updates every match or creates one. filter needs at least one of contact_id, phone, or email. Every match is updated with payload. If nothing matches, a contact is created from phone or email; when payload omits that identity, the filter value is used. data is accepted in place of payload. referral merges the keys you send into the stored source object.",
    ),
    params: [
      param("filter.contact_id", "body", "string | null", false, "Doğrudan kişi kimliği. phone ve email ile birlikte en az biri dolu olmalıdır.", "Contact id. At least one of contact_id, phone, or email must be set."),
      param("filter.phone", "body", "string | null", false, "Bu numaraya sahip kişiler.", "Contacts with this phone number."),
      param("filter.email", "body", "string | null", false, "Bu e-postaya sahip kişiler.", "Contacts with this email."),
      param("filter.platform", "body", "string | null", false, "Verilirse eşleşme yalnızca o platformda aranır.", "When set, matches are limited to that platform."),
      param("filter.channel_id", "body", "string | null", false, "Verilirse eşleşme o kanalla sınırlanır. Oluşturmada kanal olarak kullanılır.", "When set, matches are limited to that channel. Used as the channel on create."),
      param("payload", "body", "object", true, "Yazılacak profil alanları. data anahtarı da aynı işi görür.", "Profile fields to write. The data key does the same job."),
      param("payload.name", "body", "string", false, "Ad.", "Name."),
      param("payload.company_name", "body", "string", false, "Şirket.", "Company."),
      param("payload.lead_status", "body", "string", false, "Satış durumu.", "Sales status."),
      param("payload.job_title", "body", "string", false, "Ünvan.", "Job title."),
      param("payload.sector", "body", "string", false, "Sektör.", "Sector."),
      param("payload.website", "body", "string", false, "Web sitesi.", "Website."),
      param("payload.city", "body", "string", false, "Şehir.", "City."),
      param("payload.district", "body", "string", false, "İlçe.", "District."),
      param("payload.neighborhood", "body", "string", false, "Mahalle.", "Neighborhood."),
      param("payload.country", "body", "string", false, "Ülke kodu. Örnek: TR.", "Country code. Example: TR."),
      param("payload.language_code", "body", "string", false, "Dil kodu. Örnek: tr.", "Language code. Example: tr."),
      param("payload.is_active", "body", "boolean", false, "Kişi aktif mi.", "Whether the contact is active."),
      param("payload.referral", "body", "object", false, "utm_source, utm_medium, utm_campaign, utm_term, utm_content, source_url, referrer.", "utm_source, utm_medium, utm_campaign, utm_term, utm_content, source_url, referrer."),
    ],
    samples: [
      {
        title: copy("Telefonla yaz veya aç", "Upsert by phone"),
        request: `PUT /contacts/update
Authorization: Bearer <access_token>
Content-Type: application/json

{
  "filter": {
    "contact_id": null,
    "phone": "905551112233",
    "email": null,
    "platform": "whatsappbusiness",
    "channel_id": "${ID}"
  },
  "payload": {
    "name": "Ayşe Yılmaz",
    "lead_status": "interested",
    "city": "İstanbul",
    "country": "TR",
    "language_code": "tr",
    "referral": {
      "utm_source": "google",
      "utm_medium": "cpc"
    }
  }
}`,
        response: envelope(
          `{
    "created": [],
    "updated": [
      {
        "id": "${CONTACT}",
        "phone": "905551112233",
        "name": "Ayşe Yılmaz",
        "lead_status": "interested"
      }
    ]
  }`,
          `{ "matched": 1, "created": 0, "updated": 1 }`,
        ),
      },
    ],
  },
  "labels-list": {
    auth: "bearer",
    description: copy(
      "Tenant etiketlerini isim sırasıyla sayfalar. Sayfa başı 500 kayıt. Her kayıtta yalnızca id ve name vardır.",
      "Pages the tenant’s labels by name. 500 records per page. Each record has only id and name.",
    ),
    params: [
      param("page", "query", "number", false, "Sayfa numarası. Varsayılan 1.", "Page number. Defaults to 1."),
    ],
    samples: [
      {
        title: copy("Liste", "List"),
        request: `GET /labels?page=1
Authorization: Bearer <access_token>`,
        response: envelope(
          `[
    {
      "id": "${LABEL}",
      "name": "Web sitesi"
    }
  ]`,
          `{ "total": 1, "page": 1, "limit": 500, "pages": 1 }`,
        ),
      },
    ],
  },
  "departments-list": {
    auth: "bearer",
    description: copy(
      "Atamada kullanılabilen aktif departmanlar. Sayfa başı 500 kayıt, isim sırası. Her kayıtta yalnızca id ve name vardır. Pasif veya başka tenant’a ait departman dönmez.",
      "Active departments that can receive an assignment. 500 records per page, sorted by name. Each record has only id and name. Inactive departments and other tenants’ departments are omitted.",
    ),
    params: [
      param("page", "query", "number", false, "Sayfa numarası. Varsayılan 1.", "Page number. Defaults to 1."),
    ],
    samples: [
      {
        title: copy("Liste", "List"),
        request: `GET /departments?page=1
Authorization: Bearer <access_token>`,
        response: envelope(
          `[
    {
      "id": "${DEPARTMENT}",
      "name": "Satış"
    }
  ]`,
          `{ "total": 1, "page": 1, "limit": 500, "pages": 1 }`,
        ),
      },
    ],
  },
  "agents-list": {
    auth: "bearer",
    description: copy(
      "Atamada kullanılabilen aktif çalışanlar. id, name ve department döner. E-posta dönmez. department_id yokken departmanı olmayan çalışan da listede yer alır. department_id verilirse yalnızca o departmandaki çalışanlar döner. Geçersiz department_id 400 INVALID_ID döner.",
      "Active employees that can receive an assignment. Returns id, name, and department. Email is omitted. Without department_id, an employee who has no department is included. With department_id, only employees in that department are returned. An invalid department_id is 400 INVALID_ID.",
    ),
    params: [
      param("page", "query", "number", false, "Sayfa numarası. Varsayılan 1. Sayfa başı 500.", "Page number. Defaults to 1. 500 per page."),
      param("department_id", "query", "string", false, "Verilirse yalnızca bu departmandaki çalışanlar döner.", "When set, only employees in this department are returned."),
    ],
    samples: [
      {
        title: copy("Tüm çalışanlar", "All employees"),
        request: `GET /agents?page=1
Authorization: Bearer <access_token>`,
        response: envelope(
          `[
    {
      "id": "${AGENT}",
      "name": "Deniz Kaya",
      "department": null
    },
    {
      "id": "65f1a2b3c4d5e6f7a8b9c0df",
      "name": "Ayşe Yılmaz",
      "department": {
        "id": "${DEPARTMENT}",
        "name": "Satış"
      }
    }
  ]`,
          `{ "total": 2, "page": 1, "limit": 500, "pages": 1 }`,
        ),
      },
      {
        title: copy("Departmana göre", "By department"),
        request: `GET /agents?page=1&department_id=${DEPARTMENT}
Authorization: Bearer <access_token>`,
        response: envelope(
          `[
    {
      "id": "65f1a2b3c4d5e6f7a8b9c0df",
      "name": "Ayşe Yılmaz",
      "department": {
        "id": "${DEPARTMENT}",
        "name": "Satış"
      }
    }
  ]`,
          `{ "total": 1, "page": 1, "limit": 500, "pages": 1 }`,
        ),
      },
    ],
  },
  "channels-list": {
    auth: "bearer",
    description: copy(
      "Kanalları listeler. Kimlik bilgisi, token ve webhook dönmez. is_connected kayıtlı bağlantı durumudur; canlı sağlayıcı sorgusu yapılmaz. platform ve is_active ile süzülür.",
      "Lists channels. Credentials, tokens, and webhooks are omitted. is_connected is the stored connection state, not a live provider check. Filter with platform and is_active.",
    ),
    params: [
      param("page", "query", "number", false, "Sayfa numarası. Varsayılan 1. Sayfa başı 100.", "Page number. Defaults to 1. 100 per page."),
      param("platform", "query", "string", false, "Kanal türü. Örnek: whatsappbusiness.", "Channel type. Example: whatsappbusiness."),
      param("is_active", "query", "boolean", false, "true veya false. Sorgu metni olarak gider.", "true or false, sent as text."),
    ],
    samples: [
      {
        title: copy("Aktif WhatsApp kanalları", "Active WhatsApp channels"),
        request: `GET /channels?page=1&platform=whatsappbusiness&is_active=true
Authorization: Bearer <access_token>`,
        response: envelope(
          `[
    {
      "id": "${ID}",
      "name": "Satış hattı",
      "platform": "whatsappbusiness",
      "provider": "meta",
      "category": "messaging",
      "is_active": true,
      "is_connected": true,
      "disconnected_at": null
    }
  ]`,
          `{ "total": 1, "page": 1, "limit": 100, "pages": 1 }`,
        ),
      },
    ],
  },
  "channels-connection": {
    auth: "bearer",
    description: copy(
      "Kanalın bağlı ve aktif olup olmadığını döner. Kayıt yoksa 404 CHANNEL_NOT_FOUND.",
      "Returns whether the channel is connected and active. A missing channel is 404 CHANNEL_NOT_FOUND.",
    ),
    params: [
      param("id", "path", "string", true, "Kanal kimliği.", "Channel id."),
    ],
    samples: [
      {
        title: copy("Bağlantı", "Connection"),
        request: `GET /channels/${ID}/connection
Authorization: Bearer <access_token>`,
        response: envelope(`{
    "channel_id": "${ID}",
    "name": "Satış hattı",
    "platform": "whatsappbusiness",
    "provider": "meta",
    "is_active": true,
    "is_connected": true,
    "disconnected_at": null
  }`),
      },
    ],
  },
  "templates-list": {
    auth: "bearer",
    description: copy(
      "Tenant’ın kendi mesaj şablonları. Gönderimde template_id olarak kullanılır. search başlık ve metinde arar. Sayfa başı 100.",
      "The tenant’s own message templates, used as template_id when sending. search matches title and message. 100 per page.",
    ),
    params: [
      param("page", "query", "number", false, "Sayfa numarası. Varsayılan 1.", "Page number. Defaults to 1."),
      param("search", "query", "string", false, "Başlık ve mesaj metninde arar.", "Matches title and message body."),
      param("message_type", "query", "string", false, "Şablon türü. Örnek: text.", "Template type. Example: text."),
      param("is_active", "query", "boolean", false, "true veya false.", "true or false."),
      param("tag", "query", "string", false, "Etiket. Örnek: order.", "Tag. Example: order."),
    ],
    samples: [
      {
        title: copy("Aktif metin şablonları", "Active text templates"),
        request: `GET /templates?page=1&search=siparis&message_type=text&is_active=true&tag=order
Authorization: Bearer <access_token>`,
        response: envelope(
          `[
    {
      "id": "${TEMPLATE}",
      "title": "Sipariş hazır",
      "message": "Merhaba {{name}}, sipariş {{order_no}} hazır.",
      "message_type": "text",
      "is_active": true,
      "tags": ["order"]
    }
  ]`,
          `{ "total": 1, "page": 1, "limit": 100, "pages": 1 }`,
        ),
      },
    ],
  },
  "templates-detail": {
    auth: "bearer",
    description: copy(
      "Tek tenant şablonu. embedding alanı dönmez.",
      "One tenant template. The embedding field is omitted.",
    ),
    params: [
      param("id", "path", "string", true, "Şablon kimliği.", "Template id."),
    ],
    samples: [
      {
        title: copy("Şablon", "Template"),
        request: `GET /templates/${TEMPLATE}
Authorization: Bearer <access_token>`,
        response: envelope(`{
    "id": "${TEMPLATE}",
    "title": "Sipariş hazır",
    "message": "Merhaba {{name}}, sipariş {{order_no}} hazır.",
    "message_type": "text",
    "is_active": true,
    "tags": ["order"]
  }`),
      },
    ],
  },
  "waba-list": {
    auth: "bearer",
    description: copy(
      "Bir WhatsApp Business kanalının Meta şablonları. channel_id zorunludur ve kanalın platformu whatsappbusiness olmalıdır. search şablon adında arar.",
      "Meta templates for one WhatsApp Business channel. channel_id is required and the channel platform must be whatsappbusiness. search matches the template name.",
    ),
    params: [
      param("channel_id", "query", "string", true, "WhatsApp Business kanalı.", "WhatsApp Business channel."),
      param("page", "query", "number", false, "Sayfa numarası. Varsayılan 1. Sayfa başı 100.", "Page number. Defaults to 1. 100 per page."),
      param("search", "query", "string", false, "Şablon adında arar.", "Matches the template name."),
      param("language", "query", "string", false, "Dil kodu. Örnek: tr.", "Language code. Example: tr."),
      param("meta_status", "query", "string", false, "Meta durumu. Örnek: APPROVED.", "Meta status. Example: APPROVED."),
      param("local_status", "query", "string", false, "Yerel durum. Örnek: SUBMITTED.", "Local status. Example: SUBMITTED."),
    ],
    samples: [
      {
        title: copy("Onaylı şablonlar", "Approved templates"),
        request: `GET /whatsapp-templates?channel_id=${ID}&page=1&language=tr&meta_status=APPROVED
Authorization: Bearer <access_token>`,
        response: envelope(
          `[
    {
      "id": "${WABA}",
      "channel_id": "${ID}",
      "name": "siparis_hazir",
      "language": "tr",
      "meta_status": "APPROVED",
      "local_status": "SUBMITTED"
    }
  ]`,
          `{ "total": 1, "page": 1, "limit": 100, "pages": 1 }`,
        ),
      },
    ],
  },
  "waba-detail": {
    auth: "bearer",
    description: copy(
      "Tek WhatsApp şablonu.",
      "One WhatsApp template.",
    ),
    params: [
      param("id", "path", "string", true, "WhatsApp şablon kimliği.", "WhatsApp template id."),
    ],
    samples: [
      {
        title: copy("Şablon", "Template"),
        request: `GET /whatsapp-templates/${WABA}
Authorization: Bearer <access_token>`,
        response: envelope(`{
    "id": "${WABA}",
    "channel_id": "${ID}",
    "name": "siparis_hazir",
    "language": "tr",
    "meta_status": "APPROVED",
    "local_status": "SUBMITTED"
  }`),
      },
    ],
  },
  "emails-find": {
    auth: "bearer",
    description: copy(
      "E-posta konuşmalarını kişi kimliği veya e-posta adresi ile bulur. Adres yalnızca e-posta kanalındaki kişide aranır. contact_id veya email zorunludur. Öncelik contact_id, sonra email. contact_id doluysa adres yok sayılır. Adres birden fazla e-posta kişisine denk gelirse hepsinin konuşmaları döner. channel_id verilirse sonuç o kanalla sınırlanır. Kayıt yoksa boş dizi döner. Çöp kutusundaki konuşmalar dönmez. Kimlik yoksa 400 IDENTITY_FILTER_REQUIRED. Geçersiz contact_id 400 INVALID_ID. Geçersiz e-posta 400 EMAIL_INVALID. emails:find gerekir.",
      "Finds email conversations by contact id or email address. The address is matched only on an email-channel contact. contact_id or email is required. Priority is contact_id, then email. A contact_id ignores the address. When an address matches several email contacts, every matching conversation is returned. channel_id limits the result to that channel. No rows returns an empty array. Trashed conversations are omitted. A missing identity is 400 IDENTITY_FILTER_REQUIRED. An invalid contact_id is 400 INVALID_ID. An invalid email is 400 EMAIL_INVALID. Requires emails:find.",
    ),
    params: [
      param("contact_id", "query", "string", false, "Kişi kimliği. Doluysa e-posta yok sayılır.", "Contact id. When set, email is ignored."),
      param("email", "query", "string", false, "E-posta adresi. contact_id yoksa kullanılır.", "Email address. Used when contact_id is absent."),
      param("channel_id", "query", "string", false, "Verilirse yalnızca bu kanaldaki e-posta konuşmaları döner.", "When set, only email conversations on this channel are returned."),
    ],
    samples: [
      {
        title: copy("Kişi kimliğiyle", "By contact id"),
        request: `GET /emails/find?contact_id=${CONTACT}
Authorization: Bearer <access_token>`,
        response: envelope(`[
    {
      "id": "${CONVERSATION}",
      "channel_id": "${ID}",
      "contact_id": "${CONTACT}",
      "platform": "email",
      "status": "open",
      "subject": "Siparişiniz hazır",
      "last_message": "Merhaba, siparişiniz hazır.",
      "last_message_direction": "outgoing",
      "last_time": "2026-12-12T08:00:00.000Z",
      "unread_count": 1
    }
  ]`),
      },
      {
        title: copy("E-posta ile", "By email"),
        request: `GET /emails/find?email=ayse@example.com
Authorization: Bearer <access_token>`,
        response: envelope(`[
    {
      "id": "${CONVERSATION}",
      "channel_id": "${ID}",
      "contact_id": "${CONTACT}",
      "platform": "email",
      "status": "open",
      "subject": "Siparişiniz hazır",
      "last_message": "Merhaba, siparişiniz hazır.",
      "last_message_direction": "outgoing",
      "last_time": "2026-12-12T08:00:00.000Z",
      "unread_count": 1
    }
  ]`),
      },
    ],
  },
  "emails-list": {
    auth: "bearer",
    description: copy(
      "E-posta konuşmalarını sayfalar. Sayfa başı 100 kayıt. Sohbet konuşmaları dönmez. Çöp kutusundaki konuşmalar dönmez. Sıra son mesaj zamanına göredir. emails:list gerekir.",
      "Pages email conversations, 100 per page. Chat conversations are omitted. Trashed conversations are omitted. Order is by the last message time. Requires emails:list.",
    ),
    params: [
      param("page", "query", "number", false, "Sayfa numarası. Varsayılan 1.", "Page number. Defaults to 1."),
      param("channel_id", "query", "string", false, "Yalnızca bu e-posta kanalı.", "Only this email channel."),
      param("contact_id", "query", "string", false, "Yalnızca bu kişinin konuşmaları.", "Only this contact’s conversations."),
      param("status", "query", "string", false, "open veya closed.", "open or closed."),
      param("unread", "query", "string", false, "true yalnızca okunmamışları döner.", "true returns only unread conversations."),
      param("search", "query", "string", false, "Konu veya son mesaj içinde arar.", "Matches the subject or the last message."),
    ],
    samples: [
      {
        title: copy("Gelen kutusu", "Inbox"),
        request: `GET /emails?page=1
Authorization: Bearer <access_token>`,
        response: envelope(
          `[
    {
      "id": "${CONVERSATION}",
      "channel_id": "${ID}",
      "contact_id": "${CONTACT}",
      "platform": "email",
      "status": "open",
      "subject": "Siparişiniz hazır",
      "last_message": "Merhaba, siparişiniz hazır.",
      "last_message_direction": "outgoing",
      "last_time": "2026-12-12T08:00:00.000Z",
      "unread_count": 1
    }
  ]`,
          `{ "total": 1, "page": 1, "limit": 100, "pages": 1 }`,
        ),
      },
    ],
  },
  "emails-messages": {
    auth: "bearer",
    description: copy(
      "Bir e-posta konuşmasındaki iletileri sayfalar. Sayfa başı 100 kayıt. Sıra eskiden yeniye doğrudur. Konuşma e-posta değilse veya başka tenant’a aitse 404 EMAIL_CONVERSATION_NOT_FOUND döner. Geçersiz kimlik 400 INVALID_ID döner. Çöp kutusundaki iletiler dönmez.",
      "Pages the emails inside one email conversation, 100 per page. Order is oldest first. A conversation that is not email, or belongs to another tenant, is 404 EMAIL_CONVERSATION_NOT_FOUND. An invalid id is 400 INVALID_ID. Trashed emails are omitted.",
    ),
    params: [
      param("id", "path", "string", true, "E-posta konuşmasının kimliği.", "Email conversation id."),
      param("page", "query", "number", false, "Sayfa numarası. Varsayılan 1.", "Page number. Defaults to 1."),
    ],
    samples: [
      {
        title: copy("Konuşmadaki e-postalar", "Emails in the conversation"),
        request: `GET /emails/${CONVERSATION}/messages?page=1
Authorization: Bearer <access_token>`,
        response: envelope(
          `[
    {
      "id": "${MESSAGE}",
      "conversation_id": "${CONVERSATION}",
      "channel_id": "${ID}",
      "contact_id": "${CONTACT}",
      "direction": "outgoing",
      "message_type": "email",
      "body": "<p>Merhaba, siparişiniz hazır.</p>",
      "send_status": "sent",
      "send_error": null,
      "sent_at": "2026-12-12T08:00:00.000Z",
      "is_delivered": true,
      "delivered_at": "2026-12-12T08:00:02.000Z",
      "is_read": false,
      "read_at": null,
      "to": ["ada@example.com"],
      "cc": [],
      "bcc": [],
      "images": [],
      "documents": [],
      "createdAt": "2026-12-12T08:00:00.000Z"
    }
  ]`,
          `{ "total": 1, "page": 1, "limit": 100, "pages": 1 }`,
        ),
      },
    ],
  },
  "emails-send": {
    auth: "bearer",
    contentType: "application/json",
    description: copy(
      "E-posta kanalından yeni bir ileti başlatır. to ile contact_id birlikte gitmez. subject ve HTML message zorunludur. from_email kanal mailbox’larından biri olmalıdır; boşsa kanalın varsayılan veya herkese açık adresi kullanılır. API token başka çalışana atanmış mailbox kullanamaz. Aynı request_id ikinci kez gelirse mevcut kayıt döner. Yanıt send_status pending olur.",
      "Starts an email on an email channel. to and contact_id are mutually exclusive. subject and an HTML message are required. from_email must be one of the channel mailboxes; when empty, the channel default or a public mailbox is used. An API token cannot use a mailbox assigned to another employee. A repeated request_id returns the existing record. The response send_status is pending.",
    ),
    params: [
      param("channel_id", "body", "string", true, "E-posta kanalı.", "Email channel."),
      param("to", "body", "string", false, "Alıcı adresi. contact_id ile birlikte gitmez. Kişi yoksa oluşturulur.", "Recipient address. Mutually exclusive with contact_id. A missing contact is created."),
      param("contact_id", "body", "string", false, "Var olan kişi. email veya platform_id adresi dolu olmalıdır.", "Existing contact. email or platform_id must already be an address."),
      param("subject", "body", "string", true, "Konu.", "Subject."),
      param("message", "body", "string", true, "HTML gövde.", "HTML body."),
      param("from_email", "body", "string", false, "Kanal mailbox’ı. Boşsa varsayılan adres kullanılır.", "A channel mailbox. The default address is used when empty."),
      param("cc_attendees", "body", "string[]", false, "Bilgi alıcıları.", "CC addresses."),
      param("bcc_attendees", "body", "string[]", false, "Gizli alıcılar.", "BCC addresses."),
      param("images", "body", "string[]", false, "Resim URL’leri.", "Image URLs."),
      param("documents", "body", "string[]", false, "Belge URL’leri.", "Document URLs."),
      param("request_id", "body", "string", false, "Tekrar koruması. Aynı değer ikinci kez gelirse mevcut kayıt döner.", "Idempotency key. The same value a second time returns the existing record."),
    ],
    samples: [
      {
        title: copy("Adrese gönder", "Send to an address"),
        request: `POST /emails/send
Authorization: Bearer <access_token>
Content-Type: application/json

{
  "channel_id": "${ID}",
  "to": "ayse@example.com",
  "subject": "Siparişiniz hazır",
  "message": "<p>Merhaba, siparişiniz hazır.</p>",
  "cc_attendees": ["muhasebe@example.com"],
  "documents": ["https://cdn.example.com/file.pdf"],
  "request_id": "email-demo-1"
}`,
        response: envelope(
          `{
    "message_id": "${MESSAGE}",
    "conversation_id": "${CONVERSATION}",
    "channel_id": "${ID}",
    "send_status": "pending",
    "subject": "Siparişiniz hazır"
  }`,
          "null",
          '"Mesaj kuyruğa alındı"',
        ),
      },
    ],
  },
  "emails-reply": {
    auth: "bearer",
    contentType: "application/json",
    description: copy(
      "E-posta konuşmasına HTML yanıt yazar. message zorunludur. mode reply veya reply_all olabilir. Konuşma e-posta kanalında değilse 404 döner.",
      "Replies in an email thread with HTML. message is required. mode can be reply or reply_all. A conversation that is not email returns 404.",
    ),
    params: [
      param("conversationId", "path", "string", true, "E-posta konuşması.", "Email conversation."),
      param("message", "body", "string", true, "HTML yanıt.", "HTML reply."),
      param("mode", "body", "string", false, "reply veya reply_all. Varsayılan reply.", "reply or reply_all. Defaults to reply."),
      param("request_id", "body", "string", false, "Aynı değer ikinci kez gelirse mevcut kayıt döner.", "The same value a second time returns the existing record."),
    ],
    samples: [
      {
        title: copy("Yanıt", "Reply"),
        request: `POST /emails/${CONVERSATION}/reply
Authorization: Bearer <access_token>
Content-Type: application/json

{
  "message": "<p>Teşekkürler, notunuz ulaştı.</p>",
  "mode": "reply"
}`,
        response: envelope(
          `{
    "message_id": "${MESSAGE}",
    "conversation_id": "${CONVERSATION}",
    "channel_id": "${ID}",
    "send_status": "pending"
  }`,
          "null",
          '"Mesaj kuyruğa alındı"',
        ),
      },
    ],
  },
  "emails-status": {
    auth: "bearer",
    description: copy(
      "Yalnızca e-postanın gönderim durumu. Gövde, alıcı ve ek dönmez.",
      "Delivery status of an email only. Body, recipients, and attachments are omitted.",
    ),
    params: [
      param("id", "path", "string", true, "E-posta kaydının kimliği. message_id ile aynıdır.", "Email record id. The same value as message_id."),
    ],
    samples: [
      {
        title: copy("Durum", "Status"),
        request: `GET /emails/${MESSAGE}/status
Authorization: Bearer <access_token>`,
        response: envelope(`{
    "id": "${MESSAGE}",
    "conversation_id": "${CONVERSATION}",
    "send_status": "sent",
    "send_error": null,
    "sent_at": "2026-12-12T08:00:00.000Z",
    "is_delivered": true,
    "delivered_at": "2026-12-12T08:00:03.000Z",
    "is_read": false,
    "read_at": null
  }`),
      },
    ],
  },
  "calls-list": {
    auth: "bearer",
    description: copy(
      "Arama geçmişini sayfalar. calls:list scope’u gerekir. Varsayılan limit 25, en fazla 100. Yeniden eskiye. Her kayıtta id, channel_id, direction, status, outcome, from_phone, to_phone, started_at, ended_at ve duration_seconds vardır. Kayıt, özet ve transcript dönmez. channel_id, direction, status, from ve to ile süzülür. from ve to started_at üzerinedir. Geçersiz channel_id 400 INVALID_ID, geçersiz tarih 400 DATE_INVALID döner. Başka tenant’ın araması dönmez.",
      "Pages call history. Requires the calls:list scope. Default limit 25, at most 100. Newest first. Each record has id, channel_id, direction, status, outcome, from_phone, to_phone, started_at, ended_at, and duration_seconds. Note, summary, and transcript are omitted. Filter with channel_id, direction, status, from, and to. from and to apply to started_at. An invalid channel_id is 400 INVALID_ID. An invalid date is 400 DATE_INVALID. Another tenant’s call is omitted.",
    ),
    params: [
      param("page", "query", "number", false, "Sayfa numarası. Varsayılan 1.", "Page number. Defaults to 1."),
      param("limit", "query", "number", false, "Sayfa boyutu. Varsayılan 25, en fazla 100.", "Page size. Defaults to 25, at most 100."),
      param("channel_id", "query", "string", false, "Kanala göre süzer.", "Filters by channel."),
      param("direction", "query", "string", false, "inbound veya outbound.", "inbound or outbound."),
      param("status", "query", "string", false, "Örnek: dialing, ringing, completed, missed.", "Example: dialing, ringing, completed, missed."),
      param("from", "query", "string", false, "started_at alt sınırı (ISO).", "Lower bound for started_at (ISO)."),
      param("to", "query", "string", false, "started_at üst sınırı (ISO).", "Upper bound for started_at (ISO)."),
    ],
    samples: [
      {
        title: copy("Liste", "List"),
        request: `GET /calls?page=1&limit=25&channel_id=${ID}&from=2026-12-01T00:00:00.000Z&to=2026-12-31T23:59:59.999Z
Authorization: Bearer <access_token>`,
        response: envelope(
          `[
    {
      "id": "${CALL}",
      "channel_id": "${ID}",
      "direction": "outbound",
      "status": "completed",
      "outcome": "answered",
      "from_phone": "+908501112233",
      "to_phone": "+905551112233",
      "started_at": "2026-12-12T10:00:00.000Z",
      "ended_at": "2026-12-12T10:01:30.000Z",
      "duration_seconds": 90
    }
  ]`,
          `{ "total": 1, "page": 1, "limit": 25, "pages": 1 }`,
        ),
      },
    ],
  },
  "calls-detail": {
    auth: "bearer",
    description: copy(
      "Arama başlatma yanıtındaki call_id ile durum, yön, zaman ve varsa süreyi döner. calls:detail scope’u gerekir. Devam eden aramada ended_at ve duration_seconds boş olabilir. Aynı id arama sürerken ve bittikten sonra okunabilir. Başka tenant’ın araması 404 CALL_NOT_FOUND döner. Geçersiz id 400 INVALID_ID döner. Kayıt, özet, transcript ve kayıt URL’si dönmez.",
      "Returns status, direction, times, and duration when present for the call_id from dial. Requires the calls:detail scope. An in-progress call may have empty ended_at and duration_seconds. The same id is readable while the call is open and after it ends. Another tenant’s call is 404 CALL_NOT_FOUND. An invalid id is 400 INVALID_ID. Note, summary, transcript, and recording URL are omitted.",
    ),
    params: [
      param("id", "path", "string", true, "Arama kimliği. Dial yanıtındaki call_id.", "Call id. The call_id from dial."),
    ],
    samples: [
      {
        title: copy("Devam eden", "In progress"),
        request: `GET /calls/${CALL}
Authorization: Bearer <access_token>`,
        response: envelope(
          `{
    "id": "${CALL}",
    "channel_id": "${ID}",
    "direction": "outbound",
    "status": "dialing",
    "outcome": null,
    "from_phone": "+908501112233",
    "to_phone": "+905551112233",
    "started_at": "2026-12-12T10:00:00.000Z",
    "ended_at": null,
    "duration_seconds": null
  }`,
        ),
      },
      {
        title: copy("Biten", "Finished"),
        request: `GET /calls/${CALL}
Authorization: Bearer <access_token>`,
        response: envelope(
          `{
    "id": "${CALL}",
    "channel_id": "${ID}",
    "direction": "outbound",
    "status": "completed",
    "outcome": "answered",
    "from_phone": "+908501112233",
    "to_phone": "+905551112233",
    "started_at": "2026-12-12T10:00:00.000Z",
    "ended_at": "2026-12-12T10:01:30.000Z",
    "duration_seconds": 90
  }`,
        ),
      },
    ],
  },
  "calls-dial": {
    auth: "bearer",
    contentType: "application/json",
    description: copy(
      "Tek giden arama başlatır. phone ile contact_id birlikte gitmez. Numara sistemde kişi değilse telefon kanalında kişi oluşturulur. channel_id, tenant’ta tek aktif telefon kanalı varsa boş bırakılabilir; birden fazla hat varsa zorunludur. Kanal pasifse, çağrı merkezi bağlı değilse, giden hat yoksa veya arama dakikası yoksa sağlayıcı aranmaz. first_message en fazla 400 karakter olabilir. {{business_name}} için variables içinde değer istenmez.",
      "Starts one outbound call. phone and contact_id are mutually exclusive. A number that is not a contact yet is created on the phone channel. channel_id can be omitted when the tenant has one active phone channel; it is required when several lines are active. If the channel is inactive, the call center is disconnected, there is no outbound line, or there are no call minutes, the provider is not called. first_message can be at most 400 characters. {{business_name}} does not need a value in variables.",
    ),
    params: [
      param("phone", "body", "string", false, "Aranacak numara. contact_id ile birlikte gitmez.", "Number to call. Mutually exclusive with contact_id."),
      param("contact_id", "body", "string", false, "Kayıtlı kişi. Numara kişinin phone veya phones alanından alınır.", "Saved contact. The number is taken from phone or phones."),
      param("channel_id", "body", "string", false, "Telefon kanalı. Tek aktif kanal varsa opsiyoneldir.", "Phone channel. Optional when only one active channel exists."),
      param("name", "body", "string", false, "Kişi yoksa oluşturulurken yazılacak ad.", "Name used when a missing contact is created."),
      param("first_message", "body", "string", false, "Açılış cümlesi. En fazla 400 karakter.", "Opening line. 400 characters at most."),
      param("extra_instructions", "body", "string", false, "Arama sırasında uyulacak ek yönerge.", "Extra instructions for the call."),
      param("variables", "body", "object", false, "Açılıştaki yer tutucular. Örnek: { \"ad\": \"Ayşe\" }.", "Placeholders in the opening line. Example: { \"ad\": \"Ayşe\" }."),
      param("trunk_id", "body", "string", false, "Birden fazla giden hat varsa seçilen hat.", "Outbound trunk when several lines exist."),
    ],
    samples: [
      {
        title: copy("Numara ile ara", "Dial a number"),
        request: `POST /calls/dial
Authorization: Bearer <access_token>
Content-Type: application/json

{
  "phone": "905551112233",
  "first_message": "Merhaba, teslimatınız için arıyorum.",
  "extra_instructions": "Teslimat için uygun olduğu günü sor."
}`,
        response: envelope(
          `{
    "call_id": "${CALL}",
    "channel_id": "${ID}",
    "contact_id": "${CONTACT}",
    "contact_created": true,
    "to": "+905551112233",
    "status": "dialing"
  }`,
          "null",
          '"Arama kuyruğa alındı"',
        ),
      },
    ],
  },
  "appointments-availability": {
    auth: "bearer",
    description: copy(
      "Seçilen takvim günü için müsait saatleri slot ayarı ve kapasite kurallarından hesaplar. appointments:list scope’u gerekir. date YYYY-MM-DD olmalıdır; geçersizse 400 DATE_INVALID döner. Yanıtta timezone tenant’ın randevu saat dilimidir. Kapasitesi dolu veya geçmiş saat dönmez. starts_at ve ends_at UTC anıdır.",
      "Calculates open times for the selected calendar day from the slot settings and capacity rules. Requires the appointments:list scope. date must be YYYY-MM-DD; an invalid value is 400 DATE_INVALID. timezone is the tenant’s appointment timezone. A full or past time is omitted. starts_at and ends_at are UTC instants.",
    ),
    params: [
      param("date", "query", "string", true, "Takvim günü. YYYY-MM-DD.", "Calendar day. YYYY-MM-DD."),
    ],
    samples: [
      {
        title: copy("Müsait saatler", "Open times"),
        request: `GET /appointments/availability?date=2026-12-14
Authorization: Bearer <access_token>`,
        response: envelope(`{
    "date": "2026-12-14",
    "timezone": "Europe/Istanbul",
    "duration_minutes": 30,
    "slots": [
      {
        "label": "09:00",
        "starts_at": "2026-12-14T06:00:00.000Z",
        "ends_at": "2026-12-14T06:30:00.000Z"
      }
    ]
  }`),
      },
    ],
  },
  "appointments-create": {
    auth: "bearer",
    contentType: "application/json",
    description: copy(
      "Seçilen saat için kapasiteyi yazım anında doğrular ve randevuyu oluşturur. appointments:write scope’u gerekir. starts_at, müsait saat yanıtındaki UTC andır. Kişi aynı tenant’ta olmalıdır; yoksa 404 CONTACT_NOT_FOUND döner. Saat ızgarada değilse veya geçmişse 400 SLOT_UNAVAILABLE döner. Son kontenjana eşzamanlı iki talepte biri 409 SLOT_BUSY alır. Aynı kişi o takvim gününde başka saatte randevuluyse 409 CONTACT_ALREADY_BOOKED döner. Aynı request_id veya aynı kişi ve aynı başlangıç ikinci kez gelirse mevcut randevu döner, ikinci kayıt ve ikinci bildirim oluşmaz. Oluşan kayıt entegrasyon olayını ve mevcut Sesera kuralını çalıştırır.",
      "Checks capacity at write time and creates the appointment. Requires the appointments:write scope. starts_at is a UTC instant from the availability response. The contact must belong to the same tenant; otherwise the response is 404 CONTACT_NOT_FOUND. A time off the grid or in the past is 400 SLOT_UNAVAILABLE. Of two concurrent requests for the last seat, one receives 409 SLOT_BUSY. A contact who already has another time that calendar day receives 409 CONTACT_ALREADY_BOOKED. The same request_id, or the same contact and start, returns the existing appointment and does not create a second record or a second notification. The created record runs the integration event and the existing Sesera rule.",
    ),
    params: [
      param("contact_id", "body", "string", true, "Randevunun kişisi.", "Contact for the appointment."),
      param("starts_at", "body", "string", true, "UTC başlangıç. Müsait saat yanıtındaki starts_at.", "UTC start. starts_at from the availability response."),
      param("request_id", "body", "string", false, "Aynı değer ikinci kez gelirse mevcut randevu döner.", "The same value a second time returns the existing appointment."),
      param("title", "body", "string", false, "Görünen başlık.", "Display title."),
      param("description", "body", "string", false, "Kısa açıklama.", "Short description."),
      param("location", "body", "string", false, "Adres veya online. Boşsa online.", "Address or online. Defaults to online."),
    ],
    samples: [
      {
        title: copy("Randevu oluştur", "Create appointment"),
        request: `POST /appointments
Authorization: Bearer <access_token>
Content-Type: application/json

{
  "contact_id": "${CONTACT}",
  "starts_at": "2026-12-14T06:00:00.000Z",
  "request_id": "appt-demo-1"
}`,
        response: envelope(
          `{
    "id": "${APPOINTMENT}",
    "status": "pending",
    "starts_at": "2026-12-14T06:00:00.000Z",
    "ends_at": "2026-12-14T06:30:00.000Z",
    "timezone": "Europe/Istanbul",
    "contact_id": "${CONTACT}"
  }`,
          "null",
          `"Randevu oluşturuldu."`,
        ),
      },
    ],
  },
  "appointments-detail": {
    auth: "bearer",
    description: copy(
      "Bilinen randevunun durumunu, başlangıç ve bitiş zamanını, saat dilimini ve kişi kimliğini döner. appointments:detail scope’u gerekir. Başka tenant’ın randevusu 404 APPOINTMENT_NOT_FOUND döner. Geçersiz kimlik 400 INVALID_ID döner.",
      "Returns the status, start and end, timezone, and contact id of a known appointment. Requires the appointments:detail scope. Another tenant’s appointment is 404 APPOINTMENT_NOT_FOUND. An invalid id is 400 INVALID_ID.",
    ),
    params: [
      param("id", "path", "string", true, "Randevu kimliği.", "Appointment id."),
    ],
    samples: [
      {
        title: copy("Detay", "Detail"),
        request: `GET /appointments/${APPOINTMENT}
Authorization: Bearer <access_token>`,
        response: envelope(`{
    "id": "${APPOINTMENT}",
    "status": "pending",
    "starts_at": "2026-12-14T06:00:00.000Z",
    "ends_at": "2026-12-14T06:30:00.000Z",
    "timezone": "Europe/Istanbul",
    "contact_id": "${CONTACT}"
  }`),
      },
    ],
  },
  "appointments-cancel": {
    auth: "bearer",
    contentType: "application/json",
    description: copy(
      "İptal edilebilir randevuda status değerini cancelled yapar. appointments:cancel scope’u gerekir. Gövde yalnız status=cancelled kabul eder; başka değer 400 STATUS_INVALID döner. pending ve confirmed iptal edilir. completed ve no_show 400 APPOINTMENT_NOT_CANCELLABLE döner. İptal kapasiteyi bir kez açar, bildirim ve takvim kuralını bir kez çalıştırır. Aynı iptal tekrarlanırsa durum cancelled kalır ve kapasite ikinci kez artmaz. Başka tenant’ın randevusu 404 APPOINTMENT_NOT_FOUND döner.",
      "Sets status to cancelled on an appointment that can be cancelled. Requires the appointments:cancel scope. The body accepts only status=cancelled; any other value is 400 STATUS_INVALID. pending and confirmed can be cancelled. completed and no_show are 400 APPOINTMENT_NOT_CANCELLABLE. Cancellation frees the capacity once and runs the notification and calendar rule once. Repeating the same cancellation leaves the status cancelled and does not free the capacity again. Another tenant’s appointment is 404 APPOINTMENT_NOT_FOUND.",
    ),
    params: [
      param("id", "path", "string", true, "Randevu kimliği.", "Appointment id."),
      param("status", "body", "string", true, "Yalnızca cancelled.", "cancelled only."),
    ],
    samples: [
      {
        title: copy("İptal", "Cancel"),
        request: `PATCH /appointments/${APPOINTMENT}
Authorization: Bearer <access_token>
Content-Type: application/json

{
  "status": "cancelled"
}`,
        response: envelope(
          `{
    "id": "${APPOINTMENT}",
    "status": "cancelled",
    "starts_at": "2026-12-14T06:00:00.000Z",
    "ends_at": "2026-12-14T06:30:00.000Z",
    "timezone": "Europe/Istanbul",
    "contact_id": "${CONTACT}"
  }`,
          "null",
          `"Randevu iptal edildi."`,
        ),
      },
    ],
  },
  "campaigns-list": {
    auth: "bearer",
    description: copy(
      "CRM’in kampanya seçebilmesi için kimlik ve özeti sayfalar. campaigns:list scope’u gerekir. Sayfa başı 500 kayıt, yeniden eskiye. Her kayıtta id, name, status, campaign_type, channel_id, is_active ve scheduled_at vardır. Mesaj gövdesi dönmez. Aynı tenant’ın iki kampanyası ayrı id ile listelenir. Başka tenant’ın kampanyası dönmez. Silinmiş kampanya dönmez. status draft, scheduled, running, paused, completed, partially_completed, cancelled veya failed olabilir; bilinmeyen değer 400 STATUS_INVALID döner. channel_id geçersizse 400 INVALID_ID döner.",
      "Pages an id and a summary so a CRM can select a campaign. Requires the campaigns:list scope. 500 records per page, newest first. Each record has id, name, status, campaign_type, channel_id, is_active, and scheduled_at. The message body is omitted. Two campaigns of the same tenant are listed with separate ids. Another tenant’s campaign is omitted. A deleted campaign is omitted. status can be draft, scheduled, running, paused, completed, partially_completed, cancelled, or failed; an unknown value is 400 STATUS_INVALID. An invalid channel_id is 400 INVALID_ID.",
    ),
    params: [
      param("page", "query", "number", false, "Sayfa numarası. Varsayılan 1.", "Page number. Defaults to 1."),
      param("search", "query", "string", false, "Kampanya adında arar.", "Matches the campaign name."),
      param("channel_id", "query", "string", false, "Kanala göre süzer.", "Filters by channel."),
      param("status", "query", "string", false, "draft, scheduled, running, paused, completed, partially_completed, cancelled veya failed.", "draft, scheduled, running, paused, completed, partially_completed, cancelled, or failed."),
      param("is_active", "query", "boolean", false, "true yalnız aktifleri, false yalnız pasifleri döner.", "true returns only active campaigns. false returns only inactive ones."),
    ],
    samples: [
      {
        title: copy("Liste", "List"),
        request: `GET /campaigns?page=1
Authorization: Bearer <access_token>`,
        response: envelope(
          `[
    {
      "id": "${CAMPAIGN}",
      "name": "Yaz indirimi",
      "status": "draft",
      "campaign_type": "one_time",
      "channel_id": "${ID}",
      "is_active": true,
      "scheduled_at": null
    },
    {
      "id": "${CAMPAIGN_NEXT}",
      "name": "Hatırlatma",
      "status": "scheduled",
      "campaign_type": "recurring",
      "channel_id": "${ID}",
      "is_active": true,
      "scheduled_at": "2026-12-20T09:00:00.000Z"
    }
  ]`,
          `{ "total": 2, "page": 1, "limit": 500, "pages": 1 }`,
        ),
      },
    ],
  },
  "messages-status": {
    auth: "bearer",
    description: copy(
      "Gönderilen mesajın durumu. Gövde ve medya dönmez. Kayıt yoksa 404.",
      "Status of a sent message. Body and media are omitted. A missing record is 404.",
    ),
    params: [
      param("id", "path", "string", true, "Mesaj kimliği. Gönderim yanıtındaki message_id.", "Message id. The message_id from the send response."),
    ],
    samples: [
      {
        title: copy("Durum", "Status"),
        request: `GET /messages/${MESSAGE}/status
Authorization: Bearer <access_token>`,
        response: envelope(`{
    "id": "${MESSAGE}",
    "conversation_id": "${CONVERSATION}",
    "send_status": "sent",
    "send_error": null,
    "sent_at": "2026-12-12T08:00:00.000Z",
    "is_delivered": true,
    "delivered_at": "2026-12-12T08:00:02.000Z",
    "is_read": false,
    "read_at": null
  }`),
      },
    ],
  },
};
