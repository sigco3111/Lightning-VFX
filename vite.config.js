import glsl from "vite-plugin-glsl";

// GitHub Pages 서브경로(`/Lightning-VFX/`) 호스팅을 위해 base를 지정한다.
// 메모리 §"vite base + JS 절대경로 404" 참조 — 단, 이 프로젝트는
// main.js에서 `fetch('/...')`나 `load('/models/...')` 같은 JS 절대경로
// 자원이 없으므로 base만 잡으면 된다.
export default {
  base: "/Lightning-VFX/",
  plugins: [glsl()],
};
