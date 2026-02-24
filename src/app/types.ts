export interface User {
  id: string;
  nickname: string;
  profileImage?: string;
}

export interface Message {
  id: string;
  roomId: string;
  senderId: string;
  senderNickname: string;
  senderProfileImage?: string;
  content: string;
  type: 'text' | 'image' | 'sticker' | 'system';
  imageUrl?: string;
  timestamp: number;
  readBy: string[]; // Array of user IDs who have read this message
}

export interface ChatRoom {
  id: string;
  name: string;
  participants: string[]; // Array of user IDs
  lastMessage?: Message;
  createdAt: number;
  roomImage?: string; // Room profile image URL
  isDeleted?: boolean; // Soft delete flag
}