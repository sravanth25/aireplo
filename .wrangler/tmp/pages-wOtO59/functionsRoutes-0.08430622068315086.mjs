import { onRequestPost as __api_chat_ts_onRequestPost } from "/home/user/aireplo/functions/api/chat.ts"
import { onRequestGet as __api_inbox_ts_onRequestGet } from "/home/user/aireplo/functions/api/inbox.ts"
import { onRequestPost as __api_inbox_ts_onRequestPost } from "/home/user/aireplo/functions/api/inbox.ts"
import { onRequestGet as __api_whatsapp_ts_onRequestGet } from "/home/user/aireplo/functions/api/whatsapp.ts"
import { onRequestPost as __api_whatsapp_ts_onRequestPost } from "/home/user/aireplo/functions/api/whatsapp.ts"

export const routes = [
    {
      routePath: "/api/chat",
      mountPath: "/api",
      method: "POST",
      middlewares: [],
      modules: [__api_chat_ts_onRequestPost],
    },
  {
      routePath: "/api/inbox",
      mountPath: "/api",
      method: "GET",
      middlewares: [],
      modules: [__api_inbox_ts_onRequestGet],
    },
  {
      routePath: "/api/inbox",
      mountPath: "/api",
      method: "POST",
      middlewares: [],
      modules: [__api_inbox_ts_onRequestPost],
    },
  {
      routePath: "/api/whatsapp",
      mountPath: "/api",
      method: "GET",
      middlewares: [],
      modules: [__api_whatsapp_ts_onRequestGet],
    },
  {
      routePath: "/api/whatsapp",
      mountPath: "/api",
      method: "POST",
      middlewares: [],
      modules: [__api_whatsapp_ts_onRequestPost],
    },
  ]