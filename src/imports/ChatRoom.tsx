import svgPaths from "./svg-kt8x1r2z72";
import imgProfilePic from "figma:asset/694bd03556bbaae020a3179c8da4d6c5522c45db.png";

function TimeAndRead() {
  return (
    <div className="content-stretch flex flex-col gap-[0.5px] items-start justify-center relative shrink-0" data-name="timeAndRead">
      <div className="content-stretch flex items-start justify-center pl-px shrink-0" data-name="readCount" />
      <div className="content-stretch flex items-end justify-center relative shrink-0" data-name="time">
        <div className="flex flex-col font-['Pretendard:Light',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[10px] text-[rgba(0,0,0,0.5)] text-right tracking-[0.5px] whitespace-nowrap">
          <p className="leading-[normal]">23:19</p>
        </div>
      </div>
    </div>
  );
}

function Container1() {
  return (
    <div className="content-stretch flex gap-[4px] items-end relative shrink-0" data-name="container">
      <div className="bg-white content-stretch flex items-start pb-[8px] pt-[9px] px-[10px] relative rounded-[13.5px] shrink-0" data-name="defaultBaloon">
        <div className="relative shrink-0 size-[0.001px]" data-name="tail">
          <div className="absolute flex h-[12.173px] items-center justify-center right-[5.3px] top-[-7.7px] w-[7.769px]">
            <div className="-scale-y-100 flex-none rotate-180">
              <div className="h-[12.173px] relative w-[7.769px]" data-name="#tail">
                <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 7.76853 12.173">
                  <path d={svgPaths.p2d77d780} fill="var(--fill-0, white)" id="#tail" />
                </svg>
              </div>
            </div>
          </div>
        </div>
        <p className="font-['Pretendard:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#282a2b] text-[15px]">그래. 잘 지네</p>
      </div>
      <TimeAndRead />
    </div>
  );
}

function Container() {
  return (
    <div className="content-stretch flex flex-col gap-[5px] items-start relative shrink-0" data-name="container">
      <div className="content-stretch flex items-start relative shrink-0" data-name="kt/msgName">
        <div className="flex flex-col font-['Pretendard:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[12px] text-[rgba(0,0,0,0.5)] whitespace-nowrap">
          <p className="leading-[normal]">강아지 아기</p>
        </div>
      </div>
      <Container1 />
    </div>
  );
}

function ShowYn() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="#showYN">
      <div className="content-stretch flex gap-[7px] items-start pt-[7px] relative shrink-0 w-[395px]" data-name="#msgLine">
        <div className="relative shrink-0 size-[34px]" data-name="#chatBubble">
          <div className="absolute inset-0 pointer-events-none rounded-[13px]" data-name="#profilePic">
            <img alt="" className="absolute inset-0 max-w-none object-cover rounded-[13px] size-full" src={imgProfilePic} />
            <div aria-hidden="true" className="absolute border-[0.4px] border-[rgba(0,0,0,0.2)] border-solid inset-0 rounded-[13px]" />
          </div>
        </div>
        <Container />
      </div>
    </div>
  );
}

function TimeAndRead1() {
  return (
    <div className="content-stretch flex flex-col gap-[0.5px] items-end justify-center relative shrink-0" data-name="timeAndRead">
      <div className="content-stretch flex items-start justify-center pl-px shrink-0" data-name="readCount" />
    </div>
  );
}

function Container3() {
  return (
    <div className="content-stretch flex gap-[4px] items-end relative shrink-0" data-name="container">
      <TimeAndRead1 />
      <div className="bg-[#fae64c] content-stretch flex items-start justify-end pb-[8px] pl-[12px] pr-[10px] pt-[9px] relative rounded-[13.5px] shrink-0" data-name="defaultBaloon">
        <p className="font-['Pretendard:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#282a2b] text-[15px]">꺼져</p>
        <div className="relative shrink-0 size-[0.001px]" data-name="tail">
          <div className="absolute h-[12.173px] right-[-13.07px] top-[-7.7px] w-[7.769px]" data-name="#tail">
            <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 7.76853 12.173">
              <path d={svgPaths.p2d77d780} fill="var(--fill-0, #FAE64C)" id="#tail" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}

function Container2() {
  return (
    <div className="content-stretch flex flex-col gap-[5px] items-end relative shrink-0" data-name="container">
      <Container3 />
    </div>
  );
}

function ShowYn1() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="#showYN">
      <div className="content-stretch flex gap-[7px] items-start justify-end pt-[7px] relative shrink-0 w-[395px]" data-name="#msgLine">
        <Container2 />
      </div>
    </div>
  );
}

function TimeAndRead2() {
  return (
    <div className="content-stretch flex flex-col gap-[0.5px] items-end justify-center relative shrink-0" data-name="timeAndRead">
      <div className="content-stretch flex items-start justify-center pl-px shrink-0" data-name="readCount" />
      <div className="content-stretch flex items-end justify-center relative shrink-0" data-name="time">
        <div className="flex flex-col font-['Pretendard:Light',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[10px] text-[rgba(0,0,0,0.5)] text-right tracking-[0.5px] whitespace-nowrap">
          <p className="leading-[normal]">23:20</p>
        </div>
      </div>
    </div>
  );
}

function Container5() {
  return (
    <div className="content-stretch flex gap-[4px] items-end relative shrink-0" data-name="container">
      <TimeAndRead2 />
      <div className="bg-[#fae64c] content-stretch flex items-start justify-end pb-[8px] pl-[12px] pr-[10px] pt-[9px] relative rounded-[13.5px] shrink-0" data-name="defaultBaloon">
        <p className="font-['Pretendard:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#282a2b] text-[15px]">다신 연락하지마</p>
        <div className="shrink-0 size-[0.001px]" data-name="tail" />
      </div>
    </div>
  );
}

function Container4() {
  return (
    <div className="content-stretch flex flex-col gap-[5px] items-end relative shrink-0" data-name="container">
      <Container5 />
    </div>
  );
}

function ShowYn2() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="#showYN">
      <div className="content-stretch flex gap-[7px] items-start justify-end relative shrink-0 w-[395px]" data-name="#msgLine">
        <Container4 />
      </div>
    </div>
  );
}

function Align() {
  return (
    <div className="bg-[rgba(0,0,0,0.15)] content-stretch flex items-start pl-[10px] pr-[9px] py-[5.5px] relative rounded-[34px] shrink-0" data-name="align">
      <p className="font-['Pretendard:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#f8f8f9] text-[11.5px]">2021년 8월 18일 수요일</p>
    </div>
  );
}

function ShowYn3() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="#showYN">
      <div className="content-stretch flex gap-[7px] items-start justify-center pb-[4px] pt-[15px] relative shrink-0 w-[395px]" data-name="#msgLine">
        <Align />
      </div>
    </div>
  );
}

function TimeAndRead3() {
  return (
    <div className="content-stretch flex flex-col gap-[0.5px] items-start justify-center relative shrink-0" data-name="timeAndRead">
      <div className="content-stretch flex items-start justify-center pl-px shrink-0" data-name="readCount" />
      <div className="content-stretch flex items-end justify-center relative shrink-0" data-name="time">
        <div className="flex flex-col font-['Pretendard:Light',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[10px] text-[rgba(0,0,0,0.5)] text-right tracking-[0.5px] whitespace-nowrap">
          <p className="leading-[normal]">23:56</p>
        </div>
      </div>
    </div>
  );
}

function Container7() {
  return (
    <div className="content-stretch flex gap-[4px] items-end relative shrink-0" data-name="container">
      <div className="bg-white content-stretch flex items-start pb-[8px] pt-[9px] px-[10px] relative rounded-[13.5px] shrink-0" data-name="defaultBaloon">
        <div className="relative shrink-0 size-[0.001px]" data-name="tail">
          <div className="absolute flex h-[12.173px] items-center justify-center right-[5.3px] top-[-7.7px] w-[7.769px]">
            <div className="-scale-y-100 flex-none rotate-180">
              <div className="h-[12.173px] relative w-[7.769px]" data-name="#tail">
                <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 7.76853 12.173">
                  <path d={svgPaths.p2d77d780} fill="var(--fill-0, white)" id="#tail" />
                </svg>
              </div>
            </div>
          </div>
        </div>
        <p className="font-['Pretendard:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#282a2b] text-[15px]">자?</p>
      </div>
      <TimeAndRead3 />
    </div>
  );
}

function Container6() {
  return (
    <div className="content-stretch flex flex-col gap-[5px] items-start relative shrink-0" data-name="container">
      <div className="content-stretch flex items-start relative shrink-0" data-name="kt/msgName">
        <div className="flex flex-col font-['Pretendard:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[12px] text-[rgba(0,0,0,0.5)] whitespace-nowrap">
          <p className="leading-[normal]">강아지 아기</p>
        </div>
      </div>
      <Container7 />
    </div>
  );
}

function ShowYn4() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="#showYN">
      <div className="content-stretch flex gap-[7px] items-start pt-[7px] relative shrink-0 w-[395px]" data-name="#msgLine">
        <div className="relative shrink-0 size-[34px]" data-name="#chatBubble">
          <div className="absolute inset-0 pointer-events-none rounded-[13px]" data-name="#profilePic">
            <img alt="" className="absolute inset-0 max-w-none object-cover rounded-[13px] size-full" src={imgProfilePic} />
            <div aria-hidden="true" className="absolute border-[0.4px] border-[rgba(0,0,0,0.2)] border-solid inset-0 rounded-[13px]" />
          </div>
        </div>
        <Container6 />
      </div>
    </div>
  );
}

function Align1() {
  return (
    <div className="bg-[rgba(0,0,0,0.15)] content-stretch flex items-start pl-[10px] pr-[9px] py-[5.5px] relative rounded-[34px] shrink-0" data-name="align">
      <p className="font-['Pretendard:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#f8f8f9] text-[11.5px]">2021년 8월 19일 목요일</p>
    </div>
  );
}

function ShowYn5() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="#showYN">
      <div className="content-stretch flex gap-[7px] items-start justify-center pb-[4px] pt-[15px] relative shrink-0 w-[395px]" data-name="#msgLine">
        <Align1 />
      </div>
    </div>
  );
}

function TimeAndRead4() {
  return (
    <div className="content-stretch flex flex-col gap-[0.5px] items-start justify-center relative shrink-0" data-name="timeAndRead">
      <div className="content-stretch flex items-start justify-center pl-px shrink-0" data-name="readCount" />
      <div className="content-stretch flex items-end justify-center relative shrink-0" data-name="time">
        <div className="flex flex-col font-['Pretendard:Light',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[10px] text-[rgba(0,0,0,0.5)] text-right tracking-[0.5px] whitespace-nowrap">
          <p className="leading-[normal]">00:32</p>
        </div>
      </div>
    </div>
  );
}

function Container9() {
  return (
    <div className="content-stretch flex gap-[4px] items-end relative shrink-0" data-name="container">
      <div className="bg-white content-stretch flex items-start pb-[8px] pt-[9px] px-[10px] relative rounded-[13.5px] shrink-0" data-name="defaultBaloon">
        <div className="relative shrink-0 size-[0.001px]" data-name="tail">
          <div className="absolute flex h-[12.173px] items-center justify-center right-[5.3px] top-[-7.7px] w-[7.769px]">
            <div className="-scale-y-100 flex-none rotate-180">
              <div className="h-[12.173px] relative w-[7.769px]" data-name="#tail">
                <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 7.76853 12.173">
                  <path d={svgPaths.p2d77d780} fill="var(--fill-0, white)" id="#tail" />
                </svg>
              </div>
            </div>
          </div>
        </div>
        <p className="font-['Pretendard:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#282a2b] text-[15px]">나 차단햇어?</p>
      </div>
      <TimeAndRead4 />
    </div>
  );
}

function Container8() {
  return (
    <div className="content-stretch flex flex-col gap-[5px] items-start relative shrink-0" data-name="container">
      <div className="content-stretch flex items-start relative shrink-0" data-name="kt/msgName">
        <div className="flex flex-col font-['Pretendard:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[12px] text-[rgba(0,0,0,0.5)] whitespace-nowrap">
          <p className="leading-[normal]">강아지 아기</p>
        </div>
      </div>
      <Container9 />
    </div>
  );
}

function ShowYn6() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="#showYN">
      <div className="content-stretch flex gap-[7px] items-start pt-[7px] relative shrink-0 w-[395px]" data-name="#msgLine">
        <div className="relative shrink-0 size-[34px]" data-name="#chatBubble">
          <div className="absolute inset-0 pointer-events-none rounded-[13px]" data-name="#profilePic">
            <img alt="" className="absolute inset-0 max-w-none object-cover rounded-[13px] size-full" src={imgProfilePic} />
            <div aria-hidden="true" className="absolute border-[0.4px] border-[rgba(0,0,0,0.2)] border-solid inset-0 rounded-[13px]" />
          </div>
        </div>
        <Container8 />
      </div>
    </div>
  );
}

function TimeAndRead5() {
  return (
    <div className="content-stretch flex flex-col gap-[0.5px] items-start justify-center relative shrink-0" data-name="timeAndRead">
      <div className="content-stretch flex items-start justify-center pl-px shrink-0" data-name="readCount" />
    </div>
  );
}

function Container11() {
  return (
    <div className="content-stretch flex gap-[4px] items-end relative shrink-0" data-name="container">
      <div className="bg-white content-stretch flex items-start pb-[8px] pt-[9px] px-[10px] relative rounded-[13.5px] shrink-0" data-name="defaultBaloon">
        <div className="relative shrink-0 size-[0.001px]" data-name="tail">
          <div className="absolute flex h-[12.173px] items-center justify-center right-[5.3px] top-[-7.7px] w-[7.769px]">
            <div className="-scale-y-100 flex-none rotate-180">
              <div className="h-[12.173px] relative w-[7.769px]" data-name="#tail">
                <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 7.76853 12.173">
                  <path d={svgPaths.p2d77d780} fill="var(--fill-0, white)" id="#tail" />
                </svg>
              </div>
            </div>
          </div>
        </div>
        <p className="font-['Pretendard:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#282a2b] text-[15px]">정말 실망이크다..</p>
      </div>
      <TimeAndRead5 />
    </div>
  );
}

function Container10() {
  return (
    <div className="content-stretch flex flex-col gap-[5px] items-start relative shrink-0" data-name="container">
      <div className="content-stretch flex items-start relative shrink-0" data-name="kt/msgName">
        <div className="flex flex-col font-['Pretendard:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[12px] text-[rgba(0,0,0,0.5)] whitespace-nowrap">
          <p className="leading-[normal]">강아지 아기</p>
        </div>
      </div>
      <Container11 />
    </div>
  );
}

function ShowYn7() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="#showYN">
      <div className="content-stretch flex gap-[7px] items-start pt-[7px] relative shrink-0 w-[395px]" data-name="#msgLine">
        <div className="relative shrink-0 size-[34px]" data-name="#chatBubble">
          <div className="absolute inset-0 pointer-events-none rounded-[13px]" data-name="#profilePic">
            <img alt="" className="absolute inset-0 max-w-none object-cover rounded-[13px] size-full" src={imgProfilePic} />
            <div aria-hidden="true" className="absolute border-[0.4px] border-[rgba(0,0,0,0.2)] border-solid inset-0 rounded-[13px]" />
          </div>
        </div>
        <Container10 />
      </div>
    </div>
  );
}

function TimeAndRead6() {
  return (
    <div className="content-stretch flex flex-col gap-[0.5px] items-start justify-center relative shrink-0" data-name="timeAndRead">
      <div className="content-stretch flex items-start justify-center pl-px shrink-0" data-name="readCount" />
      <div className="content-stretch flex items-end justify-center relative shrink-0" data-name="time">
        <div className="flex flex-col font-['Pretendard:Light',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[10px] text-[rgba(0,0,0,0.5)] text-right tracking-[0.5px] whitespace-nowrap">
          <p className="leading-[normal]">00:57</p>
        </div>
      </div>
    </div>
  );
}

function Container13() {
  return (
    <div className="content-stretch flex gap-[4px] items-end relative shrink-0" data-name="container">
      <div className="bg-white content-stretch flex items-start pb-[8px] pt-[9px] px-[10px] relative rounded-[13.5px] shrink-0" data-name="defaultBaloon">
        <div className="shrink-0 size-[0.001px]" data-name="tail" />
        <p className="font-['Pretendard:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#282a2b] text-[15px]">우리 사이 이거박애 안됫니...</p>
      </div>
      <TimeAndRead6 />
    </div>
  );
}

function Container12() {
  return (
    <div className="content-stretch flex flex-col gap-[5px] items-start relative shrink-0" data-name="container">
      <Container13 />
    </div>
  );
}

function ShowYn8() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="#showYN">
      <div className="content-stretch flex gap-[7px] items-start relative shrink-0 w-[395px]" data-name="#msgLine">
        <div className="opacity-0 relative shrink-0 size-[34px]" data-name="#chatBubble">
          <div className="absolute inset-0 pointer-events-none rounded-[13px]" data-name="#profilePic">
            <img alt="" className="absolute inset-0 max-w-none object-cover rounded-[13px] size-full" src={imgProfilePic} />
            <div aria-hidden="true" className="absolute border-[0.4px] border-[rgba(0,0,0,0.2)] border-solid inset-0 rounded-[13px]" />
          </div>
        </div>
        <Container12 />
      </div>
    </div>
  );
}

function TimeAndRead7() {
  return (
    <div className="content-stretch flex flex-col gap-[0.5px] items-start justify-center relative shrink-0" data-name="timeAndRead">
      <div className="content-stretch flex items-start justify-center pl-px shrink-0" data-name="readCount" />
      <div className="content-stretch flex items-end justify-center relative shrink-0" data-name="time">
        <div className="flex flex-col font-['Pretendard:Light',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[10px] text-[rgba(0,0,0,0.5)] text-right tracking-[0.5px] whitespace-nowrap">
          <p className="leading-[normal]">01:12</p>
        </div>
      </div>
    </div>
  );
}

function Container15() {
  return (
    <div className="content-stretch flex gap-[4px] items-end relative shrink-0" data-name="container">
      <div className="bg-white content-stretch flex items-start pb-[8px] pt-[9px] px-[10px] relative rounded-[13.5px] shrink-0" data-name="defaultBaloon">
        <div className="relative shrink-0 size-[0.001px]" data-name="tail">
          <div className="absolute flex h-[12.173px] items-center justify-center right-[5.3px] top-[-7.7px] w-[7.769px]">
            <div className="-scale-y-100 flex-none rotate-180">
              <div className="h-[12.173px] relative w-[7.769px]" data-name="#tail">
                <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 7.76853 12.173">
                  <path d={svgPaths.p2d77d780} fill="var(--fill-0, white)" id="#tail" />
                </svg>
              </div>
            </div>
          </div>
        </div>
        <p className="font-['Pretendard:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#282a2b] text-[15px]">보고십어..</p>
      </div>
      <TimeAndRead7 />
    </div>
  );
}

function Container14() {
  return (
    <div className="content-stretch flex flex-col gap-[5px] items-start relative shrink-0" data-name="container">
      <div className="content-stretch flex items-start relative shrink-0" data-name="kt/msgName">
        <div className="flex flex-col font-['Pretendard:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[12px] text-[rgba(0,0,0,0.5)] whitespace-nowrap">
          <p className="leading-[normal]">강아지 아기</p>
        </div>
      </div>
      <Container15 />
    </div>
  );
}

function ShowYn9() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="#showYN">
      <div className="content-stretch flex gap-[7px] items-start pt-[7px] relative shrink-0 w-[395px]" data-name="#msgLine">
        <div className="relative shrink-0 size-[34px]" data-name="#chatBubble">
          <div className="absolute inset-0 pointer-events-none rounded-[13px]" data-name="#profilePic">
            <img alt="" className="absolute inset-0 max-w-none object-cover rounded-[13px] size-full" src={imgProfilePic} />
            <div aria-hidden="true" className="absolute border-[0.4px] border-[rgba(0,0,0,0.2)] border-solid inset-0 rounded-[13px]" />
          </div>
        </div>
        <Container14 />
      </div>
    </div>
  );
}

function TimeAndRead8() {
  return (
    <div className="content-stretch flex flex-col gap-[0.5px] items-end justify-center relative shrink-0" data-name="timeAndRead">
      <div className="content-stretch flex items-start justify-center pl-px relative shrink-0" data-name="readCount">
        <div className="flex flex-col font-['Pretendard:Medium',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#fbea58] text-[11px] tracking-[0.4px] whitespace-nowrap">
          <p className="leading-[normal]">1</p>
        </div>
      </div>
      <div className="content-stretch flex items-end justify-center relative shrink-0" data-name="time">
        <div className="flex flex-col font-['Pretendard:Light',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[10px] text-[rgba(0,0,0,0.5)] text-right tracking-[0.5px] whitespace-nowrap">
          <p className="leading-[normal]">02:26</p>
        </div>
      </div>
    </div>
  );
}

function Container17() {
  return (
    <div className="content-stretch flex gap-[4px] items-end relative shrink-0" data-name="container">
      <TimeAndRead8 />
      <div className="bg-[#fae64c] content-stretch flex items-start justify-end pb-[8px] pl-[12px] pr-[10px] pt-[9px] relative rounded-[13.5px] shrink-0" data-name="defaultBaloon">
        <p className="font-['Pretendard:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#282a2b] text-[15px]">쉿 데이트중</p>
        <div className="relative shrink-0 size-[0.001px]" data-name="tail">
          <div className="absolute h-[12.173px] right-[-13.07px] top-[-7.7px] w-[7.769px]" data-name="#tail">
            <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 7.76853 12.173">
              <path d={svgPaths.p2d77d780} fill="var(--fill-0, #FAE64C)" id="#tail" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}

function Container16() {
  return (
    <div className="content-stretch flex flex-col gap-[5px] items-end relative shrink-0" data-name="container">
      <Container17 />
    </div>
  );
}

function ShowYn10() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="#showYN">
      <div className="content-stretch flex gap-[7px] items-start justify-end pt-[7px] relative shrink-0 w-[395px]" data-name="#msgLine">
        <Container16 />
      </div>
    </div>
  );
}

function Messages() {
  return (
    <div className="content-stretch flex flex-col gap-[7px] items-start relative shrink-0" data-name="//Messages">
      <ShowYn />
      <ShowYn1 />
      <ShowYn2 />
      <ShowYn3 />
      <ShowYn4 />
      <ShowYn5 />
      <ShowYn6 />
      <ShowYn7 />
      <ShowYn8 />
      <ShowYn9 />
      <ShowYn10 />
    </div>
  );
}

function MsgPosY() {
  return (
    <div className="-translate-x-1/2 absolute bottom-[191px] content-stretch flex flex-col items-start justify-end left-1/2 pl-[10px] pr-[9px]" data-name="#msgPosY">
      <Messages />
    </div>
  );
}

function Frame() {
  return (
    <div className="h-[36px] relative shrink-0 w-[16px]">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 36">
        <g id="Frame 12">
          <path d={svgPaths.p263713f0} fill="var(--fill-0, #282A2B)" id="Union" />
        </g>
      </svg>
    </div>
  );
}

function Frame3() {
  return (
    <div className="absolute content-stretch flex gap-px items-center left-[19px] top-[5px]">
      <Frame />
      <p className="font-['Pretendard:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[17px] text-black">2</p>
    </div>
  );
}

function Frame1() {
  return (
    <div className="-translate-y-1/2 absolute right-[14.19px] size-[36px] top-1/2">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 36 36">
        <g id="Frame 13">
          <path d={svgPaths.p3db07c80} fill="var(--fill-0, #282A2B)" id="Union" />
        </g>
      </svg>
    </div>
  );
}

function Frame2() {
  return (
    <div className="-translate-y-1/2 absolute right-[54.19px] size-[36px] top-1/2">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 36 36">
        <g id="Frame 14">
          <path d={svgPaths.p2ca47500} fill="var(--fill-0, #282A2B)" id="Union" />
        </g>
      </svg>
    </div>
  );
}

function Upper() {
  return (
    <div className="content-stretch flex items-center justify-center relative shrink-0" data-name="upper">
      <p className="font-['Pretendard:Medium',sans-serif] leading-[normal] not-italic relative shrink-0 text-[18px] text-black">강아지 아기</p>
    </div>
  );
}

function TopBar() {
  return (
    <div className="absolute h-[46px] left-0 overflow-clip top-[42px] w-[414px]" data-name="topBar">
      <Frame3 />
      <Frame1 />
      <Frame2 />
      <div className="-translate-x-1/2 -translate-y-1/2 absolute content-stretch flex flex-col items-center justify-center left-[calc(50%-8px)] pb-px pt-[2px] top-1/2" data-name="#title">
        <Upper />
      </div>
    </div>
  );
}

function Left() {
  return (
    <div className="-translate-y-1/2 absolute content-stretch flex items-center justify-center left-[31px] top-[calc(50%+1.5px)]" data-name="left">
      <div className="h-[19px] relative shrink-0 w-[42px]" data-name="#timeNow">
        <p className="-translate-x-1/2 absolute font-['Pretendard:Medium',sans-serif] leading-[normal] left-1/2 not-italic text-[16px] text-black text-center top-[calc(50%-9.5px)]">02:31</p>
      </div>
    </div>
  );
}

function Battery() {
  return (
    <div className="h-[12.381px] relative shrink-0 w-[26.381px]" data-name="#battery">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 26.3813 12.381">
        <g id="#battery">
          <path d={svgPaths.p1080200} fill="var(--fill-0, black)" fillOpacity="0.35" id="Subtract" />
          <rect fill="var(--fill-0, black)" height="8.43191" id="#batteryLeft #batteryStatus" rx="1.7" width="6.8" x="1.95654" y="2.02185" />
          <path d={svgPaths.p2bef67f1} fill="var(--fill-0, black)" fillOpacity="0.45" id="Intersect" />
        </g>
      </svg>
    </div>
  );
}

function Right() {
  return (
    <div className="-translate-y-1/2 absolute content-stretch flex gap-[6.4px] items-center justify-center right-[21.23px] top-[calc(50%+1.46px)]" data-name="right">
      <div className="h-[11.659px] relative shrink-0 w-[18.317px]" data-name="#cellularSignal">
        <div className="absolute bg-black h-[4.328px] left-0 rounded-[1px] top-[7.33px] w-[3.332px]" />
        <div className="absolute bg-black h-[6.321px] left-[4.97px] rounded-[1px] top-[5.34px] w-[3.332px]" />
        <div className="absolute bg-[rgba(0,0,0,0.2)] h-[8.987px] left-[10.01px] rounded-[1px] top-[2.67px] w-[3.332px]" />
        <div className="absolute bg-[rgba(0,0,0,0.2)] h-[11.659px] left-[14.98px] rounded-[1px] top-0 w-[3.332px]" />
      </div>
      <div className="h-[12.131px] relative shrink-0 w-[16.276px]" data-name="#wifiSignal">
        <div className="absolute h-[3.912px] left-[5.62px] top-[8.22px] w-[5.045px]" data-name="Intersect">
          <div className="absolute inset-[0_3.25%_5.98%_3.25%]">
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 4.71674 3.67854">
              <path d={svgPaths.p393e1220} fill="var(--fill-0, black)" id="Intersect" />
            </svg>
          </div>
        </div>
        <div className="absolute h-[4.264px] left-[2.8px] top-[4.11px] w-[10.668px]" data-name="Intersect">
          <div className="absolute inset-[0_1.75%_5.68%_1.75%]">
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 10.2942 4.02168">
              <path d={svgPaths.p2ed51600} fill="var(--fill-0, black)" id="Intersect" />
            </svg>
          </div>
        </div>
        <div className="absolute h-[5.286px] left-0 top-0 w-[16.276px]" data-name="Intersect">
          <div className="absolute inset-[0_1.19%_4.25%_1.19%]">
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 15.8883 5.061">
              <path d={svgPaths.p7e4af0} fill="var(--fill-0, black)" id="Intersect" />
            </svg>
          </div>
        </div>
      </div>
      <Battery />
    </div>
  );
}

function StatusBar() {
  return (
    <div className="absolute h-[42px] left-0 overflow-clip top-0 w-[414px]" data-name="statusBar">
      <Left />
      <Right />
    </div>
  );
}

function NavBar() {
  return (
    <div className="absolute bg-[rgba(175,192,207,0.96)] h-[88px] left-[0.19px] overflow-clip top-0 w-[414px]" data-name="#navBar">
      <TopBar />
      <StatusBar />
    </div>
  );
}

function Wrap() {
  return (
    <div className="absolute bg-white inset-[8px_4px_8px_362px] overflow-clip rounded-[19px] shadow-[0px_1px_2px_0px_rgba(0,0,0,0.25)]" data-name="wrap">
      <div className="-translate-y-1/2 absolute flex flex-col font-['Pretendard:Regular',sans-serif] h-px justify-center leading-[normal] left-[10.56px] not-italic right-[26.44px] text-[15px] top-[calc(50%-17.5px)] whitespace-pre-wrap">
        <p className="mb-0">공지사항입니다. 몇 자 까지 가능한지는 모르지만 이쯤</p>
        <p>에서 Alt Enter...</p>
      </div>
      <div className="-translate-y-1/2 absolute h-[15.591px] left-[10.18px] top-1/2 w-[17.638px]" data-name="noticeIcon">
        <div className="absolute inset-[-2.87%_-3.4%_-3.85%_-3.4%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18.8378 16.6387">
            <path d={svgPaths.p217d8b00} id="noticeIcon" stroke="var(--stroke-0, #191919)" strokeWidth="1.2" />
          </svg>
        </div>
      </div>
      <div className="-translate-y-1/2 absolute h-[7.898px] right-[12.55px] top-[calc(50%+0.95px)] w-[14.446px]" data-name="more">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 32 32">
          <g id="more" />
        </svg>
      </div>
    </div>
  );
}

function InputBoard() {
  return (
    <div className="absolute bg-white h-[78px] left-0 overflow-clip top-[818px] w-[414px]" data-name="inputBoard">
      <div className="absolute bg-black h-[5px] left-[133px] rounded-[3px] top-[65px] w-[148px]" data-name="homeBar" />
      <div className="absolute bg-[#f8f8f8] border border-[#dedede] border-solid h-[36px] left-[52px] overflow-clip rounded-[17px] top-[4px] w-[350px]" data-name="#input">
        <div className="absolute left-[280.52px] size-[21.419px] top-[6.32px]" data-name="emoji">
          <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 21.4189 21.4189">
            <path d={svgPaths.p24586700} fill="var(--fill-0, #90949B)" id="emoji" />
          </svg>
        </div>
        <div className="absolute h-[16.006px] left-[322.31px] top-[9.02px] w-[13.86px]" data-name="sharp">
          <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 13.8604 16.0059">
            <path d={svgPaths.p17e69200} fill="var(--fill-0, #90949B)" id="sharp" />
          </svg>
        </div>
      </div>
      <div className="absolute h-[22.848px] left-[14.54px] top-[10.58px] w-[22.919px]" data-name="media">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 22.9189 22.8477">
          <path d={svgPaths.p78ab900} fill="var(--fill-0, #90949B)" id="media" />
        </svg>
      </div>
    </div>
  );
}

export default function ChatRoom() {
  return (
    <div className="bg-[#afc0cf] relative size-full" data-name="#chat //Room">
      <MsgPosY />
      <NavBar />
      <div className="-translate-x-1/2 absolute h-[54px] left-1/2 top-[88px] w-[404px]" data-name="#notice">
        <Wrap />
      </div>
      <InputBoard />
    </div>
  );
}