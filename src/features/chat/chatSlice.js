import { createSlice, nanoid } from "@reduxjs/toolkit";

// Адрес backend'а. Можно переопределить в .env фронтенда переменной
// VITE_MIMIR_API_URL=http://localhost:8000
const API_BASE = import.meta.env.VITE_MIMIR_API_URL || "http://localhost:8000";

// Единственный канал, за которым реально стоит backend/Claude.
// Остальные каналы (Анна, Игорь, общий чат) — статичный демо-контент.
const MIMIR_CHANNEL_ID = "mimir";

const initialState = {
  activeChannelId: "anna",
  typingByChannel: {},
  channels: [
    {
      id: "mimir",
      name: "Мимир",
      pinned: true,
      avatarType: "mimir",
      preview: "Спросите про доступ к файлам",
      role: "Мимир · модератор системы",
    },
    {
      id: "anna",
      name: "Анна Ковалева",
      avatarType: "initials",
      initials: "АК",
      color: "#9FB0BE",
      preview: "Проверь договор перед отправкой",
      role: "Партнёр · практика M&A",
    },
    {
      id: "igor",
      name: "Игорь Соин",
      avatarType: "initials",
      initials: "ИС",
      color: "#C2A783",
      preview: "Созвон в 15:00",
      role: "Юрист",
    },
    {
      id: "general",
      name: "Общий чат фирмы",
      avatarType: "initials",
      initials: "ОЧ",
      color: "#7C8DA0",
      preview: "Мария: всем хорошей недели",
      role: "Общий чат",
    },
  ],
  messagesByChannel: {
    anna: [
      {
        id: "m1",
        dir: "in",
        author: "Анна Ковалева",
        time: "10:14",
        text: "Игорь прислал финальную версию договора с Nord Logistics, глянешь до обеда?",
      },
      {
        id: "m2",
        dir: "out",
        author: "Вы",
        time: "10:15",
        text: "Да, посмотрю. Скинь файл сюда",
      },
      {
        id: "m3",
        dir: "in",
        author: "Анна Ковалева",
        time: "10:16",
        text: "Договор_NordLogistics_final.pdf",
      },
      {
        id: "m4",
        dir: "notice",
        text: "Мимир: файл помечен как конфиденциальный, доступ есть у 2 участников",
      },
      {
        id: "m5",
        dir: "out",
        author: "Вы",
        time: "10:24",
        text: "Посмотрел, в пункте 4.2 нужно уточнить сроки. Отправляю правки",
      },
    ],
    igor: [
      {
        id: "m1",
        dir: "in",
        author: "Игорь Соин",
        time: "09:02",
        text: "Созвон в 15:00, подключишься?",
      },
    ],
    general: [
      {
        id: "m1",
        dir: "in",
        author: "Мария",
        time: "08:40",
        text: "Всем хорошей недели!",
      },
    ],
    mimir: [
      {
        id: "m1",
        dir: "in",
        author: "Мимир",
        time: "07:58",
        text: "Спросите про доступ к файлам — покажу, кто и когда открывал вложения.",
      },
    ],
  },
};

const chatSlice = createSlice({
  name: "chat",
  initialState,
  reducers: {
    setActiveChannel(state, action) {
      state.activeChannelId = action.payload;
    },

    // Заменяет старый reducer sendMessage: теперь просто кладёт готовое
    // сообщение (любого dir: in/out/notice) в лог канала.
    messageAdded: {
      reducer(state, action) {
        const { channelId, message } = action.payload;
        if (!state.messagesByChannel[channelId]) {
          state.messagesByChannel[channelId] = [];
        }
        state.messagesByChannel[channelId].push(message);

        const channel = state.channels.find((c) => c.id === channelId);
        if (channel && message.text) channel.preview = message.text;
      },
      prepare(channelId, message) {
        return { payload: { channelId, message } };
      },
    },

    setTyping(state, action) {
      const { channelId, typing } = action.payload;
      state.typingByChannel[channelId] = typing;
    },
  },
});

export const { setActiveChannel, messageAdded, setTyping } = chatSlice.actions;

function outMessage(text) {
  return {
    id: nanoid(),
    dir: "out",
    author: "Вы",
    time: new Date().toLocaleTimeString("ru-RU", {
      hour: "2-digit",
      minute: "2-digit",
    }),
    text,
  };
}

function inMessage(author, text) {
  return {
    id: nanoid(),
    dir: "in",
    author,
    time: new Date().toLocaleTimeString("ru-RU", {
      hour: "2-digit",
      minute: "2-digit",
    }),
    text,
  };
}

function noticeMessage(text) {
  return { id: nanoid(), dir: "notice", text };
}

/**
 * Публичный API не поменялся: dispatch(sendMessage(channelId, text)).
 * ChatPage.jsx можно не трогать.
 *
 * - Для канала "mimir" — реально уходит POST /chat на backend, ответ
 *   добавляется в лог; пока ждём ответ, выставлен typingByChannel[channelId].
 * - Для остальных каналов — как раньше, чисто локальный демо-чат.
 */
export function sendMessage(channelId, text) {
  return async function (dispatch) {
    dispatch(messageAdded(channelId, outMessage(text)));

    if (channelId !== MIMIR_CHANNEL_ID) {
      return;
    }

    dispatch(setTyping({ channelId, typing: true }));
    try {
      const res = await fetch(`${API_BASE}/chat`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ session_id: channelId, message: text }),
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = await res.json();
      dispatch(messageAdded(channelId, inMessage("Мимир", data.reply)));
    } catch (err) {
      dispatch(
        messageAdded(
          channelId,
          noticeMessage(
            "Мимир: не удалось связаться с сервером. Проверь, запущен ли backend на " +
              API_BASE
          )
        )
      );
    } finally {
      dispatch(setTyping({ channelId, typing: false }));
    }
  };
}

export const selectChannels = (state) => state.chat.channels;
export const selectActiveChannelId = (state) => state.chat.activeChannelId;
export const selectActiveChannel = (state) =>
  state.chat.channels.find((c) => c.id === state.chat.activeChannelId);
export const selectActiveMessages = (state) =>
  state.chat.messagesByChannel[state.chat.activeChannelId] || [];
export const selectIsActiveTyping = (state) =>
  !!state.chat.typingByChannel[state.chat.activeChannelId];

export default chatSlice.reducer;
