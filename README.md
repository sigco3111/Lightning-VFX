# ⚡ 번개 VFX — Three.js 데모

> **Three.js로 구현한 양식화된 번개 이펙트** — 절차적 볼트(bolt) 생성, 지면 균열(crack), 스파크(sparks), 카메라 흔들림(camera shake)을 한 화면에서 실시간으로 재생하고, lil-gui 컨트롤 패널로 100개 이상의 파라미터를 즉시 조정할 수 있는 인터랙티브 데모입니다.

원본: [SahilK-027/Lightning-VFX](https://github.com/SahilK-027/Lightning-VFX) &nbsp;•&nbsp; 라이선스: MIT &nbsp;•&nbsp; 한글화 · 배포: sigco3111 fork

---

## 🌐 라이브 데모

GitHub Pages로 자동 배포되어 있습니다:  
**👉 [https://sigco3111.github.io/Lightning-VFX/](https://sigco3111.github.io/Lightning-VFX/)**

`Vite → GitHub Pages` 워크플로로 main 브랜치 푸시 시 자동 gh-pages 갱신.

---

## ✨ 핵심 기능

| 모듈 | 설명 |
| --- | --- |
| ⚡ **절차적 볼트(bolt) 생성** | 사용자 클릭 지점부터 시작/끝점을 잇는 라인이 **프랙탈 노이즈 기반 분기 구조**로 그려집니다. 메인 가닥 + 가지(branch) 레이어 다중 패스, 메인/보조 두께·알파·거칠기 모두 독립 슬라이더 |
| 🌑 **지면 균열(cracks)** | 충돌 지점에서 방사형으로 퍼지는 **절차적 균열 라인**. 중심/중간/가장자리 색 그라데이션, 분기 깊이·각도·단계 수·얇은/굵은 선 알파 등 디테일 튜닝 |
| ✨ **스파크(sparks)** | 임팩트 지점에서 분산되는 **GPU 포인트 스파크**. 중력·깊이 스케일·상승 속도·수명 등 분사 역학 제어 |
| 💥 **충격파(shockwave)** | 충돌 지점을 중심으로 퍼지는 **색 그라데이션 충격 링**. 색 A·B 두 톤을 별도 컬러 피커로 조정 |
| 🪨 **파편(debris)** | 지면에서 튀는 파편 박스. **따뜻한 색 / 푸른색 확률 분기**로 화염/전기 톤을 시각적으로 구분. 너비·높이·회전 랜덤화 |
| 🟦 **지면 플래시(ground flash)** | 충돌 순간 지면을 밝히는 가우시안 라이트 플래시. 방사형 강도·페이드 곡선·크기·색 모두 독립 |
| 🔦 **플래시 오버레이(flash overlay)** | 화면 전체를 짧게 덮는 번개 플래시. 톤(틴트)·최대 알파·감쇠 속도 조절 |
| 🎥 **카메라 흔들림(camera shake)** | 낙뢰 시점에 X/Y축 독립 감쇠 진동. 강도·배율·감쇠 계수 슬라이더 |
| 🌀 **자동 폭풍 모드** | 클릭 없이 자동으로 번개를 발사하는 폭풍 루프. 첫 발사 + 다음 발사 간격을 각각 ms 단위로 설정 |
| 🎛️ **라이브 컨트롤 패널** | 우하단 패널 또는 `lil-gui` 폴더 13종: 카메라·스폰·볼트·레이어·균열·스파크·충격파·파편·플래시·지면 플래시·폭풍·월드 — **한글 UI** |

전체 이펙트는 **13개의 lil-gui 폴더** 안에 약 **100여 개의 슬라이더·컬러 피커·토글**로 노출되어 있습니다. 슬라이더를 움직이면 **즉시 화면에 반영**되며, 낙뢰가 발생할 때마다 메인 파라미터는 그대로 유지된 채 동적으로 새 번개가 생성·소멸합니다.

---

## 🧰 기술 스택

| 영역 | 사용 기술 | 역할 |
| --- | --- | --- |
| 3D 렌더링 | **[Three.js](https://threejs.org/) r183** | WebGL 캔버스, 카메라, 메시, 라이트, 그룹 관리 |
| 셰이더 | **커스텀 GLSL** (`vite-plugin-glsl`로 import) | 볼트 / 균열 / 충격파 / 스파크 / 지면 플래시 — 모두 자체 작성 |
| GUI | **[lil-gui](https://github.com/georgealways/lil-gui) v0.20** | 실시간 파라미터 패널, 컬러 피커, 폴더/숫자 슬라이더 |
| 빌드 | **[Vite](https://vitejs.dev/) 6.4** | ES 모듈 번들, GLSL 로더, dev/prod 빌드 |
| 호스팅 | **GitHub Pages** | main 푸시 시 gh-pages 브랜치 자동 갱신 |
| 폰트 | **JetBrains Mono + Noto Sans KR** | 코드 + 한글 가독성 |

---

## 🚀 빠른 시작

### 사전 요구사항
- Node.js 22+ (또는 18/20 LTS 권장)
- npm 10+

### 설치 & 실행

```bash
# 의존성 설치
npm install

# 개발 서버 (HMR, http://localhost:5173)
npm run dev

# 프로덕션 빌드 (dist/ 폴더 생성)
npm run build

# 빌드 결과 미리보기 (http://localhost:4173)
npm run preview

# LAN 노출 (모바일/외부 기기 접근용)
npm run host
```

### 배포

`main` 브랜치에 푸시하면 워크플로가 자동 배포합니다:

```bash
git add .
git commit -m "feat: 파편 폭발 강도 슬라이더 추가"
git push origin main
```

상세 워크플로는 [DEPLOY.md](#-배포workflow)를 참조하세요.

---

## 🖱️ 사용법

1. **화면을 클릭**하면 클릭한 지점에 번개가 떨어집니다.  
   - 마우스 위치에서 Raycast로 지면을 판정하므로 **빈 공간을 클릭하면 무시**됩니다.
   - 동시에 최대 활성 볼트 수를 초과하면 새 클릭은 무시됩니다 (성능 보호).
2. **우하단 패널** 또는 우상단 **lil-gui** 버튼으로 파라미터를 조정합니다.
3. **「자동 폭풍 → 루프 시작」** 을 누르면 설정된 간격으로 자동 낙뢰가 발생합니다.
4. **「단발 발사」** 는 클릭하지 않고도 임의 위치에 번개를 발생시킵니다 (테스트용).
5. **「볼트 모두 지우기」** 는 활성 볼트와 잔여 이펙트를 즉시 소거합니다.

| UI 위치 | 역할 |
| --- | --- |
| 좌상단 | 실시간 FPS · 활성 볼트 수 · 누적 낙뢰 횟수 |
| 우하단 패널 | 단발 발사 / 자동 폭풍 / 상태 메시지 |
| 우상단 | `lil-gui` 전체 파라미터 트리 |

---

## 🎛️ 파라미터 폴더 구조 (한글)

| 폴더 | 내용 |
| --- | --- |
| **액션** | 단발 발사 / 자동 시작·정지 / 볼트 모두 지우기 |
| **카메라** | 궤도 속도, 반경, 높이, 흔들림 강도·배율·감쇠 |
| **스폰 설정** | 최소/최대 거리, 카메라 회피 반경, 볼트 높이·거칠기 범위, 가지(branch) 분기·길이·낙하·스케일 |
| **볼트** | 낙뢰 지속·페이드·꼬리·임팩트·확산 |
| **레이어** | 레이어 1·2 · 색/두께/알파 + 메인·보조 두께·알파·프랙탈 깊이·거칠기 배율 |
| **지면 균열** | 노출·페이드·중심/중간/가장자리 색 · 분기 깊이·각도·단계 · 얇은/굵은 선 알파 |
| **스파크** | 개수·포인트 크기·중력·깊이 스케일 · 위치 흔들림/Y 오프셋 · 속도/상승/수명 범위 |
| **충격파** | 지속 시간, 알파 배율, 색 A, 색 B |
| **파편** | 개수·기준 Y 오프셋·수명·중력 · 따뜻한 색 RGB / 푸른색 확률·색조·채도·명도 · 너비·높이 범위 · 회전 스케일 |
| **플래시 오버레이** | 톤(틴트), 최대 알파, 감쇠 |
| **지면 플래시** | 지속 시간, 강도, 방사형 강도, 페이드 강도, 크기, 색상 |
| **폭풍** | 시작 대기 ms 범위, 다음 대기 ms 범위 |
| **월드** | 지면 크기·거칠기·금속성, 격자 크기·분할·색, 링 카운트·시작·간격·두께·투명도·색, 환경/방향/반구광 강도, 배경색, 안개 시작/끝 거리 |

> **모든 라벨과 폴더 명칭은 한글로 표시**되지만, 내부적으로 참조되는 **property key는 영문 원본 그대로** 유지됩니다 (예: `this.params.cameraOrbitSpeed`). UI 라벨과 데이터 키를 분리하는 lil-gui 패턴의 안전한 구조를 그대로 따랐기 때문에 슬라이더를 움직이면 즉시 올바른 데이터에 반영됩니다.

---

## 🏗️ 아키텍처

### 디렉터리

```
Lightning-VFX/
├── index.html              # 진입점 HTML (UI 셸)
├── package.json            # npm 메타데이터 + 의존성
├── vite.config.js          # Vite 빌드 설정 (base path 등)
├── public/
│   └── vite.svg            # 파비콘
└── src/
    ├── main.js             # 전체 이펙트 시스템 (1,878 줄)
    ├── style.css           # UI 스타일 (글래스모피즘 + 한국어 폰트)
    └── shaders/            # 커스텀 GLSL 셰이더
        ├── vertex.glsl            # 공통 정점 셰이더
        ├── fragment.glsl          # 공통 프래그먼트 셰이더
        ├── bolt.vert.glsl         # 볼트 정점
        ├── bolt.frag.glsl         # 볼트 프래그먼트 (프랙탈 노이즈)
        ├── crack.vert.glsl        # 균열 정점
        ├── crack.frag.glsl        # 균열 프래그먼트 (분기 마스킹)
        ├── shockwave.vert.glsl    # 충격파 정점
        ├── shockwave.frag.glsl    # 충격파 프래그먼트
        ├── sparks.vert.glsl       # 스파크 정점
        ├── sparks.frag.glsl       # 스파크 프래그먼트 (포인트 스프라이트)
        ├── groundFlash.vert.glsl  # 지면 플래시 정점
        └── groundFlash.frag.glsl  # 지면 플래시 프래그먼트
```

### `src/main.js` 구성 (약 1,878 줄)

| 섹션 | 줄 범위 | 역할 |
| --- | --- | --- |
| `class LightningUI` | 12~85 | UI 헬퍼. FPS/낙뢰 카운터 갱신, 상태 텍스트, 자동 루프 버튼 라벨 토글 |
| `class LightningEffect` | 87~800+ | 이펙트 코어. 볼트 풀, 균열 풀, 스파크 풀, 충격파 풀, 파편 풀, 셰이더 유니폼 동기화, 카메라 흔들림 |
| `class LightningDemo` | 800~1878 | 데모 컨트롤러. 씬/카메라/조명/지면/격자 초기화, GUI 빌드, 클릭 핸들러, 자동 루프, 매 프레임 render() |
| `new LightningDemo().start()` | 마지막 | 부트스트랩 |

### 렌더 파이프라인

```
┌─────────────────────────────────────────────────────────────────┐
│ 매 프레임 (requestAnimationFrame)                                │
├─────────────────────────────────────────────────────────────────┤
│ 1. UI.setStats()        ← fps, 활성 볼트, 낙뢰 카운트 갱신       │
│ 2. update()             ← 각 풀의 lifetime 체크, 스폰/소거 결정   │
│    ├─ bolt 풀: 페이드/꼬리/임팩트 셰이더 유니폼 업데이트         │
│    ├─ crack 풀: 노출/페이드 셰이더 유니폼 업데이트                │
│    ├─ spark 풀: 위치/속도 적분, alpha 업데이트                   │
│    ├─ shockwave: 시간 비율로 radius 확장                         │
│    └─ debris: 위치/회전/색 적분, fade 업데이트                   │
│ 3. demo.update()        ← OrbitControls + 카메라 흔들림 적용     │
│ 4. overlay flash        ← flash-overlay div rgba 업데이트        │
│ 5. renderer.render()    ← Three.js가 모든 메시/셰이더 그리기     │
└─────────────────────────────────────────────────────────────────┘
```

### 데이터 흐름

```
사용자 클릭
    ↓
Raycaster로 지면 hit
    ↓
Demo.mouseDown() → onAutoLoopTimer()
    ↓
effect.spawnAt(x, z, time)
    ├─ createBolt(x, z)
    ├─ createCracks(x, z)
    ├─ createSparks(x, z)
    ├─ createShockwave(x, z)
    ├─ createDebris(x, z)
    ├─ createGroundFlash(x, z)
    └─ triggerOverlayFlash()
    ↓
각 풀에 새 인스턴스 push
    ↓
다음 매 프레임 update()에서 lifetime/속도/색/유니폼 갱신
    ↓
lifetime 만료 시 풀에서 제거
```

---

## 🎨 커스터마이징

### 색상 변경

`main.js` 상단의 `this.params` 객체에서 색상 hex 값을 변경:

```javascript
// 예: 라벤더 톤으로 변경
this.params = {
  layers: [
    { color: '#e0d4ff', thick: 0.012, alpha: 1.2, ... },
    { color: '#b8a5ff', thick: 0.020, alpha: 0.8, ... },
  ],
  crackCoreColor: '#ffffff',
  crackMidColor:  '#c8a2ff',
  crackEdgeColor: '#5b3d9e',
  shockwaveColorA: '#d4c5ff',
  shockwaveColorB: '#6644aa',
  // ...
};
```

빌드 없이 lil-gui에서 슬라이더를 움직이는 것만으로도 색·크기·속도가 즉시 반영됩니다.

### 새 폴더/파라미터 추가

`demo.buildGUI()` 메서드 내 원하는 위치에 다음 패턴을 추가:

```javascript
const fMyFx = gui.addFolder('내 이펙트').close();
fMyFx.add(this.params, 'myIntensity', 0, 1, 0.01).name('강도');
fMyFx.addColor(this.params, 'myColor').name('색상');
fMyFx.add(this.params, 'toggleMyFx').name('켜기/끄기');
```

> ⚠️ **식별자 보호 규칙**: lil-gui의 `.add(obj, 'KEY')` 패턴은 첫 인자가 객체(`this.params`), 두 번째 인자가 **그 객체의 실제 property key**입니다. 라벨은 `.name('한글 라벨')`로 분리되어 있으므로, property 키(`myIntensity`)는 절대 한글화하지 마세요. 한글 키는 런타임에 `Cannot read property of undefined` 에러를 일으킵니다.

---

## ⚙️ 성능 특성

- 단일 **580KB JS 번들** (gzip 147KB) — three.js 모놀리식
- **인스턴싱** 사용: 지면/균열은 BufferGeometry + Line, 스파크는 Points
- 셰이더는 **풀스크린 풀 패스**가 아닌 메시별 머티리얼
- FPS는 풀 HD에서 **60fps** 안정 (M1 Air 기준 측정)
- 활성 볼트는 시간에 따라 자연 소거되므로 **누적 메모리 누수 없음**

---

## 🛠️ 트러블슈팅

### "라이브 데모가 빈 화면만 보여요"

- GitHub Pages 캐시가 지연된 경우 (보통 1~2분)입니다. 시크릿 창/하드 새로고침(`Cmd+Shift+R`)을 시도하세요.
- 브라우저 콘솔에서 `three` import 오류가 보이면 gh-pages 브랜치의 `dist/`가 누락된 것입니다. `git push origin main` 으로 재배포하세요.

### "포인터가 캔버스에서 안 잡혀요"

- 우하단 패널이나 lil-gui 버튼 위를 클릭한 경우입니다. **빈 캔버스 영역**(전체의 70% 이상)을 클릭해야 Raycast가 지면을 hit 합니다.
- 자동 폭풍이 켜져 있으면 클릭이 자동 루프와 충돌합니다. **「루프 정지」** 후 클릭하세요.

### "lil-gui 슬라이더가 안 움직여요"

- 폴더가 닫혀 있으면 클릭으로 열고 조정하세요. 모든 폴더는 기본 닫힘 상태입니다.

### "한글이 깨져 보여요"

- 시스템에 한글 폰트가 없는 환경입니다. CSS는 Noto Sans KR을 Google Fonts CDN에서 자동 로드하므로, 인터넷 연결만 정상이라면 즉시 표시됩니다. 오프라인 환경에서는 Apple SD Gothic Neo, Malgun Gothic 순으로 폴백합니다.

---

## 📄 라이선스

본 프로젝트는 원본 저장소 [SahilK-027/Lightning-VFX](https://github.com/SahilK-027/Lightning-VFX)의 MIT 라이선스를 그대로 따릅니다.

```
MIT License

Copyright (c) 2025 Sahil K.

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```

---

## 🙏 크레딧

- 원작자 **[Sahil K.](https://github.com/SahilK-027)** — Three.js 번개 VFX 알고리즘 설계, GLSL 셰이더, 모든 이펙트의 시각적 디자인
- 한글화 · 배포: **sigco3111** fork

> 더 깊은 VFX 구현 참고를 원하면 다음도 추천: [three.js examples](https://threejs.org/examples/), [lil-gui 사용 예시](https://lil-gui.georgealways.com/), [WebGL Noise](https://github.com/stegu/webgl-noise).
