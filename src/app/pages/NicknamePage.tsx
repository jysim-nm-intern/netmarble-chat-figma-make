import { useState, useEffect } from "react";
import { useNavigate } from "react-router";
import { getCurrentUser, setCurrentUser, initializeSampleData } from "../utils/storage";
import { User } from "../types";

export default function NicknamePage() {
  const [nickname, setNickname] = useState("");
  const navigate = useNavigate();

  // Check if user already exists and redirect
  useEffect(() => {
    const existingUser = getCurrentUser();
    if (existingUser) {
      navigate("/chats");
    }
  }, [navigate]); // Add navigate to dependencies

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (nickname.trim()) {
      const user: User = {
        id: "current",
        nickname: nickname.trim(),
      };
      setCurrentUser(user);
      initializeSampleData();
      navigate("/chats");
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#f5f3f0] to-[#ede8e3] flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl shadow-2xl p-8 w-full max-w-md border border-[#e0d5cc]">
        <h1 className="font-['Pretendard:Bold',sans-serif] text-3xl text-[#5d4037] mb-2 text-center">
          채팅
        </h1>
        <p className="font-['Pretendard:Regular',sans-serif] text-[#8d6e63] text-center mb-8">
          사용하실 닉네임을 입력해주세요
        </p>
        <form onSubmit={handleSubmit}>
          <input
            type="text"
            value={nickname}
            onChange={(e) => setNickname(e.target.value)}
            placeholder="닉네임"
            className="w-full px-4 py-3 border-2 border-[#d7ccc8] rounded-xl font-['Pretendard:Regular',sans-serif] text-[16px] text-[#5d4037] placeholder:text-[#bcaaa4] focus:outline-none focus:border-[#ffd54f] transition-colors mb-6"
            autoFocus
          />
          <button
            type="submit"
            disabled={!nickname.trim()}
            className="w-full bg-[#ffd54f] hover:bg-[#ffc107] disabled:bg-[#e0e0e0] disabled:cursor-not-allowed text-[#5d4037] font-['Pretendard:Medium',sans-serif] text-[18px] py-3 rounded-xl transition-colors shadow-md"
          >
            시작하기
          </button>
        </form>
      </div>
    </div>
  );
}