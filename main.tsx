import { createRoot } from "react-dom/client";
import { useState, useEffect, useRef } from "react";
import {
  Search,
  Maximize,
  Minimize,
  Star,
  LayoutGrid,
  List,
  BookOpen,
  Gamepad2,
  Wrench,
  NotebookPen,
  X,
  Shapes,
} from "lucide-react";
import "@fontsource-variable/noto-sans-kr";
import "@fontsource/jua";
import "./style.css";
import { apps } from "./Apps";
import { Art } from "./Art";
const filters = ["전체", "즐겨찾기", "학습", "놀이", "도구", "기록"];
const icons = [Shapes, Star, BookOpen, Gamepad2, Wrench, NotebookPen];
function Home() {
  const [q, search] = useState(""),
    [filter, select] = useState("전체"),
    [list, mode] = useState(false),
    [fav, save] = useState<string[]>(
      JSON.parse(localStorage.getItem("stars") || "[]"),
    ),
    [id, open] = useState(-1),
    [full, setFull] = useState(false);
  const modal = useRef<HTMLDialogElement>(null);
  const active = apps[id];
  useEffect(() => {
    const sync = () => setFull(!!document.fullscreenElement);
    document.addEventListener("fullscreenchange", sync);
    return () => document.removeEventListener("fullscreenchange", sync);
  }, []);
  const visible = apps.filter(
    (a) =>
      (filter === "전체" ||
        filter === a.cat ||
        (filter === "즐겨찾기" && fav.includes(a.title))) &&
      (a.title + a.desc + a.cat)
        .replaceAll(" ", "")
        .includes(q.replaceAll(" ", "")),
  );
  return (
    <>
      <header>
        <nav>
          <a href="./">
            <img src="./flower.svg" alt="" />
            모아모아
          </a>
          <label className="search">
            <Search />
            <input
              aria-label="앱 검색"
              placeholder="앱 검색하기"
              value={q}
              onChange={(e) => search(e.target.value)}
            />
            {q && (
              <button aria-label="검색어 지우기" onClick={() => search("")}>
                <X />
              </button>
            )}
          </label>
          {document.fullscreenEnabled && (
            <button
              className="full"
              title={full ? "전체 화면 종료" : "전체 화면"}
              onClick={() =>
                full
                  ? document.exitFullscreen()
                  : document.documentElement.requestFullscreen()
              }
            >
              {full ? <Minimize /> : <Maximize />}
            </button>
          )}
        </nav>
      </header>
      <main>
        <section className="hero">
          <div>
            <h1>
              오늘은 뭘 해볼까?
              <svg viewBox="0 0 40 40" aria-hidden="true">
                <path
                  fill="#ffbe32"
                  stroke="white"
                  strokeWidth="1.5"
                  d="M14 5Q16 19 27 22 16 24 14 38 12 24 1 22 12 19 14 5M30 0Q32 8 39 10 32 11 30 20 28 11 21 10 28 8 30 0"
                />
              </svg>
            </h1>
            <p>필요한 웹앱을 한곳에 모아봤어요!</p>
          </div>
          <img src="./meadow.svg" alt="" />
        </section>
        <div className="toolbar">
          <div className="filters">
            {filters.map((f, i) => {
              const Icon = icons[i];
              return (
                <button
                  key={f}
                  aria-pressed={filter === f}
                  onClick={() => select(f)}
                >
                  <Icon />
                  {f}
                </button>
              );
            })}
          </div>
          <div className="modes">
            {[LayoutGrid, List].map((Icon, i) => (
              <button
                key={i}
                aria-pressed={list === !!i}
                aria-label={i ? "목록 보기" : "격자 보기"}
                onClick={() => mode(!!i)}
              >
                <Icon />
              </button>
            ))}
          </div>
        </div>
        <div className={list ? "grid list" : "grid"}>
          {visible.map((a) => {
            const i = apps.indexOf(a),
              star = fav.includes(a.title);
            return (
              <article key={a.title} data-cat={a.cat}>
                <button
                  className="launch"
                  onClick={() => {
                    open(i);
                    modal.current?.showModal();
                  }}
                >
                  <span>{a.cat}</span>
                  <Art i={i} />
                  <div>
                    <strong>{a.title}</strong>
                    <small>{a.desc}</small>
                  </div>
                </button>
                <button
                  className="star"
                  aria-label={a.title + " 즐겨찾기"}
                  aria-pressed={star}
                  onClick={() => {
                    const next = star
                      ? fav.filter((t) => t !== a.title)
                      : [...fav, a.title];
                    save(next);
                    localStorage.setItem("stars", JSON.stringify(next));
                  }}
                >
                  <Star fill={star ? "#ffcf41" : "none"} />
                </button>
              </article>
            );
          })}
        </div>
        {!visible.length && (
          <section className="empty">
            <p>
              {q
                ? "검색 결과가 없어요."
                : "별을 눌러 즐겨찾기를 추가해 보세요."}
            </p>
            <button
              onClick={() => {
                search("");
                select("전체");
              }}
            >
              전체 앱 보기
            </button>
          </section>
        )}
      </main>
      <dialog aria-labelledby="app" ref={modal} onClose={() => open(-1)}>
        <button
          className="close"
          aria-label="닫기"
          onClick={() => modal.current?.close()}
        >
          <X />
        </button>
        {active && (
          <>
            <h2 id="app">{active.title}</h2>
            <div className="tool">
              <active.view />
            </div>
          </>
        )}
      </dialog>
    </>
  );
}
createRoot(document.getElementById("root")!).render(<Home />);
