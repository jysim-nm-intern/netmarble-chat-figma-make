import { useEffect, useState, useRef, useCallback } from "react";
import { useNavigate, useParams } from "react-router";
import { ChevronLeft, Search, Menu, Image as ImageIcon, Smile, Send, Calendar, User, ChevronUp, ChevronDown, X, UserCircle2 } from "lucide-react";
import { toast } from "sonner";
import { motion } from "motion/react";
import {
  getCurrentUser,
  getRoomById,
  getMessagesByRoom,
  addMessage,
  updateRoomLastMessage,
  markRoomMessagesAsRead,
  leaveRoom,
  getAllUsers,
} from "../utils/storage";
import { Message, User as UserType } from "../types";

export default function ChatRoomPage() {
  const { roomId } = useParams<{ roomId: string }>();
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputText, setInputText] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [showSearch, setShowSearch] = useState(false);
  const [showMenu, setShowMenu] = useState(false);
  const [showEmojiPicker, setShowEmojiPicker] = useState(false);
  const [showCalendar, setShowCalendar] = useState(false);
  const [showUserFilter, setShowUserFilter] = useState(false);
  const [selectedUserFilter, setSelectedUserFilter] = useState<string | null>(null);
  const [currentSearchIndex, setCurrentSearchIndex] = useState(0);
  const [selectedDateMessageId, setSelectedDateMessageId] = useState<string | null>(null);
  const [isAtBottom, setIsAtBottom] = useState(true);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const messagesContainerRef = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const searchResultRefs = useRef<(HTMLDivElement | null)[]>([]);
  const dateMessageRefs = useRef<{ [key: string]: HTMLDivElement | null }>({});
  const navigate = useNavigate();

  const loadMessages = useCallback(() => {
    if (roomId) {
      const roomMessages = getMessagesByRoom(roomId);
      setMessages(roomMessages);
    }
  }, [roomId]);

  useEffect(() => {
    const currentUser = getCurrentUser();
    if (!currentUser || !roomId) {
      navigate("/");
      return;
    }

    const room = getRoomById(roomId);
    
    // Check if room exists and is not deleted
    if (!room || room.isDeleted) {
      navigate("/chat-list");
      return;
    }
    
    // Check if current user is a participant
    if (!room.participants.includes("current")) {
      navigate("/chat-list");
      return;
    }

    loadMessages();
    markRoomMessagesAsRead(roomId, "current");

    // Refresh messages every second to simulate real-time updates
    const interval = setInterval(() => {
      loadMessages();
      markRoomMessagesAsRead(roomId, "current");
    }, 1000);

    return () => clearInterval(interval);
  }, [roomId, navigate, loadMessages]);

  // Check if user is at bottom of messages
  const checkIfAtBottom = useCallback(() => {
    if (!messagesContainerRef.current) return;
    const { scrollTop, scrollHeight, clientHeight } = messagesContainerRef.current;
    const atBottom = scrollHeight - scrollTop - clientHeight < 50;
    setIsAtBottom(atBottom);
  }, []);

  // Add scroll event listener
  useEffect(() => {
    const container = messagesContainerRef.current;
    if (!container) return;
    
    container.addEventListener('scroll', checkIfAtBottom);
    return () => container.removeEventListener('scroll', checkIfAtBottom);
  }, [checkIfAtBottom]);

  // Only auto-scroll if user is at bottom
  useEffect(() => {
    if (isAtBottom && messages.length > 0) {
      requestAnimationFrame(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
      });
    }
  }, [messages.length, isAtBottom]);

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputText.trim() || !roomId || !getCurrentUser()) return;

    const message: Message = {
      id: `msg_${Date.now()}`,
      roomId,
      senderId: "current",
      senderNickname: getCurrentUser().nickname,
      content: inputText.trim(),
      type: "text",
      timestamp: Date.now(),
      readBy: ["current"],
    };

    addMessage(message);
    updateRoomLastMessage(roomId, message);
    setInputText("");
    setIsAtBottom(true);
    loadMessages();
  };

  const handleImageUpload = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !roomId || !getCurrentUser()) return;

    if (!file.type.startsWith("image/")) {
      alert("이미지 파일만 업로드할 수 있습니다.");
      return;
    }

    const reader = new FileReader();
    reader.onload = (event) => {
      const imageUrl = event.target?.result as string;
      
      const message: Message = {
        id: `msg_${Date.now()}`,
        roomId,
        senderId: "current",
        senderNickname: getCurrentUser().nickname,
        content: "[이미지]",
        type: "image",
        imageUrl,
        timestamp: Date.now(),
        readBy: ["current"],
      };

      addMessage(message);
      updateRoomLastMessage(roomId, message);
      loadMessages();
    };
    
    reader.readAsDataURL(file);
    e.target.value = "";
  };

  const handleEmojiSelect = (emoji: string) => {
    if (!roomId || !getCurrentUser()) return;

    const message: Message = {
      id: `msg_${Date.now()}`,
      roomId,
      senderId: "current",
      senderNickname: getCurrentUser().nickname,
      content: emoji,
      type: "sticker",
      timestamp: Date.now(),
      readBy: ["current"],
    };

    addMessage(message);
    updateRoomLastMessage(roomId, message);
    setShowEmojiPicker(false);
    setIsAtBottom(true);
    loadMessages();
  };

  // Emoji list
  const emojiList = [
    "😀", "😃", "😄", "😁", "😆", "😅", "🤣", "😂",
    "🙂", "🙃", "😉", "😊", "😇", "🥰", "😍", "🤩",
    "😘", "😗", "😚", "😙", "🥲", "😋", "😛", "😜",
    "🤪", "😝", "🤑", "🤗", "🤭", "🤫", "🤔", "🤐",
    "🤨", "😐", "😑", "😶", "😏", "😒", "🙄", "😬",
    "🤥", "😌", "😔", "😪", "🤤", "😴", "😷", "🤒",
    "🤕", "🤢", "🤮", "🤧", "🥵", "🥶", "😶‍🌫️", "🥴",
    "😵", "🤯", "🤠", "🥳", "😎", "🤓", "🧐", "😕",
    "😟", "🙁", "☹️", "😮", "😯", "😲", "😳", "🥺",
    "😦", "😧", "😨", "😰", "😥", "😢", "😭", "😱",
    "😖", "😣", "😞", "😓", "😩", "😫", "🥱", "😤",
    "😡", "😠", "🤬", "😈", "👿", "💀", "☠️", "💩",
    "🤡", "👹", "👺", "👻", "👽", "👾", "🤖", "😺",
    "😸", "😹", "😻", "😼", "😽", "🙀", "😿", "😾",
    "❤️", "🧡", "💛", "💚", "💙", "💜", "🤎", "🖤",
    "🤍", "💔", "❣️", "💕", "💞", "💓", "💗", "💖",
    "👍", "👎", "👊", "✊", "🤛", "🤜", "🤞", "✌️",
    "🤟", "🤘", "👌", "🤌", "🤏", "👈", "👉", "👆",
    "👇", "☝️", "👋", "🤚", "🖐️", "✋", "🖖", "👏",
    "🙌", "👐", "🤲", "🤝", "🙏", "💪", "🦾", "🦿",
  ];

  const handleLeaveRoom = () => {
    if (roomId && window.confirm("채팅방을 나가시겠습니까?")) {
      const currentUserNickname = getCurrentUser()?.nickname || "사용자";
      const systemMessage: Message = {
        id: `msg_${Date.now()}`,
        roomId,
        senderId: "system",
        senderNickname: "시스템",
        content: `${currentUserNickname}님이 퇴장했습니다.`,
        type: "system",
        timestamp: Date.now(),
        readBy: room!.participants,
      };
      
      addMessage(systemMessage);
      updateRoomLastMessage(roomId, systemMessage);
      leaveRoom(roomId, "current");
      navigate("/chat-list");
    }
  };

  const room = roomId ? getRoomById(roomId) : null;
  if (!room) {
    return (
      <div className="min-h-screen bg-[#c8dae8] flex items-center justify-center">
        <p className="font-['Pretendard:Regular',sans-serif] text-[#282a2b]">
          채팅방을 찾을 수 없습니다
        </p>
      </div>
    );
  }

  const allUsers = getAllUsers();
  const currentUser = getCurrentUser();
  const getParticipantName = (userId: string): string => {
    if (userId === "current") return currentUser?.nickname || "나";
    const user = allUsers.find((u) => u.id === userId);
    return user?.nickname || "Unknown";
  };

  const getUnreadCount = (message: Message): number => {
    if (!room) return 0;
    return room.participants.length - message.readBy.length;
  };

  const formatTime = (timestamp: number): string => {
    const date = new Date(timestamp);
    const hours = date.getHours();
    const minutes = date.getMinutes();
    const period = hours < 12 ? "오전" : "오후";
    const displayHours = hours % 12 || 12;
    return `${period} ${displayHours}:${String(minutes).padStart(2, "0")}`;
  };

  const formatDate = (timestamp: number): string => {
    const date = new Date(timestamp);
    return `${date.getFullYear()}년 ${date.getMonth() + 1}월 ${date.getDate()}일 ${["일요일", "월요일", "화요일", "수요일", "목요일", "금요일", "토요일"][date.getDay()]}`;
  };

  const shouldShowDate = (currentMsg: Message, prevMsg?: Message): boolean => {
    if (!prevMsg) return true;
    const currentDate = new Date(currentMsg.timestamp).toDateString();
    const prevDate = new Date(prevMsg.timestamp).toDateString();
    return currentDate !== prevDate;
  };

  const shouldShowTime = (currentMsg: Message, nextMsg?: Message): boolean => {
    if (!nextMsg) return true;
    if (currentMsg.senderId !== nextMsg.senderId) return true;
    
    const currentMinute = new Date(currentMsg.timestamp).getMinutes();
    const nextMinute = new Date(nextMsg.timestamp).getMinutes();
    const currentHour = new Date(currentMsg.timestamp).getHours();
    const nextHour = new Date(nextMsg.timestamp).getHours();
    
    return currentMinute !== nextMinute || currentHour !== nextHour;
  };

  const shouldShowSender = (currentMsg: Message, prevMsg?: Message): boolean => {
    if (currentMsg.senderId === "current") return false;
    if (!prevMsg) return true;
    if (currentMsg.senderId !== prevMsg.senderId) return true;
    
    const currentMinute = new Date(currentMsg.timestamp).getMinutes();
    const prevMinute = new Date(prevMsg.timestamp).getMinutes();
    const currentHour = new Date(currentMsg.timestamp).getHours();
    const prevHour = new Date(prevMsg.timestamp).getHours();
    
    return currentMinute !== prevMinute || currentHour !== prevHour;
  };

  // Filter messages
  let filteredMessages = messages;
  if (selectedUserFilter) {
    filteredMessages = filteredMessages.filter((msg) => msg.senderId === selectedUserFilter);
  }
  if (searchQuery) {
    filteredMessages = filteredMessages.filter((msg) =>
      msg.type !== "system" && msg.content.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }

  // Get search results
  const searchResults = searchQuery
    ? messages
        .map((msg, index) => ({ msg, index }))
        .filter(({ msg }) => {
          const matchesQuery = msg.content.toLowerCase().includes(searchQuery.toLowerCase());
          const matchesUser = !selectedUserFilter || msg.senderId === selectedUserFilter;
          return matchesQuery && matchesUser && msg.type !== "system";
        })
    : [];

  // Handle search navigation
  const handleSearchPrev = () => {
    if (searchResults.length === 0) {
      toast.error("해당하는 메시지가 없습니다");
      return;
    }
    if (currentSearchIndex === 0) {
      toast.error("더 이상 찾는 메시지가 없습니다");
      return;
    }
    const newIndex = currentSearchIndex - 1;
    setCurrentSearchIndex(newIndex);
    scrollToSearchResult(newIndex);
  };

  const handleSearchNext = () => {
    if (searchResults.length === 0) {
      toast.error("해당하는 메시지가 없습니다");
      return;
    }
    if (currentSearchIndex === searchResults.length - 1) {
      toast.error("더 이상 찾는 메시지가 없습니다");
      return;
    }
    const newIndex = currentSearchIndex + 1;
    setCurrentSearchIndex(newIndex);
    scrollToSearchResult(newIndex);
  };

  const scrollToSearchResult = (index: number) => {
    if (searchResultRefs.current[index]) {
      searchResultRefs.current[index]?.scrollIntoView({
        behavior: "smooth",
        block: "center",
      });
    }
  };

  // Reset search index when search changes
  useEffect(() => {
    setCurrentSearchIndex(0);
    if (searchQuery && searchResults.length === 0 && showSearch) {
      toast.error("해당하는 메시지가 없습니다");
    }
  }, [searchQuery, selectedUserFilter]);

  // Get unique dates with messages
  const getDatesWithMessages = () => {
    const dates = new Set<string>();
    messages.forEach((msg) => {
      const date = new Date(msg.timestamp);
      dates.add(date.toDateString());
    });
    return dates;
  };

  // Generate calendar
  const generateCalendar = () => {
    const today = new Date();
    const year = today.getFullYear();
    const month = today.getMonth();
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const daysInMonth = lastDay.getDate();
    const startingDayOfWeek = firstDay.getDay();

    const calendar = [];
    let day = 1;

    for (let i = 0; i < 6; i++) {
      const week = [];
      for (let j = 0; j < 7; j++) {
        if (i === 0 && j < startingDayOfWeek) {
          week.push(null);
        } else if (day > daysInMonth) {
          week.push(null);
        } else {
          week.push(day);
          day++;
        }
      }
      calendar.push(week);
      if (day > daysInMonth) break;
    }

    return calendar;
  };

  const handleDateClick = (day: number) => {
    const today = new Date();
    const targetDate = new Date(today.getFullYear(), today.getMonth(), day);
    const targetDateString = targetDate.toDateString();

    // Find first message for this date
    const firstMessageIndex = messages.findIndex((msg) => {
      const msgDate = new Date(msg.timestamp);
      return msgDate.toDateString() === targetDateString;
    });

    if (firstMessageIndex !== -1) {
      const targetMessage = messages[firstMessageIndex];
      
      // Set selected message for animation
      setSelectedDateMessageId(targetMessage.id);
      
      // Close calendar
      setShowCalendar(false);

      // Scroll to message using ref
      setTimeout(() => {
        const messageRef = dateMessageRefs.current[targetMessage.id];
        if (messageRef) {
          messageRef.scrollIntoView({ behavior: "smooth", block: "center" });
        }
      }, 100);

      // Clear animation after it completes
      setTimeout(() => {
        setSelectedDateMessageId(null);
      }, 1000);
    } else {
      toast.error("해당 날짜에 메시지가 없습니다");
    }
  };

  const hasMessagesOnDate = (day: number): boolean => {
    const today = new Date();
    const targetDate = new Date(today.getFullYear(), today.getMonth(), day);
    const targetDateString = targetDate.toDateString();
    const datesWithMessages = getDatesWithMessages();
    return datesWithMessages.has(targetDateString);
  };

  // Highlight text
  const highlightText = (text: string, query: string, messageIndex: number, searchResultIndex: number) => {
    if (!query) return text;

    const parts = text.split(new RegExp(`(${query})`, 'gi'));
    const isCurrentResult = searchResultIndex === currentSearchIndex;

    return (
      <span>
        {parts.map((part, i) =>
          part.toLowerCase() === query.toLowerCase() ? (
            <mark
              key={i}
              className={`${
                isCurrentResult ? "bg-[#ff9800]" : "bg-[#ffb74d]"
              } text-[#282a2b] rounded px-0.5`}
            >
              {part}
            </mark>
          ) : (
            part
          )
        )}
      </span>
    );
  };

  return (
    <div className="min-h-screen bg-[#f5f3f0] flex items-center justify-center p-4">
      <div className="bg-[#ede8e3] rounded-3xl shadow-lg w-full max-w-lg h-[800px] flex flex-col relative overflow-visible">
        {/* Header */}
        <div className="bg-[#ffd54f] px-4 py-3 flex items-center justify-between border-b border-[rgba(93,64,55,0.1)] rounded-t-3xl">
          <div className="flex items-center gap-2">
            <button
              onClick={() => navigate("/chat-list")}
              className="p-1 hover:bg-[rgba(93,64,55,0.1)] rounded-lg transition-colors"
            >
              <ChevronLeft size={24} className="text-[#5d4037]" />
            </button>
            <span className="font-['Pretendard:Regular',sans-serif] text-[17px] text-[#5d4037]">
              {room.participants.length}
            </span>
          </div>

          <h1 className="font-['Pretendard:Medium',sans-serif] text-[18px] text-[#5d4037] absolute left-1/2 transform -translate-x-1/2">
            {room.name}
          </h1>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setShowSearch(!showSearch)}
              className="p-2 hover:bg-[rgba(93,64,55,0.1)] rounded-lg transition-colors"
            >
              <Search size={20} className="text-[#5d4037]" />
            </button>
            <button
              onClick={() => setShowMenu(!showMenu)}
              className="p-2 hover:bg-[rgba(93,64,55,0.1)] rounded-lg transition-colors"
            >
              <Menu size={20} className="text-[#5d4037]" />
            </button>
          </div>
        </div>

        {/* Search Bar */}
        {showSearch && (
          <div className="bg-white px-3 py-2 border-b border-[#e0e0e0] flex items-center gap-2 relative">
            {/* Search Input Container with User Filter Chip */}
            <div className="flex-1 flex items-center gap-2 px-3 py-1.5 bg-[#f0f0f0] rounded-full">
              {/* Search Icon */}
              <Search size={18} className="text-[#999] shrink-0" />

              {/* Selected User Chip (inside search bar) */}
              {selectedUserFilter && (
                <div className="flex items-center gap-1 px-2 py-0.5 bg-[#ffd54f] rounded-full shrink-0">
                  <span className="font-['Pretendard:Medium',sans-serif] text-[12px] text-[#5d4037]">
                    {getParticipantName(selectedUserFilter)}
                  </span>
                  <button
                    onClick={() => setSelectedUserFilter(null)}
                    className="hover:bg-[rgba(93,64,55,0.1)] rounded-full p-0.5"
                  >
                    <X size={10} className="text-[#5d4037]" />
                  </button>
                </div>
              )}

              {/* Search Input */}
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="취업"
                className="flex-1 bg-transparent font-['Pretendard:Regular',sans-serif] text-[14px] text-[#282a2b] placeholder:text-[#999] focus:outline-none min-w-0"
                autoFocus
              />
            </div>

            {/* Navigation Arrows */}
            <button
              onClick={handleSearchPrev}
              disabled={searchResults.length === 0 || currentSearchIndex === 0}
              className="p-1.5 hover:bg-[#f0f0f0] rounded transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
            >
              <ChevronUp size={20} className="text-[#666]" />
            </button>
            <button
              onClick={handleSearchNext}
              disabled={searchResults.length === 0 || currentSearchIndex === searchResults.length - 1}
              className="p-1.5 hover:bg-[#f0f0f0] rounded transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
            >
              <ChevronDown size={20} className="text-[#666]" />
            </button>

            {/* Calendar with Search Icon */}
            <button
              onClick={() => {
                setShowCalendar(!showCalendar);
                setShowUserFilter(false);
              }}
              className="p-1.5 hover:bg-[#f0f0f0] rounded transition-colors relative"
              title="날짜 검색"
            >
              <Calendar size={20} className="text-[#666]" />
              <Search size={10} className="text-[#666] absolute bottom-0.5 right-0.5" />
            </button>

            {/* User Filter with Search Icon */}
            <button
              onClick={() => {
                setShowUserFilter(!showUserFilter);
                setShowCalendar(false);
              }}
              className={`p-1.5 rounded transition-colors relative ${
                selectedUserFilter ? "bg-[#ffd54f]" : "hover:bg-[#f0f0f0]"
              }`}
              title="사용자 검색"
            >
              <UserCircle2 size={20} className="text-[#666]" />
              <Search size={10} className="text-[#666] absolute bottom-0.5 right-0.5" />
            </button>

            {/* Close Search Button */}
            <button
              onClick={() => {
                setShowSearch(false);
                setSearchQuery("");
                setSelectedUserFilter(null);
                setShowUserFilter(false);
                setShowCalendar(false);
              }}
              className="p-1.5 hover:bg-[#f0f0f0] rounded transition-colors"
            >
              <X size={20} className="text-[#666]" />
            </button>

            {/* User Filter Dropdown */}
            {showUserFilter && (
              <div className="absolute top-full right-16 mt-1 bg-white rounded-lg shadow-xl z-50 min-w-[160px] border border-[#e0e0e0]">
                <button
                  onClick={() => {
                    setSelectedUserFilter(null);
                    setShowUserFilter(false);
                  }}
                  className={`w-full px-4 py-2 text-left font-['Pretendard:Regular',sans-serif] text-[13px] hover:bg-[#f8f8f9] transition-colors ${
                    !selectedUserFilter ? "bg-[#f0f0f0]" : ""
                  }`}
                >
                  전체
                </button>
                {room.participants.map((participantId) => (
                  <button
                    key={participantId}
                    onClick={() => {
                      setSelectedUserFilter(participantId);
                      setShowUserFilter(false);
                    }}
                    className={`w-full px-4 py-2 text-left font-['Pretendard:Regular',sans-serif] text-[13px] hover:bg-[#f8f8f9] transition-colors ${
                      selectedUserFilter === participantId ? "bg-[#f0f0f0]" : ""
                    }`}
                  >
                    {getParticipantName(participantId)}
                  </button>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Calendar Modal */}
        {showCalendar && (
          <div
            className="absolute top-14 left-4 bg-white rounded-lg shadow-xl z-50 p-4 w-[280px]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-3">
              <h3 className="font-['Pretendard:Medium',sans-serif] text-[14px] text-[#282a2b]">
                {new Date().getFullYear()}년 {new Date().getMonth() + 1}월
              </h3>
              <button
                onClick={() => setShowCalendar(false)}
                className="p-1 hover:bg-[#f0f0f0] rounded transition-colors"
              >
                <X size={16} className="text-[#666]" />
              </button>
            </div>

            {/* Calendar Grid */}
            <div className="grid grid-cols-7 gap-1">
              {/* Day Headers */}
              {["일", "월", "화", "수", "목", "금", "토"].map((day, i) => (
                <div key={i} className="text-center font-['Pretendard:Medium',sans-serif] text-[11px] text-[#999] py-1">
                  {day}
                </div>
              ))}

              {/* Calendar Days */}
              {generateCalendar().map((week, i) =>
                week.map((day, j) => (
                  <div key={`${i}-${j}`} className="aspect-square">
                    {day && (
                      <button
                        onClick={() => handleDateClick(day)}
                        disabled={!hasMessagesOnDate(day)}
                        className={`w-full h-full rounded-full font-['Pretendard:Regular',sans-serif] text-[12px] transition-colors ${
                          hasMessagesOnDate(day)
                            ? "text-[#282a2b] hover:bg-[#f0f0f0] cursor-pointer font-['Pretendard:Bold',sans-serif]"
                            : "text-[#ccc] cursor-not-allowed"
                        } ${
                          day === new Date().getDate()
                            ? "bg-[#282a2b] text-white hover:bg-[#3a3c3d]"
                            : ""
                        }`}
                      >
                        {day}
                      </button>
                    )}
                  </div>
                ))
              )}
            </div>
          </div>
        )}

        {/* Menu Dropdown */}
        {showMenu && (
          <div className="absolute top-14 right-4 bg-white rounded-lg shadow-xl z-10 overflow-hidden min-w-[200px]">
            <div className="px-4 py-3 border-b border-[#e0e0e0]">
              <p className="font-['Pretendard:Medium',sans-serif] text-[14px] text-[#282a2b] mb-2">
                참여자 ({room.participants.length})
              </p>
              <div className="space-y-2">
                {room.participants.map((participantId) => (
                  <div key={participantId} className="flex items-center gap-2">
                    <div className="size-[28px] rounded-full bg-gradient-to-br from-[#a8c5e0] to-[#7ea8d1] shrink-0" />
                    <span className="font-['Pretendard:Regular',sans-serif] text-[13px] text-[#282a2b]">
                      {getParticipantName(participantId)}
                      {participantId === "current" && " (나)"}
                    </span>
                  </div>
                ))}
              </div>
            </div>
            <button
              onClick={handleLeaveRoom}
              className="w-full px-4 py-3 text-left font-['Pretendard:Regular',sans-serif] text-[14px] text-[#ff6b6b] hover:bg-[#f8f8f9] transition-colors"
            >
              채팅방 나가기
            </button>
          </div>
        )}

        {/* Messages */}
        <div className="flex-1 overflow-y-auto px-4 py-4 rounded-b-3xl" ref={messagesContainerRef}>
          {messages.map((message, index) => {
            const prevMessage = index > 0 ? messages[index - 1] : undefined;
            const nextMessage = index < messages.length - 1 ? messages[index + 1] : undefined;
            const showDate = shouldShowDate(message, prevMessage);
            const showTime = shouldShowTime(message, nextMessage);
            const showSender = shouldShowSender(message, prevMessage);
            const isCurrentUser = message.senderId === "current";
            const unreadCount = getUnreadCount(message);
            const isDifferentSender = prevMessage && prevMessage.senderId !== message.senderId && !isCurrentUser && prevMessage.type !== "system";

            // Find search result index
            const searchResultIndex = searchResults.findIndex(({ msg }) => msg.id === message.id);
            const isSearchResult = searchResultIndex !== -1;

            return (
              <div
                key={message.id}
                ref={(el) => {
                  if (isSearchResult) {
                    searchResultRefs.current[searchResultIndex] = el;
                  }
                  // Always store ref for date navigation
                  dateMessageRefs.current[message.id] = el;
                }}
                data-message-date={showDate ? new Date(message.timestamp).toDateString() : undefined}
              >
                {/* Date Separator */}
                {showDate && (
                  <div className="flex justify-center py-4">
                    <div className="bg-[rgba(0,0,0,0.15)] px-3 py-1.5 rounded-full">
                      <p className="font-['Pretendard:Regular',sans-serif] text-[11.5px] text-[#f8f8f9]">
                        {formatDate(message.timestamp)}
                      </p>
                    </div>
                  </div>
                )}

                {/* System Message */}
                {message.type === "system" ? (
                  <div className="flex justify-center py-2">
                    <div className="bg-[rgba(0,0,0,0.15)] px-3 py-1.5 rounded-full">
                      <p className="font-['Pretendard:Regular',sans-serif] text-[11.5px] text-[#f8f8f9]">
                        {message.content}
                      </p>
                    </div>
                  </div>
                ) : (
                  /* Regular Message */
                  <div
                    className={`flex gap-2 mb-1 ${isDifferentSender ? "mt-4" : ""} ${
                      isCurrentUser ? "justify-end" : "items-start"
                    }`}
                  >
                    {/* Message Container */}
                    <div className={`flex flex-col ${isCurrentUser ? "items-end" : "items-start"} max-w-[70%]`}>
                      {/* Sender Name */}
                      {!isCurrentUser && showSender && (
                        <p className={`font-['Pretendard:Regular',sans-serif] text-[12px] mb-1 ml-1 ${
                          selectedUserFilter === message.senderId
                            ? "text-[#ff9800] font-['Pretendard:Bold',sans-serif]"
                            : "text-[rgba(0,0,0,0.5)]"
                        }`}>
                          {message.senderNickname}
                        </p>
                      )}

                      {/* Message Bubble and Time */}
                      <div className={`flex gap-1 items-end ${isCurrentUser ? "flex-row-reverse" : ""}`}>
                        {/* Message Bubble with Animation */}
                        <motion.div
                          animate={
                            (isSearchResult && searchResultIndex === currentSearchIndex) || 
                            message.id === selectedDateMessageId
                              ? {
                                  y: [0, -8, 0, -4, 0],
                                }
                              : {}
                          }
                          transition={{
                            duration: 0.6,
                            ease: "easeOut",
                          }}
                          className={`relative px-4 py-2 rounded-2xl shadow-sm ${
                            isCurrentUser
                              ? "bg-[#ffd54f] text-[#5d4037]"
                              : "bg-white text-[#282a2b]"
                          }`}
                        >
                          {/* Content */}
                          {message.type === "image" && message.imageUrl ? (
                            <img
                              src={message.imageUrl}
                              alt="Message"
                              className="max-w-[200px] rounded-lg"
                            />
                          ) : message.type === "sticker" ? (
                            <span className="text-[48px]">{message.content}</span>
                          ) : (
                            <p className="font-['Pretendard:Regular',sans-serif] text-[14px] leading-[normal]">
                              {searchQuery && isSearchResult
                                ? highlightText(message.content, searchQuery, index, searchResultIndex)
                                : message.content}
                            </p>
                          )}
                        </motion.div>

                        {/* Time and Unread Count */}
                        <div className="flex flex-col gap-1 justify-end items-end">
                          {unreadCount > 0 && (
                            <span className="font-['Pretendard:Medium',sans-serif] text-[11px] text-[#ffc107] leading-tight">
                              {unreadCount}
                            </span>
                          )}
                          {showTime && (
                            <span className="font-['Pretendard:Light',sans-serif] text-[10px] text-[rgba(93,64,55,0.6)] leading-tight tracking-[0.5px] whitespace-nowrap">
                              {formatTime(message.timestamp)}
                            </span>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
          <div ref={messagesEndRef} />
        </div>

        {/* Input Area */}
        <div className="bg-white px-3 py-2 flex items-center gap-2 border-t border-[#e0e0e0]">
          <button
            onClick={handleImageUpload}
            className="p-2 hover:bg-[#f0f0f0] rounded-lg transition-colors"
          >
            <ImageIcon size={24} className="text-[#666]" />
          </button>

          <form onSubmit={handleSendMessage} className="flex-1 flex items-center gap-2">
            <input
              type="text"
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              placeholder="메시지를 입력하세요"
              className="flex-1 px-3 py-2 bg-[#f8f8f9] rounded-lg font-['Pretendard:Regular',sans-serif] text-[15px] focus:outline-none"
            />
            <button
              type="submit"
              disabled={!inputText.trim()}
              className="p-2 hover:bg-[#f0f0f0] rounded-lg transition-colors disabled:opacity-50"
            >
              <Send size={20} className="text-[#282a2b]" />
            </button>
          </form>

          <button
            onClick={() => setShowEmojiPicker(!showEmojiPicker)}
            className="p-2 hover:bg-[#f0f0f0] rounded-lg transition-colors"
          >
            <Smile size={24} className="text-[#666]" />
          </button>
        </div>

        {/* Emoji Picker Panel */}
        {showEmojiPicker && (
          <div className="absolute bottom-[60px] left-0 right-0 bg-white border-t border-[#e0e0e0] h-[280px] overflow-hidden z-20">
            <div className="flex items-center justify-between px-4 py-2 border-b border-[#e0e0e0]">
              <span className="font-['Pretendard:Medium',sans-serif] text-[14px] text-[#282a2b]">
                이모티콘
              </span>
              <button
                onClick={() => setShowEmojiPicker(false)}
                className="p-1 hover:bg-[#f0f0f0] rounded-lg transition-colors"
              >
                <X size={16} className="text-[#666]" />
              </button>
            </div>
            <div className="h-[240px] overflow-y-auto px-2 py-2">
              <div className="grid grid-cols-8 gap-1">
                {emojiList.map((emoji, i) => (
                  <button
                    key={i}
                    onClick={() => handleEmojiSelect(emoji)}
                    className="w-full aspect-square flex items-center justify-center text-[28px] hover:bg-[#f0f0f0] rounded-lg transition-colors"
                  >
                    {emoji}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* File Input */}
        <input
          type="file"
          ref={fileInputRef}
          onChange={handleFileChange}
          accept="image/*"
          className="hidden"
        />
      </div>
    </div>
  );
}