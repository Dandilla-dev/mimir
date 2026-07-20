import { createSlice, nanoid } from "@reduxjs/toolkit";

const initialState = {
  activeChannelId: "anna",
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
    sendMessage: {
      reducer(state, action) {
        const { channelId, text } = action.payload;
        if (!state.messagesByChannel[channelId]) {
          state.messagesByChannel[channelId] = [];
        }
        state.messagesByChannel[channelId].push({
          id: nanoid(),
          dir: "out",
          author: "Вы",
          time: new Date().toLocaleTimeString("ru-RU", {
            hour: "2-digit",
            minute: "2-digit",
          }),
          text,
        });
        const channel = state.channels.find((c) => c.id === channelId);
        if (channel) channel.preview = text;
      },
      prepare(channelId, text) {
        return { payload: { channelId, text } };
      },
    },
  },
});

export const { setActiveChannel, sendMessage } = chatSlice.actions;

export const selectChannels = (state) => state.chat.channels;
export const selectActiveChannelId = (state) => state.chat.activeChannelId;
export const selectActiveChannel = (state) =>
  state.chat.channels.find((c) => c.id === state.chat.activeChannelId);
export const selectActiveMessages = (state) =>
  state.chat.messagesByChannel[state.chat.activeChannelId] || [];

export default chatSlice.reducer;
