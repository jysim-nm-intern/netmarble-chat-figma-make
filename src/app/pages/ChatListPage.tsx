import { useEffect, useState, useCallback, useRef } from "react";
import { useNavigate } from "react-router";
import { Search, MessageSquarePlus, LogOut, User as UserIcon, MessageSquare, X, Check, UserPlus } from "lucide-react";
import { getCurrentUser, getAllRooms, getMessagesByRoom, addRoom, leaveRoom, joinRoom, addMessage, updateRoomLastMessage } from "../utils/storage";
import { ChatRoom, Message } from "../types";

type FilterType = "all" | "unread";

export default function ChatListPage() {
  const [rooms, setRooms] = useState<ChatRoom[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [newRoomName, setNewRoomName] = useState("");
  const [newRoomImage, setNewRoomImage] = useState<string | null>(null);
  const [contextMenu, setContextMenu] = useState<{ x: number; y: number; roomId: string } | null>(null);
  const [showSearch, setShowSearch] = useState(false);
  const [filterType, setFilterType] = useState<FilterType>("all");
  const fileInputRef = useRef<HTMLInputElement>(null);
  const navigate = useNavigate();

  const loadRooms = useCallback(() => {
    const allRooms = getAllRooms();
    // Show all rooms except deleted ones
    const activeRooms = allRooms.filter(room => !room.isDeleted);
    setRooms(activeRooms);
  }, []);

  useEffect(() => {
    const currentUser = getCurrentUser();
    if (!currentUser) {
      navigate("/");
      return;
    }
    loadRooms();
    // Refresh rooms every second to simulate real-time updates
    const interval = setInterval(loadRooms, 1000);
    return () => clearInterval(interval);
  }, []); // Empty dependency array - only run once on mount

  useEffect(() => {
    const handleClick = () => setContextMenu(null);
    document.addEventListener("click", handleClick);
    return () => document.removeEventListener("click", handleClick);
  }, []);

  const getUnreadCount = (room: ChatRoom): number => {
    const messages = getMessagesByRoom(room.id);
    return messages.filter(
      (msg) => msg.senderId !== "current" && !msg.readBy.includes("current")
    ).length;
  };

  const formatTime = (timestamp: number): string => {
    const date = new Date(timestamp);
    const now = new Date();
    const diffDays = Math.floor((now.getTime() - date.getTime()) / (1000 * 60 * 60 * 24));

    if (diffDays === 0) {
      return `오후 ${date.getHours() % 12 || 12}:${String(date.getMinutes()).padStart(2, "0")}`;
    } else if (diffDays === 1) {
      return "어제";
    } else if (diffDays < 7) {
      return `${diffDays}일 전`;
    } else {
      return `${date.getMonth() + 1}월 ${date.getDate()}일`;
    }
  };

  const filteredRooms = rooms.filter((room) =>
    room.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    room.lastMessage?.content.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleCreateRoom = () => {
    if (newRoomName.trim()) {
      const newRoom: ChatRoom = {
        id: Date.now().toString(),
        name: newRoomName,
        participants: ["current"],
        lastMessage: undefined,
        createdAt: Date.now(),
        roomImage: newRoomImage || undefined,
      };
      addRoom(newRoom);
      loadRooms();
      setShowCreateModal(false);
      setNewRoomName("");
      setNewRoomImage(null);
    }
  };

  const handleLeaveRoom = (roomId: string) => {
    if (window.confirm("채팅방을 나가시겠습니까?")) {
      leaveRoom(roomId, "current");
      loadRooms();
    }
    setContextMenu(null);
  };

  const handleLogout = () => {
    if (window.confirm("로그아웃 하시겠습니까?")) {
      localStorage.removeItem("chat_current_user");
      navigate("/");
    }
  };

  const handleContextMenu = (e: React.MouseEvent, roomId: string) => {
    e.preventDefault();
    e.stopPropagation();
    setContextMenu({ x: e.clientX, y: e.clientY, roomId });
  };

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setNewRoomImage(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleJoinRoom = (e: React.MouseEvent, roomId: string) => {
    e.stopPropagation();
    const currentUser = getCurrentUser();
    const room = rooms.find(r => r.id === roomId);
    
    if (!currentUser || !room) return;
    
    // Join the room
    joinRoom(roomId, "current");
    
    // Add system message
    const systemMessage: Message = {
      id: `msg_${Date.now()}`,
      roomId,
      senderId: "system",
      senderNickname: "시스템",
      content: `${currentUser.nickname}님이 입장했습니다.`,
      type: "system",
      timestamp: Date.now(),
      readBy: room.participants,
    };
    
    addMessage(systemMessage);
    updateRoomLastMessage(roomId, systemMessage);
    loadRooms();
    
    // Navigate to the room
    navigate(`/chat/${roomId}`);
  };

  const isJoined = (room: ChatRoom): boolean => {
    return room.participants.includes("current");
  };

  return (
    <div className="min-h-screen bg-[#f5f3f0] flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl shadow-lg w-full max-w-md h-[800px] flex flex-col overflow-hidden">
        {/* Header */}
        <div className="bg-[#ffd54f] px-4 py-4 flex items-center justify-between">
          <h1 className="font-['Pretendard:Bold',sans-serif] text-[24px] text-[#5d4037]">
            채팅
          </h1>
          <div className="flex items-center gap-2">
            <button
              onClick={() => setShowSearch(!showSearch)}
              className="p-2 hover:bg-[rgba(93,64,55,0.1)] rounded-lg transition-colors"
            >
              <Search size={20} className="text-[#5d4037]" />
            </button>
            <button
              onClick={() => setShowCreateModal(true)}
              className="p-2 hover:bg-[rgba(93,64,55,0.1)] rounded-lg transition-colors"
            >
              <MessageSquarePlus size={20} className="text-[#5d4037]" />
            </button>
            <button 
              onClick={handleLogout}
              className="p-2 hover:bg-[rgba(93,64,55,0.1)] rounded-lg transition-colors"
            >
              <LogOut size={20} className="text-[#5d4037]" />
            </button>
          </div>
        </div>

        {/* Search bar */}
        {showSearch && (
          <div className="relative px-4 py-2">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="검색"
              className="w-full px-4 py-2 bg-[#f0f0f0] rounded-lg font-['Pretendard:Regular',sans-serif] text-[14px] focus:outline-none focus:bg-[#e8e8e8] transition-colors"
            />
          </div>
        )}

        {/* Filter Tabs */}
        <div className="flex items-center gap-2 px-4 py-3 border-b border-[#f0f0f0] overflow-x-auto">
          <button
            onClick={() => setFilterType("all")}
            className={`px-4 py-1.5 rounded-full font-['Pretendard:Medium',sans-serif] text-[14px] whitespace-nowrap transition-all ${
              filterType === "all"
                ? "bg-[#282a2b] text-white"
                : "bg-[#f0f0f0] text-[#666] hover:bg-[#e8e8e8]"
            }`}
          >
            전체
          </button>
          <button
            onClick={() => setFilterType("unread")}
            className={`px-4 py-1.5 rounded-full font-['Pretendard:Medium',sans-serif] text-[14px] whitespace-nowrap transition-all relative ${
              filterType === "unread"
                ? "bg-[#282a2b] text-white"
                : "bg-[#f0f0f0] text-[#666] hover:bg-[#e8e8e8]"
            }`}
          >
            안읽음
            {rooms.filter(room => getUnreadCount(room) > 0).length > 0 && (
              <span className={`ml-1.5 px-1.5 py-0.5 rounded-full text-[11px] ${
                filterType === "unread" 
                  ? "bg-[#ff6b6b] text-white" 
                  : "bg-[#ff6b6b] text-white"
              }`}>
                {rooms.filter(room => getUnreadCount(room) > 0).length}
              </span>
            )}
          </button>
        </div>

        {/* Chat List */}
        <div className="flex-1 overflow-y-auto">{(() => {
            const displayRooms = filterType === "unread" 
              ? filteredRooms.filter(room => getUnreadCount(room) > 0)
              : filteredRooms;

            if (displayRooms.length === 0) {
              return (
                <div className="flex flex-col items-center justify-center h-full text-[#999]">
                  <MessageSquare size={48} className="mb-2 opacity-50" />
                  <p className="font-['Pretendard:Regular',sans-serif]">
                    {filterType === "unread" ? "안읽은 채팅방이 없습니다" : "채팅방이 없습니다"}
                  </p>
                </div>
              );
            }

            return displayRooms.map((room) => {
              const unreadCount = getUnreadCount(room);
              const joined = isJoined(room);
              
              return (
                <div
                  key={room.id}
                  onClick={() => joined && navigate(`/chat/${room.id}`)}
                  onContextMenu={(e) => joined && handleContextMenu(e, room.id)}
                  className={`flex items-center gap-3 px-5 py-4 border-b border-[#f0f0f0] transition-colors ${
                    joined ? "hover:bg-[#f8f8f9] cursor-pointer" : "bg-[#f9f9f9]"
                  }`}
                >
                  {/* Profile Image */}
                  <div className="relative shrink-0">
                    {room.roomImage ? (
                      <img
                        src={room.roomImage}
                        alt={room.name}
                        className={`size-[52px] rounded-full object-cover ${!joined && "opacity-60"}`}
                      />
                    ) : (
                      <div className={`size-[52px] rounded-full bg-gradient-to-br from-[#a8c5e0] to-[#7ea8d1] flex items-center justify-center ${!joined && "opacity-60"}`}>
                        <UserIcon size={28} className="text-white" />
                      </div>
                    )}
                  </div>

                  {/* Chat Info */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between mb-1">
                      <div className="flex items-center gap-2">
                        <h3 className="font-['Pretendard:Medium',sans-serif] text-[16px] text-[#282a2b] truncate">
                          {room.name}
                        </h3>
                        <span className="font-['Pretendard:Regular',sans-serif] text-[14px] text-[#999] shrink-0">
                          {room.participants.length}
                        </span>
                        {joined && (
                          <div className="flex items-center gap-1 px-2 py-0.5 bg-[#e8f5e9] rounded-full">
                            <Check size={12} className="text-[#4caf50]" />
                            <span className="font-['Pretendard:Medium',sans-serif] text-[10px] text-[#4caf50]">
                              참가중
                            </span>
                          </div>
                        )}
                      </div>
                      {joined && room.lastMessage && (
                        <span className="font-['Pretendard:Light',sans-serif] text-[12px] text-[rgba(0,0,0,0.5)] whitespace-nowrap ml-2">
                          {formatTime(room.lastMessage.timestamp)}
                        </span>
                      )}
                    </div>
                    <div className="flex items-center justify-between">
                      {joined ? (
                        <>
                          <p className="font-['Pretendard:Regular',sans-serif] text-[14px] text-[#666] truncate">
                            {room.lastMessage?.content || "메시지가 없습니다"}
                          </p>
                          {unreadCount > 0 && (
                            <span className="bg-[#ff6b6b] text-white font-['Pretendard:Medium',sans-serif] text-[11px] px-2 py-1 rounded-full ml-2 shrink-0 min-w-[20px] text-center">
                              {unreadCount}
                            </span>
                          )}
                        </>
                      ) : (
                        <button
                          onClick={(e) => handleJoinRoom(e, room.id)}
                          className="flex items-center gap-1.5 px-3 py-1.5 bg-[#ffd54f] text-[#5d4037] rounded-lg hover:bg-[#ffc107] transition-colors font-['Pretendard:Medium',sans-serif] text-[13px]"
                        >
                          <UserPlus size={14} />
                          <span>참가하기</span>
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              );
            });
          })()}</div>

        {/* Create Room Modal */}
        {showCreateModal && (
          <div className="absolute top-0 left-0 w-full h-full bg-white/30 backdrop-blur-md flex items-center justify-center z-50 rounded-3xl">
            <div className="bg-white rounded-2xl p-6 w-[320px] shadow-2xl">
              <div className="flex items-center justify-between mb-4">
                <h2 className="font-['Pretendard:Bold',sans-serif] text-[20px] text-[#282a2b]">채팅방 생성</h2>
                <button 
                  className="p-1 hover:bg-[#f0f0f0] rounded-lg transition-colors" 
                  onClick={() => {
                    setShowCreateModal(false);
                    setNewRoomName("");
                    setNewRoomImage(null);
                  }}
                >
                  <X size={20} className="text-[#282a2b]" />
                </button>
              </div>
              <input
                type="text"
                value={newRoomName}
                onChange={(e) => setNewRoomName(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleCreateRoom()}
                placeholder="채팅방 이름"
                autoFocus
                className="w-full px-4 py-3 bg-[#f0f0f0] rounded-lg font-['Pretendard:Regular',sans-serif] text-[14px] focus:outline-none focus:bg-[#e8e8e8] transition-colors mb-3"
              />
              
              {/* Image Upload */}
              <div className="mb-3">
                <input
                  type="file"
                  ref={fileInputRef}
                  onChange={handleImageChange}
                  accept="image/*"
                  className="hidden"
                />
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="w-full px-4 py-3 bg-[#f0f0f0] rounded-lg font-['Pretendard:Regular',sans-serif] text-[14px] hover:bg-[#e8e8e8] transition-colors text-left text-[#666]"
                >
                  {newRoomImage ? "이미지 변경" : "채팅방 이미지 선택 (선택사항)"}
                </button>
                {newRoomImage && (
                  <div className="mt-3 flex justify-center">
                    <div className="relative">
                      <img
                        src={newRoomImage}
                        alt="Room Preview"
                        className="size-[80px] rounded-full object-cover border-2 border-[#e0e0e0]"
                      />
                      <button
                        onClick={() => setNewRoomImage(null)}
                        className="absolute -top-1 -right-1 bg-[#ff6b6b] text-white rounded-full p-1 hover:bg-[#ff5252] transition-colors"
                      >
                        <X size={14} />
                      </button>
                    </div>
                  </div>
                )}
              </div>
              
              <button
                className="w-full px-4 py-3 bg-[#ffd54f] text-[#5d4037] font-['Pretendard:Medium',sans-serif] text-[14px] rounded-lg hover:bg-[#ffc107] transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                onClick={handleCreateRoom}
                disabled={!newRoomName.trim()}
              >
                생성
              </button>
            </div>
          </div>
        )}

        {/* Context Menu */}
        {contextMenu && (
          <div
            className="absolute bg-white rounded-lg shadow-xl z-50 overflow-hidden border border-[#e0e0e0]"
            style={{ left: contextMenu.x, top: contextMenu.y }}
          >
            <button
              className="w-full px-4 py-2 text-left font-['Pretendard:Regular',sans-serif] text-[14px] text-[#ff6b6b] hover:bg-[#f8f8f9] transition-colors whitespace-nowrap"
              onClick={() => handleLeaveRoom(contextMenu.roomId)}
            >
              채팅방 나가기
            </button>
          </div>
        )}
      </div>
    </div>
  );
}