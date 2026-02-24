import { User, Message, ChatRoom } from "../types";

const STORAGE_KEYS = {
  CURRENT_USER: "chat_current_user",
  USERS: "chat_users",
  MESSAGES: "chat_messages",
  ROOMS: "chat_rooms",
};

// User methods
export const getCurrentUser = (): User | null => {
  const data = localStorage.getItem(STORAGE_KEYS.CURRENT_USER);
  return data ? JSON.parse(data) : null;
};

export const setCurrentUser = (user: User): void => {
  localStorage.setItem(STORAGE_KEYS.CURRENT_USER, JSON.stringify(user));
};

export const getAllUsers = (): User[] => {
  const data = localStorage.getItem(STORAGE_KEYS.USERS);
  return data ? JSON.parse(data) : [];
};

export const addUser = (user: User): void => {
  const users = getAllUsers();
  const existingIndex = users.findIndex((u) => u.id === user.id);
  if (existingIndex >= 0) {
    users[existingIndex] = user;
  } else {
    users.push(user);
  }
  localStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify(users));
};

// Message methods
export const getAllMessages = (): Message[] => {
  const data = localStorage.getItem(STORAGE_KEYS.MESSAGES);
  return data ? JSON.parse(data) : [];
};

export const getMessagesByRoom = (roomId: string): Message[] => {
  const messages = getAllMessages();
  return messages.filter((msg) => msg.roomId === roomId).sort((a, b) => a.timestamp - b.timestamp);
};

export const addMessage = (message: Message): void => {
  const messages = getAllMessages();
  messages.push(message);
  localStorage.setItem(STORAGE_KEYS.MESSAGES, JSON.stringify(messages));
};

export const markMessageAsRead = (messageId: string, userId: string): void => {
  const messages = getAllMessages();
  const message = messages.find((m) => m.id === messageId);
  if (message && !message.readBy.includes(userId)) {
    message.readBy.push(userId);
    localStorage.setItem(STORAGE_KEYS.MESSAGES, JSON.stringify(messages));
  }
};

export const markRoomMessagesAsRead = (roomId: string, userId: string): void => {
  const messages = getAllMessages();
  let updated = false;
  messages.forEach((message) => {
    if (message.roomId === roomId && !message.readBy.includes(userId)) {
      message.readBy.push(userId);
      updated = true;
    }
  });
  if (updated) {
    localStorage.setItem(STORAGE_KEYS.MESSAGES, JSON.stringify(messages));
  }
};

// Room methods
export const getAllRooms = (): ChatRoom[] => {
  const data = localStorage.getItem(STORAGE_KEYS.ROOMS);
  return data ? JSON.parse(data) : [];
};

export const getRoomById = (roomId: string): ChatRoom | null => {
  const rooms = getAllRooms();
  return rooms.find((room) => room.id === roomId) || null;
};

export const addRoom = (room: ChatRoom): void => {
  const rooms = getAllRooms();
  rooms.push(room);
  localStorage.setItem(STORAGE_KEYS.ROOMS, JSON.stringify(rooms));
};

export const updateRoomLastMessage = (roomId: string, message: Message): void => {
  const rooms = getAllRooms();
  const room = rooms.find((r) => r.id === roomId);
  if (room) {
    room.lastMessage = message;
    localStorage.setItem(STORAGE_KEYS.ROOMS, JSON.stringify(rooms));
  }
};

export const leaveRoom = (roomId: string, userId: string): void => {
  const rooms = getAllRooms();
  const room = rooms.find((r) => r.id === roomId);
  if (room) {
    room.participants = room.participants.filter((id) => id !== userId);
    
    // If no participants left, mark room as deleted
    if (room.participants.length === 0) {
      room.isDeleted = true;
    }
    
    localStorage.setItem(STORAGE_KEYS.ROOMS, JSON.stringify(rooms));
  }
};

export const joinRoom = (roomId: string, userId: string): void => {
  const rooms = getAllRooms();
  const room = rooms.find((r) => r.id === roomId);
  if (room && !room.participants.includes(userId)) {
    room.participants.push(userId);
    localStorage.setItem(STORAGE_KEYS.ROOMS, JSON.stringify(rooms));
  }
};

// Initialize with sample data
export const initializeSampleData = (): void => {
  const rooms = getAllRooms();
  if (rooms.length === 0) {
    // Add sample users
    const sampleUsers: User[] = [
      { id: "user1", nickname: "강아지 아기" },
      { id: "user2", nickname: "SNT멤버" },
      { id: "user3", nickname: "991호-4친" },
      { id: "user4", nickname: "1020호-7친" },
      { id: "user5", nickname: "멍이예빠" },
      { id: "user6", nickname: "디자인팀" },
      { id: "user7", nickname: "개발팀장" },
    ];
    
    sampleUsers.forEach(addUser);

    // Add sample rooms
    const sampleRooms: ChatRoom[] = [
      // 참가한 채팅방 1
      {
        id: "room1",
        name: "강아지 아기",
        participants: ["current", "user1"],
        createdAt: Date.now() - 86400000 * 3,
      },
      // 참가한 채팅방 2
      {
        id: "room2",
        name: "SNT 손든 강제존비방",
        participants: ["current", "user2", "user3", "user4", "user5"],
        createdAt: Date.now() - 86400000 * 7,
      },
      // 참가하지 않은 채팅방 1
      {
        id: "room3",
        name: "디자인 스터디",
        participants: ["user6", "user1"],
        createdAt: Date.now() - 86400000 * 5,
      },
      // 참가하지 않은 채팅방 2
      {
        id: "room4",
        name: "주말 등산 모임",
        participants: ["user3", "user4", "user7"],
        createdAt: Date.now() - 86400000 * 2,
      },
    ];

    sampleRooms.forEach(addRoom);

    // Add sample messages
    const sampleMessages: Message[] = [
      // room1 messages (참가한 채팅방)
      {
        id: "msg0",
        roomId: "room1",
        senderId: "system",
        senderNickname: "시스템",
        content: "나님이 채팅방을 생성했습니다.",
        type: "system",
        timestamp: Date.now() - 86400000 * 3,
        readBy: ["current", "user1"],
      },
      {
        id: "msg1",
        roomId: "room1",
        senderId: "system",
        senderNickname: "시스템",
        content: "강아지 아기님이 입장했습니다.",
        type: "system",
        timestamp: Date.now() - 86400000 * 3 + 1000,
        readBy: ["current", "user1"],
      },
      {
        id: "msg2",
        roomId: "room1",
        senderId: "user1",
        senderNickname: "강아지 아기",
        content: "안녕! 오랜만이야",
        type: "text",
        timestamp: Date.now() - 86400000 * 2,
        readBy: ["user1", "current"],
      },
      {
        id: "msg3",
        roomId: "room1",
        senderId: "current",
        senderNickname: "나",
        content: "그래 잘 지냈어?",
        type: "text",
        timestamp: Date.now() - 86400000 * 2 + 60000,
        readBy: ["current", "user1"],
      },
      {
        id: "msg4",
        roomId: "room1",
        senderId: "user1",
        senderNickname: "강아지 아기",
        content: "응응 나는 잘 지내",
        type: "text",
        timestamp: Date.now() - 86400000 * 2 + 120000,
        readBy: ["user1", "current"],
      },
      {
        id: "msg5",
        roomId: "room1",
        senderId: "user1",
        senderNickname: "강아지 아기",
        content: "주말에 시간 어때?",
        type: "text",
        timestamp: Date.now() - 3600000,
        readBy: ["user1"],
      },
      {
        id: "msg6",
        roomId: "room1",
        senderId: "user1",
        senderNickname: "강아지 아기",
        content: "같이 밥 먹을래?",
        type: "text",
        timestamp: Date.now() - 1800000,
        readBy: ["user1"],
      },
      
      // room2 messages (참가한 채팅방 - 활발한 대화)
      {
        id: "msg7",
        roomId: "room2",
        senderId: "system",
        senderNickname: "시스템",
        content: "나님이 채팅방을 생성했습니다.",
        type: "system",
        timestamp: Date.now() - 86400000 * 7,
        readBy: ["current", "user2", "user3", "user4", "user5"],
      },
      {
        id: "msg8",
        roomId: "room2",
        senderId: "system",
        senderNickname: "시스템",
        content: "SNT멤버님이 입장했습니다.",
        type: "system",
        timestamp: Date.now() - 86400000 * 7 + 1000,
        readBy: ["current", "user2", "user3", "user4", "user5"],
      },
      {
        id: "msg9",
        roomId: "room2",
        senderId: "system",
        senderNickname: "시스템",
        content: "991호-4친님이 입장했습니다.",
        type: "system",
        timestamp: Date.now() - 86400000 * 7 + 2000,
        readBy: ["current", "user2", "user3", "user4", "user5"],
      },
      {
        id: "msg10",
        roomId: "room2",
        senderId: "system",
        senderNickname: "시스템",
        content: "1020호-7친님이 입장했습니다.",
        type: "system",
        timestamp: Date.now() - 86400000 * 7 + 3000,
        readBy: ["current", "user2", "user3", "user4", "user5"],
      },
      {
        id: "msg11",
        roomId: "room2",
        senderId: "system",
        senderNickname: "시스템",
        content: "멍이예빠님이 입장했습니다.",
        type: "system",
        timestamp: Date.now() - 86400000 * 7 + 4000,
        readBy: ["current", "user2", "user3", "user4", "user5"],
      },
      {
        id: "msg12",
        roomId: "room2",
        senderId: "user2",
        senderNickname: "SNT멤버",
        content: "다들 월요일 회의 준비 됐어?",
        type: "text",
        timestamp: Date.now() - 86400000,
        readBy: ["user2", "current", "user3", "user4", "user5"],
      },
      {
        id: "msg13",
        roomId: "room2",
        senderId: "user3",
        senderNickname: "991호-4친",
        content: "나는 다 했어!",
        type: "text",
        timestamp: Date.now() - 86400000 + 60000,
        readBy: ["user3", "current", "user4", "user5"],
      },
      {
        id: "msg14",
        roomId: "room2",
        senderId: "current",
        senderNickname: "나",
        content: "나도 준비 완료",
        type: "text",
        timestamp: Date.now() - 86400000 + 120000,
        readBy: ["current", "user2", "user3", "user4", "user5"],
      },
      {
        id: "msg15",
        roomId: "room2",
        senderId: "user4",
        senderNickname: "1020호-7친",
        content: "저도 준비했습니다",
        type: "text",
        timestamp: Date.now() - 86400000 + 180000,
        readBy: ["user4", "current", "user3", "user5"],
      },
      {
        id: "msg16",
        roomId: "room2",
        senderId: "user5",
        senderNickname: "멍이예빠",
        content: "좋아요! 그럼 내일 10시에 봐요",
        type: "text",
        timestamp: Date.now() - 86400000 + 240000,
        readBy: ["user5", "current"],
      },
      {
        id: "msg17",
        roomId: "room2",
        senderId: "user2",
        senderNickname: "SNT멤버",
        content: "아 참, 점심은 뭐 먹을까요?",
        type: "text",
        timestamp: Date.now() - 7200000,
        readBy: ["user2", "user3", "user4"],
      },
      {
        id: "msg18",
        roomId: "room2",
        senderId: "user3",
        senderNickname: "991호-4친",
        content: "치킨 어때요?",
        type: "text",
        timestamp: Date.now() - 7200000 + 30000,
        readBy: ["user3", "user2"],
      },
      {
        id: "msg19",
        roomId: "room2",
        senderId: "user4",
        senderNickname: "1020호-7친",
        content: "저는 피자 땡기는데",
        type: "text",
        timestamp: Date.now() - 5400000,
        readBy: ["user4", "user3"],
      },
      {
        id: "msg20",
        roomId: "room2",
        senderId: "user5",
        senderNickname: "멍이예빠",
        content: "피자 좋죠!",
        type: "text",
        timestamp: Date.now() - 5400000 + 60000,
        readBy: ["user5"],
      },
      {
        id: "msg21",
        roomId: "room2",
        senderId: "user2",
        senderNickname: "SNT멤버",
        content: "그럼 피자로 결정~",
        type: "text",
        timestamp: Date.now() - 3600000,
        readBy: ["user2"],
      },
      
      // room3 messages (참가하지 않은 채팅방)
      {
        id: "msg22",
        roomId: "room3",
        senderId: "system",
        senderNickname: "시스템",
        content: "디자인팀님이 채팅방을 생성했습니다.",
        type: "system",
        timestamp: Date.now() - 86400000 * 5,
        readBy: ["user6", "user1"],
      },
      {
        id: "msg23",
        roomId: "room3",
        senderId: "system",
        senderNickname: "시스템",
        content: "강아지 아기님이 입장했습니다.",
        type: "system",
        timestamp: Date.now() - 86400000 * 5 + 1000,
        readBy: ["user6", "user1"],
      },
      {
        id: "msg24",
        roomId: "room3",
        senderId: "user6",
        senderNickname: "디자인팀",
        content: "이번 주 스터디 자료 공유드려요",
        type: "text",
        timestamp: Date.now() - 86400000 * 2,
        readBy: ["user6", "user1"],
      },
      {
        id: "msg25",
        roomId: "room3",
        senderId: "user1",
        senderNickname: "강아지 아기",
        content: "감사합니다!",
        type: "text",
        timestamp: Date.now() - 86400000,
        readBy: ["user1", "user6"],
      },
      
      // room4 messages (참가하지 않은 채팅방)
      {
        id: "msg26",
        roomId: "room4",
        senderId: "system",
        senderNickname: "시스템",
        content: "991호-4친님이 채팅방을 생성했습니다.",
        type: "system",
        timestamp: Date.now() - 86400000 * 2,
        readBy: ["user3", "user4", "user7"],
      },
      {
        id: "msg27",
        roomId: "room4",
        senderId: "system",
        senderNickname: "시스템",
        content: "1020호-7친님이 입장했습니다.",
        type: "system",
        timestamp: Date.now() - 86400000 * 2 + 1000,
        readBy: ["user3", "user4", "user7"],
      },
      {
        id: "msg28",
        roomId: "room4",
        senderId: "system",
        senderNickname: "시스템",
        content: "개발팀장님이 입장했습니다.",
        type: "system",
        timestamp: Date.now() - 86400000 * 2 + 2000,
        readBy: ["user3", "user4", "user7"],
      },
      {
        id: "msg29",
        roomId: "room4",
        senderId: "user3",
        senderNickname: "991호-4친",
        content: "주말에 북한산 갈 사람?",
        type: "text",
        timestamp: Date.now() - 7200000,
        readBy: ["user3", "user4", "user7"],
      },
      {
        id: "msg30",
        roomId: "room4",
        senderId: "user4",
        senderNickname: "1020호-7친",
        content: "저요!",
        type: "text",
        timestamp: Date.now() - 3600000,
        readBy: ["user4", "user7"],
      },
      {
        id: "msg31",
        roomId: "room4",
        senderId: "user7",
        senderNickname: "개발팀장",
        content: "저도 갈게요",
        type: "text",
        timestamp: Date.now() - 1800000,
        readBy: ["user7"],
      },
    ];

    sampleMessages.forEach(addMessage);
    
    // Update last messages
    sampleRooms.forEach((room) => {
      const roomMessages = sampleMessages.filter((m) => m.roomId === room.id);
      if (roomMessages.length > 0) {
        updateRoomLastMessage(room.id, roomMessages[roomMessages.length - 1]);
      }
    });
  }
};