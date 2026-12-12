export type HttpMethod = "GET" | "POST" | "PUT" | "PATCH" | "DELETE";

export type ApiEndpoint = {
  id: string;
  method: HttpMethod;
  path: string;
  scope?: string;
  name: { tr: string; en: string };
  summary: { tr: string; en: string };
};

export type ApiSection = {
  id: string;
  title: { tr: string; en: string };
  endpoints: ApiEndpoint[];
  sections?: ApiSection[];
};

export type ApiEndpointGroup = {
  id: string;
  title: { tr: string; en: string };
  endpoints: ApiEndpoint[];
  sections?: ApiSection[];
};

export function sectionHasEndpoint(section: ApiSection, endpointId: string): boolean {
  return (
    section.endpoints.some((endpoint) => endpoint.id === endpointId) ||
    (section.sections ?? []).some((child) => sectionHasEndpoint(child, endpointId))
  );
}

export const API_ENDPOINT_GROUPS: ApiEndpointGroup[] = [
  {
    id: "oauth",
    title: { tr: "Kimlik", en: "Auth" },
    endpoints: [
      {
        id: "oauth-meta",
        method: "GET",
        path: "/.well-known/oauth-authorization-server",
        name: { tr: "Sunucu metadatası", en: "Server metadata" },
        summary: {
          tr: "Yetkilendirme sunucusunun metadatasını döner. Token gerekmez.",
          en: "Returns authorization-server metadata. No token required.",
        },
      },
      {
        id: "oauth-authorize",
        method: "GET",
        path: "/oauth/authorize",
        name: { tr: "Yetkilendirme", en: "Authorize" },
        summary: {
          tr: "Giriş ve onay ekranı. PKCE (S256) ile authorization code ister.",
          en: "Login and consent screen. Requests an authorization code with PKCE (S256).",
        },
      },
      {
        id: "oauth-token",
        method: "POST",
        path: "/oauth/token",
        name: { tr: "Token al", en: "Token" },
        summary: {
          tr: "authorization_code veya refresh_token ile access token alır.",
          en: "Exchanges an authorization code or refresh token for an access token.",
        },
      },
    ],
  },
  {
    id: "conversations",
    title: { tr: "Mesajlaşma", en: "Messaging" },
    endpoints: [
      {
        id: "conversations-list",
        method: "GET",
        path: "/conversations",
        scope: "conversations:list",
        name: { tr: "Konuşmaları listele", en: "List conversations" },
        summary: {
          tr: "Sohbet konuşmalarını sayfalar. E-posta konuşmaları bu listede yoktur.",
          en: "Pages chat conversations. Email conversations are not included.",
        },
      },
      {
        id: "conversations-find",
        method: "GET",
        path: "/conversations/find",
        scope: "conversations:find",
        name: { tr: "Konuşma bul", en: "Find conversation" },
        summary: {
          tr: "contact_id veya telefon ile sohbet konuşmalarını döner. Öncelik bu sıradır. E-posta konuşmaları dönmez.",
          en: "Returns chat conversations by contact_id or phone, in that priority. Email conversations are not included.",
        },
      },
      {
        id: "conversations-assign-department",
        method: "PATCH",
        path: "/conversations/:id/assign",
        scope: "conversations:assign",
        name: { tr: "Departmana devret", en: "Assign to department" },
        summary: {
          tr: "department_id ile görüşmeyi departmana devreder. Aynı atamanın tekrarı ikinci bildirim üretmez.",
          en: "Assigns the conversation to a department with department_id. Repeating the same assignment does not send a second notification.",
        },
      },
      {
        id: "conversations-assign-agent",
        method: "PATCH",
        path: "/conversations/:id/assign",
        scope: "conversations:assign",
        name: { tr: "Temsilciye devret", en: "Assign to agent" },
        summary: {
          tr: "agent_id ile görüşmeyi temsilciye devreder. Temsilci ve departman birlikte gönderilirse reddedilir.",
          en: "Assigns the conversation to an agent with agent_id. Agent and department together are rejected.",
        },
      },
      {
        id: "conversations-assign-bot",
        method: "PATCH",
        path: "/conversations/:id/assign",
        scope: "conversations:assign",
        name: { tr: "Bota devret", en: "Assign to bot" },
        summary: {
          tr: "Uygun kanalda insan atamasını temizler. Uygun olmayan kanalda mevcut atama kalır.",
          en: "Clears the human assignment on a suitable channel. An unsuitable channel keeps the current assignment.",
        },
      },
      {
        id: "conversations-close",
        method: "PATCH",
        path: "/conversations/:id/close",
        scope: "conversations:status",
        name: { tr: "Görüşmeyi kapat", en: "Close conversation" },
        summary: {
          tr: "Açık görüşmeyi kapatır. Gövde gerekmez. Tekrar istek ilk kapanış zamanını değiştirmez.",
          en: "Closes an open conversation. No body. A repeat request keeps the first close time.",
        },
      },
      {
        id: "conversations-reopen",
        method: "PATCH",
        path: "/conversations/:id/reopen",
        scope: "conversations:status",
        name: { tr: "Görüşmeyi yeniden aç", en: "Reopen conversation" },
        summary: {
          tr: "Kapalı görüşmeyi açar. Gövde gerekmez. Kapanış zamanı ve kapatan kişi temizlenir.",
          en: "Reopens a closed conversation. No body. Close time and closer are cleared.",
        },
      },
      {
        id: "conversations-add-label",
        method: "PUT",
        path: "/conversations/:id/labels/:labelId",
        scope: "conversations:label",
        name: { tr: "Görüşmeye etiket ekle", en: "Add conversation label" },
        summary: {
          tr: "Katalogdaki etiketi görüşmeye uygular. Aynı etiket ikinci istekte yeniden eklenmez.",
          en: "Applies a catalog label to the conversation. The same label is not added again on a second request.",
        },
      },
      {
        id: "conversations-remove-label",
        method: "DELETE",
        path: "/conversations/:id/labels/:labelId",
        scope: "conversations:label",
        name: { tr: "Görüşmeden etiket çıkar", en: "Remove conversation label" },
        summary: {
          tr: "Seçilen etiketin görüşmeyle ilişkisini kaldırır. Diğer etiketler yanıtta kalır.",
          en: "Removes the selected label from the conversation. The other labels stay in the response.",
        },
      },
      {
        id: "conversation-messages",
        method: "GET",
        path: "/conversations/:id/messages",
        scope: "messages:list",
        name: { tr: "Mesajları listele", en: "List messages" },
        summary: {
          tr: "Sohbet konuşmasındaki mesajları sayfalar. E-posta konuşması bu uçta yoktur.",
          en: "Pages messages in a chat conversation. Email conversations are not included.",
        },
      },
      {
        id: "messages-status",
        method: "GET",
        path: "/messages/:id/status",
        scope: "messages:detail",
        name: { tr: "Mesaj durumu", en: "Message status" },
        summary: {
          tr: "Gönderilen mesajın durumunu döner.",
          en: "Returns the status of a sent message.",
        },
      },
    ],
    sections: [
      {
        id: "send",
        title: { tr: "Mesaj gönder", en: "Send a message" },
        endpoints: [
          {
            id: "conversations-send-sms",
            method: "POST",
            path: "/conversations/send",
            scope: "messages:send",
            name: { tr: "SMS", en: "SMS" },
            summary: {
              tr: "SMS gönderir. Metin veya tenant şablonu. WhatsApp şablonu ve medya kullanılmaz.",
              en: "Sends an SMS. Text or a tenant template. WhatsApp templates and media are not used.",
            },
          },
          {
            id: "conversations-send-personal",
            method: "POST",
            path: "/conversations/send",
            scope: "messages:send",
            name: { tr: "WhatsApp Personal", en: "WhatsApp Personal" },
            summary: {
              tr: "Personal kanaldan metin, tenant şablonu veya medya gönderir. Meta şablonu ve 24 saat oturumu yoktur.",
              en: "Sends text, a tenant template, or media on a Personal channel. There is no Meta template and no 24-hour session.",
            },
          },
        ],
        sections: [
          {
            id: "send-business",
            title: { tr: "WhatsApp Business", en: "WhatsApp Business" },
            endpoints: [
              {
                id: "conversations-send",
                method: "POST",
                path: "/conversations/send",
                scope: "messages:send",
                name: { tr: "Açık oturum", en: "Open session" },
                summary: {
                  tr: "24 saatlik oturum açıkken metin veya medya gönderir. Meta şablonu gerekmez.",
                  en: "Sends text or media while the 24-hour session is open. A Meta template is not required.",
                },
              },
              {
                id: "conversations-send-closed",
                method: "POST",
                path: "/conversations/send",
                scope: "messages:send",
                name: { tr: "Kapalı oturum", en: "Closed session" },
                summary: {
                  tr: "Oturum kapalıyken veya konuşma yokken Meta şablonuyla gönderir.",
                  en: "Sends a Meta template when the session is closed or there is no conversation.",
                },
              },
            ],
          },
        ],
      },
    ],
  },
  {
    id: "emails",
    title: { tr: "E-posta", en: "Email" },
    endpoints: [
      {
        id: "emails-list",
        method: "GET",
        path: "/emails",
        scope: "emails:list",
        name: { tr: "E-postaları listele", en: "List emails" },
        summary: {
          tr: "E-posta konuşmalarını sayfalar. Kanal, kişi, durum ve okunmamış filtresi vardır.",
          en: "Pages email conversations. Filter by channel, contact, status, or unread.",
        },
      },
      {
        id: "emails-find",
        method: "GET",
        path: "/emails/find",
        scope: "emails:find",
        name: { tr: "E-posta bul", en: "Find email" },
        summary: {
          tr: "contact_id veya e-posta ile e-posta konuşmalarını döner. Öncelik bu sıradır. Sohbet konuşmaları dönmez.",
          en: "Returns email conversations by contact_id or email, in that priority. Chat conversations are not included.",
        },
      },
      {
        id: "emails-messages",
        method: "GET",
        path: "/emails/:id/messages",
        scope: "emails:list",
        name: { tr: "Konuşmadaki e-postalar", en: "Emails in a conversation" },
        summary: {
          tr: "Bir e-posta konuşmasındaki iletileri eskiden yeniye sayfalar.",
          en: "Pages the emails inside one email conversation, oldest first.",
        },
      },
      {
        id: "emails-send",
        method: "POST",
        path: "/emails/send",
        scope: "emails:send",
        name: { tr: "E-posta gönder", en: "Send email" },
        summary: {
          tr: "Yeni bir e-posta başlatır. to veya contact_id, subject ve HTML message zorunlu. Aynı request_id ikinci kez gelirse mevcut kayıt döner.",
          en: "Starts an email. to or contact_id, subject, and an HTML message are required. A repeated request_id returns the existing record.",
        },
      },
      {
        id: "emails-reply",
        method: "POST",
        path: "/emails/:conversationId/reply",
        scope: "emails:reply",
        name: { tr: "E-posta yanıtla", en: "Reply to email" },
        summary: {
          tr: "Konuşmaya HTML yanıt yazar. mode reply veya reply_all olabilir.",
          en: "Replies in a thread with HTML. mode can be reply or reply_all.",
        },
      },
      {
        id: "emails-status",
        method: "GET",
        path: "/emails/:id/status",
        scope: "emails:detail",
        name: { tr: "E-posta durumu", en: "Email status" },
        summary: {
          tr: "Yalnızca gönderim durumu. İçerik dönmez.",
          en: "Delivery status only. The body is not included.",
        },
      },
    ],
  },
  {
    id: "calls",
    title: { tr: "Aramalar", en: "Calls" },
    endpoints: [
      {
        id: "calls-list",
        method: "GET",
        path: "/calls",
        scope: "calls:list",
        name: { tr: "Aramaları listele", en: "List calls" },
        summary: {
          tr: "Arama geçmişini kanal ve tarih aralığına göre sayfalar. Yalnızca takip alanları döner.",
          en: "Pages call history by channel and date range. Only tracking fields are returned.",
        },
      },
      {
        id: "calls-detail",
        method: "GET",
        path: "/calls/:id",
        scope: "calls:detail",
        name: { tr: "Arama detayı", en: "Call detail" },
        summary: {
          tr: "Durum, yön, zaman ve varsa süreyi döner. Devam eden aramada bitiş zamanı boş olabilir.",
          en: "Returns status, direction, times, and duration when present. An in-progress call may have an empty end time.",
        },
      },
      {
        id: "calls-dial",
        method: "POST",
        path: "/calls/dial",
        scope: "calls:dial",
        name: { tr: "Arama başlat", en: "Dial" },
        summary: {
          tr: "Tek giden arama. phone veya contact_id. Kişi yoksa telefon kanalında oluşturulur. Birden fazla hat varsa channel_id gerekir.",
          en: "One outbound call. phone or contact_id. A missing contact is created on the phone channel. channel_id is required when several lines are active.",
        },
      },
    ],
  },
  {
    id: "appointments",
    title: { tr: "Randevu", en: "Appointments" },
    endpoints: [
      {
        id: "appointments-availability",
        method: "GET",
        path: "/appointments/availability",
        scope: "appointments:list",
        name: { tr: "Uygun saatleri listele", en: "List available times" },
        summary: {
          tr: "Seçilen günün müsait saatlerini tenant saat dilimiyle döner. Dolu saat listede yoktur.",
          en: "Returns open times for the selected day with the tenant timezone. A full time is omitted.",
        },
      },
      {
        id: "appointments-create",
        method: "POST",
        path: "/appointments",
        scope: "appointments:write",
        name: { tr: "Randevu oluştur", en: "Create appointment" },
        summary: {
          tr: "Seçilen saati kapasite kilidiyle ayırır. Aynı isteğin tekrarı ikinci randevu açmaz.",
          en: "Reserves the selected time under the capacity lock. Repeating the request does not create a second appointment.",
        },
      },
      {
        id: "appointments-detail",
        method: "GET",
        path: "/appointments/:id",
        scope: "appointments:detail",
        name: { tr: "Randevu detayı", en: "Appointment detail" },
        summary: {
          tr: "Durum, başlangıç, bitiş, saat dilimi ve kişi kimliğini döner.",
          en: "Returns status, start, end, timezone, and the contact id.",
        },
      },
      {
        id: "appointments-cancel",
        method: "PATCH",
        path: "/appointments/:id",
        scope: "appointments:cancel",
        name: { tr: "Randevuyu iptal et", en: "Cancel appointment" },
        summary: {
          tr: "İptal edilebilir randevuyu cancelled yapar. Tekrar istek kapasiteyi ikinci kez açmaz.",
          en: "Cancels an appointment that can be cancelled. A repeat request does not free the capacity again.",
        },
      },
    ],
  },
  {
    id: "campaigns",
    title: { tr: "Kampanyalar", en: "Campaigns" },
    endpoints: [
      {
        id: "campaigns-list",
        method: "GET",
        path: "/campaigns",
        scope: "campaigns:list",
        name: { tr: "Kampanyaları listele", en: "List campaigns" },
        summary: {
          tr: "Kampanyaları kimlik ve özetle sayfalar. Aynı tenant’ın kampanyaları ayrı kimliklerle döner.",
          en: "Pages campaigns with an id and a summary. Campaigns of the same tenant keep separate ids.",
        },
      },
    ],
  },
  {
    id: "contacts",
    title: { tr: "Kişiler", en: "Contacts" },
    endpoints: [
      {
        id: "contacts-list",
        method: "GET",
        path: "/contacts",
        scope: "contacts:list",
        name: { tr: "Kişileri listele", en: "List contacts" },
        summary: {
          tr: "Sayfa başı 100 kayıt. search, channel_id ve platform ile süzülür.",
          en: "100 records per page. Filter with search, channel_id, and platform.",
        },
      },
      {
        id: "contacts-find",
        method: "GET",
        path: "/contacts/find",
        scope: "contacts:list",
        name: { tr: "Kişi bul", en: "Find contact" },
        summary: {
          tr: "phone, whatsapp veya email ile kişiyi bulur. Kayıt açmaz.",
          en: "Finds a contact by phone, whatsapp, or email. Does not create a record.",
        },
      },
      {
        id: "contacts-detail",
        method: "GET",
        path: "/contacts/:id",
        scope: "contacts:detail",
        name: { tr: "Kişi detayı", en: "Contact detail" },
        summary: {
          tr: "Tek kişi. Yanıtta sağlayıcı kimliği yoktur.",
          en: "One contact. The provider id is omitted.",
        },
      },
      {
        id: "contacts-create",
        method: "POST",
        path: "/contacts",
        scope: "contacts:write",
        name: { tr: "Kişi oluştur", en: "Create contact" },
        summary: {
          tr: "Telefon, e-posta veya platform_id ile kişi açar. Kanal türü kimliği belirler.",
          en: "Creates a contact from a phone, email, or platform id. The channel type decides which identity is required.",
        },
      },
      {
        id: "contacts-capture",
        method: "POST",
        path: "/contacts/capture",
        scope: "contacts:write",
        name: { tr: "Kişileri yakala", en: "Capture contacts" },
        summary: {
          tr: "phones, whatsapp veya emails ile kişiyi günceller ya da oluşturur. Yanıt created ve updated dizileridir.",
          en: "Updates or creates contacts from phones, whatsapp, or emails. The response is created and updated arrays.",
        },
      },
      {
        id: "contacts-update",
        method: "PUT",
        path: "/contacts/:id",
        scope: "contacts:update",
        name: { tr: "Kişi güncelle", en: "Update contact" },
        summary: {
          tr: "Gönderilen profil alanlarını günceller. Aynı kimlik başka kişideyse 409 döner.",
          en: "Updates the profile fields you send. Returns 409 if that identity already belongs to someone else.",
        },
      },
      {
        id: "contacts-upsert",
        method: "PUT",
        path: "/contacts/update",
        scope: "contacts:update",
        name: { tr: "Kişi yaz veya aç", en: "Upsert contact" },
        summary: {
          tr: "filter içinde contact_id, phone veya email arar; varsa günceller, yoksa oluşturur.",
          en: "Matches filter.contact_id, phone, or email, then updates every hit or creates one.",
        },
      },
    ],
  },
  {
    id: "labels",
    title: { tr: "Etiketler", en: "Labels" },
    endpoints: [
      {
        id: "labels-list",
        method: "GET",
        path: "/labels",
        scope: "labels:list",
        name: { tr: "Etiketleri listele", en: "List labels" },
        summary: {
          tr: "Sayfa başı 500 kayıt. Yalnızca id ve name. İsim sırası.",
          en: "500 records per page. Only id and name, sorted by name.",
        },
      },
    ],
  },
  {
    id: "departments",
    title: { tr: "Departmanlar", en: "Departments" },
    endpoints: [
      {
        id: "departments-list",
        method: "GET",
        path: "/departments",
        scope: "departments:list",
        name: { tr: "Departman listesi", en: "List departments" },
        summary: {
          tr: "Atamada kullanılabilen aktif departmanlar. Sayfa başı 500. Yalnızca id ve name.",
          en: "Active departments that can receive an assignment. 500 per page. Only id and name.",
        },
      },
    ],
  },
  {
    id: "employees",
    title: { tr: "Çalışanlar", en: "Employees" },
    endpoints: [
      {
        id: "agents-list",
        method: "GET",
        path: "/agents",
        scope: "agents:list",
        name: { tr: "Çalışan listesi", en: "List employees" },
        summary: {
          tr: "Atamada kullanılabilen aktif çalışanlar. department_id ile süzülür. E-posta dönmez.",
          en: "Active employees that can receive an assignment. Filter with department_id. Email is omitted.",
        },
      },
    ],
  },
  {
    id: "channels",
    title: { tr: "Kanallar", en: "Channels" },
    endpoints: [
      {
        id: "channels-list",
        method: "GET",
        path: "/channels",
        scope: "channels:list",
        name: { tr: "Kanalları listele", en: "List channels" },
        summary: {
          tr: "Kanalları listeler. platform ve is_active ile süzülür.",
          en: "Lists channels. Filter by platform and is_active.",
        },
      },
      {
        id: "channels-connection",
        method: "GET",
        path: "/channels/:id/connection",
        scope: "channels:check",
        name: { tr: "Bağlantı durumu", en: "Connection" },
        summary: {
          tr: "Kanalın bağlı ve aktif olup olmadığını döner.",
          en: "Returns whether the channel is connected and active.",
        },
      },
    ],
  },
  {
    id: "templates",
    title: { tr: "Şablonlar", en: "Templates" },
    endpoints: [
      {
        id: "templates-list",
        method: "GET",
        path: "/templates",
        scope: "template:list",
        name: { tr: "Şablonları listele", en: "List templates" },
        summary: {
          tr: "Tenant şablonları. search, message_type, is_active ve tag ile süzülür.",
          en: "Tenant templates. Filter by search, message_type, is_active, and tag.",
        },
      },
      {
        id: "templates-detail",
        method: "GET",
        path: "/templates/:id",
        scope: "template:detail",
        name: { tr: "Şablon detayı", en: "Template detail" },
        summary: {
          tr: "Tek tenant şablonu.",
          en: "One tenant template.",
        },
      },
      {
        id: "waba-list",
        method: "GET",
        path: "/whatsapp-templates",
        scope: "whatsapp_templates:list",
        name: { tr: "WhatsApp şablonları", en: "WhatsApp templates" },
        summary: {
          tr: "WhatsApp Business kanalının Meta şablonları. channel_id zorunlu.",
          en: "Meta templates for a WhatsApp Business channel. channel_id is required.",
        },
      },
      {
        id: "waba-detail",
        method: "GET",
        path: "/whatsapp-templates/:id",
        scope: "whatsapp_templates:detail",
        name: { tr: "WhatsApp şablon detayı", en: "WhatsApp template" },
        summary: {
          tr: "Tek WhatsApp şablonu.",
          en: "One WhatsApp template.",
        },
      },
    ],
  },
];
