import { useEffect, useState, useRef } from "react";
function Timer() {
  const [minutes, setMinutes] = useState(5),
    [left, set] = useState(300),
    [end, start] = useState(0);
  useEffect(() => {
    if (!end) return;
    const id = setInterval(() => {
      const n = Math.max(0, Math.ceil((end - Date.now()) / 1000));
      set(n);
      if (!n) start(0);
    }, 200);
    return () => clearInterval(id);
  }, [end]);
  return (
    <>
      <output>
        {left
          ? [Math.floor(left / 60), left % 60]
              .map((v) => String(v).padStart(2, "0"))
              .join(":")
          : "시간 끝!"}
      </output>
      <label>
        설정 시간 (분){" "}
        <input
          type="number"
          min="1"
          max="999"
          value={minutes || ""}
          onChange={(e) => {
            let m = Math.min(999, Math.max(0, Math.floor(+e.target.value)));
            setMinutes(m);
            set(m * 60);
            start(0);
          }}
        />
      </label>
      <div>
        <button
          disabled={!left}
          onClick={() => start(end ? 0 : Date.now() + left * 1000)}
        >
          {end ? "일시정지" : "시작"}
        </button>
        <button
          onClick={() => {
            start(0);
            set(minutes * 60);
          }}
        >
          초기화
        </button>
      </div>
      <small>창을 닫으면 타이머가 초기화돼요.</small>
    </>
  );
}
function Pick() {
  const [names, set] = useState(""),
    [picked, pick] = useState("");
  const list = names
    .split(/[,\n]/)
    .map((n) => n.trim())
    .filter(Boolean);
  return (
    <>
      <textarea
        aria-label="후보 목록"
        placeholder="이름을 쉼표나 줄바꿈으로 구분해 주세요"
        value={names}
        onChange={(e) => {
          set(e.target.value);
          pick("");
        }}
      />
      <output>{picked}</output>
      <button
        disabled={!list.length}
        onClick={() => pick(list[Math.floor(Math.random() * list.length)])}
      >
        뽑기
      </button>
    </>
  );
}
function Memo() {
  const [note, set] = useState(localStorage.getItem("memo") || "");
  return (
    <>
      <textarea
        placeholder="여기에 적어 보세요"
        aria-label="메모"
        value={note}
        onChange={(e) => {
          set(e.target.value);
          localStorage.setItem("memo", e.target.value);
        }}
      />
      이 브라우저에 자동 저장돼요.
    </>
  );
}
function Quiz() {
  const number = () => Math.floor(Math.random() * 9) + 1;
  const [a, A] = useState(number),
    [b, B] = useState(number),
    [msg, M] = useState("");
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        const f = e.currentTarget;
        if (+f.answer.value === a * b) {
          M("정답이에요! 다음 문제도 풀어봐요.");
          A(number());
          B(number());
          f.reset();
        } else M("다시 생각해 볼까요?");
        f.answer.focus();
      }}
    >
      <output>
        {a} × {b} = ?
      </output>
      <input aria-label="정답" name="answer" required type="number" />
      <button>확인</button>
      <p>{msg}</p>
    </form>
  );
}
function Memory() {
  const shuffle = () => {
    const cards = Array.from("🍓🍋🍇🥝🍓🍋🍇🥝");
    for (let i = 7; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [cards[i], cards[j]] = [cards[j], cards[i]];
    }
    return cards;
  };
  const [deck, deal] = useState(shuffle),
    [seen, set] = useState<number[]>([]),
    [first, flip] = useState(-1),
    [wrong, miss] = useState(-1);
  useEffect(() => {
    if (wrong < 0) return;
    const id = setTimeout(() => {
      miss(-1);
      flip(-1);
    }, 800);
    return () => clearTimeout(id);
  }, [wrong]);
  return (
    <>
      <div className="deck">
        {deck.map((v, i) => (
          <button
            key={i}
            disabled={wrong >= 0 || seen.includes(i) || first === i}
            onClick={() => {
              if (first < 0) flip(i);
              else if (deck[first] === v) {
                set([...seen, i, first]);
                flip(-1);
              } else miss(i);
            }}
          >
            {seen.includes(i) || first === i || wrong === i ? v : "?"}
          </button>
        ))}
      </div>
      {seen.length === 8 && "모두 맞혔어요!"}
      <button
        onClick={() => {
          deal(shuffle());
          set([]);
          flip(-1);
          miss(-1);
        }}
      >
        다시 섞기
      </button>
    </>
  );
}
function Draw() {
  const ref = useRef<HTMLCanvasElement>(null),
    [color, set] = useState("#363850");
  return (
    <>
      <canvas
        width="800"
        height="500"
        ref={ref}
        onPointerDown={(e) => {
          const c = e.currentTarget;
          c.setPointerCapture(e.pointerId);
          const ctx = c.getContext("2d")!;
          ctx.beginPath();
          ctx.strokeStyle = color;
          ctx.lineWidth = 9;
          ctx.lineCap = "round";
          ctx.moveTo(
            (e.nativeEvent.offsetX * 800) / c.clientWidth,
            (e.nativeEvent.offsetY * 500) / c.clientHeight,
          );
        }}
        onPointerMove={(e) => {
          const c = e.currentTarget;
          if (!c.hasPointerCapture(e.pointerId)) return;
          const ctx = c.getContext("2d")!;
          ctx.lineTo(
            (e.nativeEvent.offsetX * 800) / c.clientWidth,
            (e.nativeEvent.offsetY * 500) / c.clientHeight,
          );
          ctx.stroke();
        }}
      />
      <label>
        색상{" "}
        <input
          type="color"
          value={color}
          onChange={(e) => set(e.target.value)}
        />
      </label>
      <button
        onClick={() => ref.current!.getContext("2d")!.clearRect(0, 0, 800, 500)}
      >
        모두 지우기
      </button>
      <small>창을 닫으면 그림이 사라져요.</small>
    </>
  );
}
function Calc() {
  const [a, A] = useState(""),
    [b, B] = useState(""),
    [op, O] = useState("+");
  const x = +a,
    y = +b;
  return (
    <>
      <div className="calc">
        <input
          aria-label="첫 번째 수"
          type="number"
          value={a}
          onChange={(e) => A(e.target.value)}
        />
        <select
          aria-label="연산"
          value={op}
          onChange={(e) => O(e.target.value)}
        >
          {["+", "−", "×", "÷"].map((c) => (
            <option key={c}>{c}</option>
          ))}
        </select>
        <input
          aria-label="두 번째 수"
          type="number"
          value={b}
          onChange={(e) => B(e.target.value)}
        />
      </div>
      <output>
        {a && b
          ? op === "÷" && !y
            ? "0으로 나눌 수 없어요"
            : Number(
                (op === "+"
                  ? x + y
                  : op === "−"
                    ? x - y
                    : op === "×"
                      ? x * y
                      : x / y
                ).toPrecision(12),
              )
          : "?"}
      </output>
    </>
  );
}
function Fortune() {
  const messages = [
    "먼저 건넨 인사가 기분 좋은 대화로 이어질 거예요.",
    "작은 도전이 큰 자신감을 줄 거예요.",
    "뜻밖의 반가운 소식이 찾아와요.",
    "잠깐 산책하면 좋은 생각이 떠오를 거예요.",
    "친구와 웃을 일이 생길 거예요.",
  ];
  const [show, set] = useState(false);
  return show ? (
    <p>
      {
        messages[
          Math.floor(
            (Date.now() - new Date().getTimezoneOffset() * 60000) / 86400000,
          ) % messages.length
        ]
      }
    </p>
  ) : (
    <button onClick={() => set(true)}>오늘의 운세 보기</button>
  );
}
export const apps = [
  {
    title: "집중 타이머",
    desc: "시간을 정하고 집중해요",
    cat: "도구",
    view: Timer,
  },
  {
    title: "랜덤 뽑기",
    desc: "두근두근, 누가 뽑힐까요?",
    cat: "놀이",
    view: Pick,
  },
  {
    title: "간단 메모",
    desc: "떠오른 생각을 적어봐요",
    cat: "기록",
    view: Memo,
  },
  {
    title: "구구단 퀴즈",
    desc: "퀴즈로 구구단을 익혀요",
    cat: "학습",
    view: Quiz,
  },
  {
    title: "짝 맞추기",
    desc: "같은 그림을 찾아봐요",
    cat: "놀이",
    view: Memory,
  },
  { title: "낙서장", desc: "마음껏 그림을 그려요", cat: "기록", view: Draw },
  {
    title: "계산기",
    desc: "간단한 계산을 빠르게 해요",
    cat: "도구",
    view: Calc,
  },
  {
    title: "오늘의 운세",
    desc: "오늘의 행운을 확인해요",
    cat: "놀이",
    view: Fortune,
  },
];
