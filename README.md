# Theboxer

iPad Air M3의 Safari를 목표로 만든 1인용 카메라 복싱 게임입니다. 전면 카메라 영상에서 자세를 추정하고 파란 장갑 선수를 움직입니다. 붉은 장갑 선수는 AI입니다. 메뉴나 점수 표시 없이 심판의 손짓과 공 소리로 진행됩니다.

[경기 시작](https://michgajgo.github.io/Theboxer/) · [회색 박스 카메라 테스트](https://michgajgo.github.io/Theboxer/gray/) · [배포 브랜치](https://github.com/michgajgo/Theboxer/tree/gh-pages)

**현재 배포본**은 Blender 에셋과 Three.js WebGL 2를 사용합니다. `Unity/`에는 같은 경기를 Unity Humanoid로 그리기 위한 씬과 FBX, C# 코드, 에디터 빌드 도구가 있습니다. Unity 에디터와 Web Build Support가 없는 Linux 클라우드에서 작업해 Unity 컴파일·Avatar 매핑·Unity Web 출력은 검증하지 못했습니다. iPad 실기와 사용자 PC에는 접근하지 못했습니다.

![오버숄더로 본 웹 경기의 가드 장면](docs/match.jpg)

위 이미지는 개발 빌드에 합성 동작을 입력해 촬영한 경기 장면입니다.

## 처음 플레이하기

1. iPad를 가로로 고정하고 주변에서 부딪힐 물건을 치웁니다. 기기나 사람에게 닿지 않도록 가볍게 허공에서만 움직입니다. Safari에서 배포한 HTTPS 주소를 직접 엽니다. 메신저 내부 브라우저와 파일 앱 미리보기는 피하세요.
2. 검은 화면에서 **플레이 → 카메라 연결** 순서로 누르고 카메라를 허용합니다. 실제 영상이 들어오면 얼굴, 어깨, 팔꿈치, 손목, 골반을 화면 안에 둡니다. 다른 사람이 화면에 잡히면 준비를 중단합니다.
3. **앞손만 턱 높이**로 올리고 뒷손은 가슴 높이에 둡니다. 왼손을 올리면 왼손 잽, 오른손을 올리면 오른손 잽입니다. 몸을 약 1초 동안 고정합니다. 첫 보정은 최소 850ms와 7개 프레임을 모두 요구합니다. 미리보기가 사라진 후 심판이 물러나고 공이 울릴 때까지 기다립니다.
4. 상대와의 거리를 조절하고 양손을 턱 옆에 모아 방어합니다. 각 동작 후 손을 중립으로 되돌립니다. 손목이 가려지거나 궤적이 애매하면 공격이 확정되지 않습니다. 골반과 어깨 추적이 끊기거나 탭을 벗어나면 공격, 경기 시계와 카운트를 멈춥니다.
5. 종료 때 심판이 승자 쪽 팔을 올립니다. 무승부 때는 양팔을 함께 듭니다. 기기에서 지원하면 한국어 음성도 나옵니다. 카메라 트랙을 종료한 후 다시 플레이할 수 있습니다. 방향을 바꾸려면 새로 시작하고 반대 손을 올리세요.

| 입력 | 게임 반응 |
|---|---|
| 보정한 앞손 / 반대 손의 뻗기 | 잽 / 스트레이트 |
| 팔이 굽은 상태의 좌우 가로 궤적 | 왼훅 / 오른훅 |
| 두 손을 높게 모음 / 내림 | 가드 / 중립 |
| 좌우 체중 이동 | 각 방향으로 가상 스텝 |
| 카메라에 가까워짐 / 멀어짐 | 전진 / 후진 |
| 무릎까지 보정된 경우 앞발 / 뒷발을 제자리에서 살짝 들기 | 짧은 전진 / 후진 |

카메라가 차단된 경우 Safari의 해당 웹사이트 설정에서 카메라를 허용한 뒤 **다시 연결**을 누릅니다. 연결을 새로 시작하면 앞손도 다시 보정합니다. 추적만 일시적으로 놓친 경우에는 같은 앞손을 유지하며 양손을 몸 가까이에 둡니다. 혼자 화면 중앙에 다시 서면 재개합니다.

## PC에서 실행

빌드 ZIP을 풀어 `index.html`이 있는 폴더에서 다음 명령을 실행하면 설치된 Python만으로 열 수 있습니다. 전체 프로젝트 ZIP에서는 `ShadowRing/dist`가 해당 폴더입니다.

```sh
python3 -m http.server 3000 --bind 127.0.0.1
```

Windows에서 명령 이름이 다르면 `py -m http.server 3000 --bind 127.0.0.1`을 사용합니다. 같은 PC에서 <http://localhost:3000/>을 엽니다. 카메라를 쓰려면 localhost 또는 신뢰된 HTTPS가 필요합니다. PC의 일반 HTTP LAN 주소는 iPad 카메라용으로 쓸 수 없습니다.

다음부터는 프로젝트 루트에서 실행합니다. Node 22 이상과 npm이 필요합니다.

```sh
npm ci
npm test
npm run build
```

| 명령 | 출력 | 용도 |
|---|---|---|
| `npm run gray` | `gray/` | 임시 아바타와 회색 박스로 카메라를 먼저 점검합니다. 색 장갑이 움직이고 가드에서 녹색 빛이 돌며 공격 확정 시 앞으로 나옵니다. |
| `npm run build` | `dist/` | AI 경기와 `gray/` 하위 테스트 경로를 같이 제공합니다. |
| `npm run dev` | `lab/` | 측정과 합성 관절 회귀 검사를 지원하는 별도 빌드입니다. |
| `npm run unity` | `unity-dist/` | 로컬 Unity Web 컴파일이 끝난 뒤 브라우저 입력과 Unity 로더를 결합합니다. |

## GitHub Pages 배포

소스와 원본은 [michgajgo/Theboxer](https://github.com/michgajgo/Theboxer)의 `main`에 있습니다. GitHub **Settings → Pages → Deploy from a branch**에 연결된 브랜치는 `gh-pages`, 경로는 `/ (root)`입니다. `main`에 커밋한 뒤 공개할 때 아래 명령을 실행합니다. Git에서 이 저장소에 쓰기 권한이 있는 계정으로 인증해야 합니다.

```sh
npm ci
node tools/publish.mjs --dry-run
node tools/publish.mjs
```

- 이 명령은 테스트와 웹 빌드를 수행하고 기존 `gh-pages` 브랜치를 임시 폴더에 받아 배포용 파일을 복사합니다. `--dry-run`은 차이만 확인합니다. 일반 실행은 변경이 있으면 커밋 후 해당 브랜치에 푸시합니다. `main` 소스의 커밋과 푸시는 별도입니다. 개발용 입력과 측정 도구는 공개 빌드에서 제외됩니다.
- [Pages 배포 기록](https://github.com/michgajgo/Theboxer/actions)에서 `pages build and deployment`가 성공하면 HTTPS 주소에서 아래 검사를 실행합니다. 첫 번째 인수는 반드시 저장소의 대소문자까지 포함한 경로여야 합니다. Unity Web을 게시한 경우 두 번째 인수로 `unity-dist`를 추가합니다.

```sh
node tools/verify.mjs https://michgajgo.github.io/Theboxer/
```

- 브라우저는 저장소 기준 상대 경로로 모델과 WASM을 요청합니다. 메인 JS와 그래픽 파일 URL에 콘텐츠를 반영한 버전을 붙입니다. 사전 압축한 .br·.gz를 두지 않고 전송 압축을 사용합니다. Unity WebGL 압축은 Disabled로 설정했습니다. 검사 도구는 HTTP 상태, JS와 WASM 및 WebP의 MIME, 압축 해제 후 SHA-256 일치를 확인하고 Content-Encoding을 기록합니다.

## Unity Web으로 빌드

기준 프로젝트는 **Unity 6000.0.38f1** 및 Web Build Support, Built-in Render Pipeline입니다. 버전은 목표값입니다. Unity Hub에서 에디터와 Web Build Support를 설치하고 라이선스를 활성화한 뒤 `Unity/`를 엽니다. 기존 임포트 도중에는 다른 에디터에서 같은 프로젝트를 동시에 열지 마세요.

1. `Assets/Scenes/Ring.unity`가 기본 씬입니다. 카메라, 세 오버헤드 조명, `Ring`의 `RingPresenter`가 있으며 에디터 메뉴 **Shadow Ring → Assemble and validate**가 `Resources/Art`에서 케이지와 세 FBX 모델을 인스턴스화하고 저장합니다. 이 작업은 시작 씬을 다시 열므로 로컬 편집 사항을 먼저 저장하세요.
2. 모델 임포터는 실제 뼈 이름을 Humanoid에 지정합니다. 유효한 Avatar와 인물별 19개 뼈가 모두 확인돼야 빌드가 계속됩니다. 막히면 Console에 표시된 모델의 Rig → Configure를 점검하세요. Unity의 Avatar 자세 보정으로 T 포즈와 축이 달라질 수 있으므로 실제 빌드에서 주먹 방향과 발 위치도 점검해야 합니다.
3. Web 플랫폼으로 전환하고 **Shadow Ring → Web build**를 실행한 뒤 루트에서 `npm run unity`를 실행합니다. 또는 Unity를 닫고 다음처럼 한 번에 실행합니다.

```sh
node tools/unity-build.mjs "/Applications/Unity/Hub/Editor/6000.0.38f1/Unity.app/Contents/MacOS/Unity"
```

Windows에서는 첫 인수를 `"C:\Program Files\Unity\Hub\Editor\6000.0.38f1\Editor\Unity.exe"`로 바꿉니다. `unity-dist/`가 카메라가 연결된 최종 사이트입니다. 기본 Unity 출력 폴더만 단독으로 열면 호스트가 없어 경기가 진행되지 않습니다. Unity 빌드를 사이트 루트에 게시하려면 `node tools/publish.mjs --unity`를 씁니다.

Unity 경로에서 브라우저 쪽이 경기 시계, 입력, AI, 충돌, 채점과 IK를 계속 담당합니다. `src/unity.js`는 각 인물의 골반 좌표와 관절 회전, 순서, 시각, 렌더링 카메라 위치·시선·화각을 `SendMessage`로 보냅니다. 영상이나 원본 관절 배열은 넘기지 않습니다. C#은 Humanoid 뼈에 적용합니다. Three.js와 Unity의 조명·재질 차이 및 모바일 메모리 사용량은 미검증입니다.

## Blender 원본과 에셋

- `Art/ShadowRing.blend`에 세 리그, 캐릭터, 경기장, 카메라, 조명, 패킹한 텍스처 일곱 개와 편집 가능한 액션 28개가 있습니다. 각 리그 선택 후 Dope Sheet → Action Editor에서 해당 리그 이름으로 시작하는 액션을 선택합니다. 24fps로 키가 찍혀 있고 웹에서는 같은 자세 계산을 실시간 보간합니다.
- 각 선수의 12개 동작은 호흡, 가드, 잽, 크로스, 좌우 훅, 네 방향 스텝, 피격, 다운입니다. 심판은 Signal, Break, Count, Verdict를 사용합니다. `Art/motion.mjs`에서 IK를 샘플링하고 `Art/build.py`에서 Blender 액션을 만듭니다. GLB와 FBX에는 T 자세와 스킨을 내보냅니다.
- 1 유닛은 1m입니다. 정팔각형 펜스의 평행한 두 면 사이가 9.144m입니다. 기둥 패드까지 포함한 바깥 경계는 약 9.44m입니다. 공인 복싱 링은 아니며 UFC 로고나 방송 디자인을 사용하지 않았습니다.
- Blender에서 반구 방향으로 정점마다 20개 광선을 쏴 눈가·귀·장갑과 옷 주름의 가림 정도를 저장합니다. 웹에서는 인물별로 스킨 메시를 합쳐 19개의 뼈 행렬로 변형하고 피부·짧은 머리·가죽·천에 광택과 색 번짐을 다르게 적용합니다. 상부 조명의 따뜻한 주광과 차가운 윤곽광, 실시간 장갑 음영, 발·몸통·머리 아래의 부드러운 접촉 그림자를 사용합니다. 반사와 그림자는 모바일용 근사입니다. 실사에 가까운 얼굴 연기나 실제 땀의 유체 시뮬레이션은 포함하지 않습니다.
- 캔버스 직조·마모·봉제·거칠기와 조명 감쇠, 가죽과 옷의 결을 두 개의 RGB WebP에 채널별로 담았습니다. Blender·Unity용 PNG는 별도로 보존했습니다. 발이 착지할 때의 마찰음과 스윙, 가드, 유효타, 공 소리는 Web Audio로 합성합니다.
- 초기 렌더링 픽셀 예산은 177만입니다. 최근 1.25초 동안 프레임 속도가 낮으면 먼저 해상도를 낮추고 부하가 유지되면 미세 재질 처리를 줄입니다. 여유가 돌아오면 미세 재질을 복원하고 최대 205만 픽셀까지 조금씩 높입니다. 카메라 입력과 경기 시계는 렌더 해상도와 독립적입니다.
- 재생성은 필요할 때만 합니다. `python3 -m pip install -r Art/requirements.txt` 후 Blender 4.3.2가 PATH에 있는 상태에서 `node tools/assets.mjs`를 실행합니다. `BLENDER`, `PYTHON` 환경 변수로 경로를 바꿀 수 있습니다. 이 명령은 소스 .blend와 내보낸 에셋을 덮어쓰므로 수동 편집본을 별도로 보관하세요.

## 입력, 경기, 개인정보

- `src/camera.js`는 전면 카메라 640×480, 30fps를 우선 요청합니다. 오디오는 false입니다. 새 영상 프레임을 검사하고 한 번에 추론 한 건만 처리합니다. 이전 추론이 끝날 때까지 들어온 프레임은 버립니다. 워커의 OffscreenCanvas WebGL 2가 없거나 전송이 실패하면 메인 스레드 추론으로 전환합니다.
- 카메라 영상은 해당 브라우저 안에서 MediaPipe에 입력합니다. 영상이나 자세를 저장·업로드하는 코드, 분석 SDK, 계정 기능이 없습니다. 모델과 WASM은 사이트가 직접 제공합니다. 결과 음성은 시스템의 한국어 읽기 기능을 쓰며 로컬 음성을 우선하고, 없으면 기기 기본 엔진 설정을 따릅니다. 음성 합성에는 정해진 경기 문구만 사용합니다.
- `src/pose.js`는 CSS로 미리보기만 좌우 반전합니다. 몸통 크기, 어깨와 팔 길이로 정규화하고 65~310ms 구간에서 손목 깊이 변화, 어깨 회전, 팔꿈치 진행과 굽힘을 함께 봅니다. 한 팔이 가려지면 새 공격을 확정하지 않습니다. 양팔, 얼굴, 골반 등 핵심 추적이 끊기거나 마지막 추론이 오래되면 경기를 멈추고 안정된 자세를 다시 요구합니다. 확정 후 쿨다운과 팔 회수가 필요합니다. 속도와 힘의 물리 측정 기능은 없습니다.
- `src/rig.js`는 양팔과 다리의 2관절 IK, 발을 붙여 두는 구간과 스텝, 체중 이동 및 회전을 계산합니다. `src/match.js`는 최장 1/90초의 세부 단계에서 유효 펀치 구간, 거리와 방향을 확인하고 이전·현재 장갑과 표적 구들의 상대 이동을 검사합니다. 먼저 닿은 가드, 머리, 몸통 또는 낮은 부위가 결과를 결정합니다. 접촉이나 빗나감이 확정되면 그 동작의 소비 표시를 잠급니다.
- `src/ai.js`는 지연된 거리, 확정된 공격 상태, 가드 및 자신의 피격 정보만 받습니다. 추적 랜드마크와 미확정 팔 위치는 전달되지 않습니다. 다른 입력 장치를 연결할 때는 `Match.accept`에 같은 형태의 이벤트를 전달합니다. 온라인 모드는 없습니다.

## ABC 판본과 각색

[ABC 공식 규칙 목록](https://www.abcboxing.com/unified-rules/)에서 연결된 다음 PDF를 확인했습니다. 날짜는 문서에 인쇄된 개정일입니다.

| 문서 | 판본 | 적용 범위 |
|---|---|---|
| [Unified Rules of Boxing](https://www.abcboxing.com/wp-content/uploads/2026/11/Unified-Rules-of-Boxing2552336.5.pdf) | 2026-08-05 개정 | 제1~13조의 시간, 심판, 채점, 다운, 중단, 반칙 원칙 |
| [ABC Boxing Referee Manual](https://www.abcboxing.com/wp-content/uploads/2026/11/ABC-BOXING-REFEREE-MANUAL.pdf) | Rev. 08/2026 | 경기 시작 및 종료, 다운, 카운트, 중단, 경고와 감점, 벨 부근의 타격 |
| [ABC Boxing Judge Manual](https://www.abcboxing.com/wp-content/uploads/2025/10/ABC-BOXING-JUDGE-MANUAL.pdf) | Rev. 06/2024 | 4~7쪽의 유효타, 유효한 공세, 주도권, 방어, 다운 및 감점 |

**적용한 원칙** • 기본 180초, 휴식 60초, 가상 채점위원 3인, 라운드별 10점 필수제와 감점 후 합산, 다수표 판정 또는 무승부입니다. 다운 후 최소 8카운트를 진행합니다. 10까지 일어나지 못하면 KO입니다. 정상 타격 후 심판이 계속 경기할 수 없다고 판단하는 경우 TKO가 됩니다. 다운 중 시간이 다하면 카운트를 계속하고 재개 가능 판정 뒤 종료 공을 울립니다. 스탠딩 8카운트와 3다운 자동 종료는 없습니다.

**게임에서 정한 부분**

- 기본 3라운드는 `src/match.js`의 `settings.rounds`에서 조정합니다. 준비와 중단 동안 공격을 받지 않습니다. 벨 시점의 이견을 줄이기 위해 경기 시간 안에 충돌한 타격만 집계하고 이미 시작된 공격도 종료 후 맞으면 무효입니다. 실제 매뉴얼은 벨과 동시에 진행 중이던 동작을 심판이 판단할 여지를 둡니다.
- 채점 기준을 서로 다른 세 가중치로 근사합니다. 명확한 우세와 다운 차이로 10–9, 10–8, 10–7 이하를 만들고 완전 동률은 10–10입니다. 체력·회복, 다운 시각과 기립 및 중단은 누적 피격과 단기 피격량으로 정합니다. 실제 의학적 판단이나 ABC 공식 채점 공식이 아닙니다.
- 낮은 타격은 실제 낮은 부위 충돌 때만 경고하고 반복 시 1점씩 감점합니다. 고의 부상 2점 감점과 즉시 실격은 규칙 함수에서 지원하나 카메라로 고의성을 자동 판단하지 않습니다. 회복 시간은 2.4초로 단순화했습니다. 공식 최대 5분 회복, 과실 부상 및 지연성 부상에 따른 4라운드 기준의 무판정·기술 판정·기술 무승부, 동시 다운, 마우스피스, 의사 검사와 항의 절차는 구현하지 않았습니다.
- 케이지 경계를 넘어갈 수 없도록 위치를 제한해 링 밖 이탈과 20초 카운트를 제외했습니다. 다운 시 상대가 물러나며 중립 코너 위반에 따른 카운트 보류는 없습니다. 실제 규정 전체를 재현한 공인 시뮬레이터가 아닙니다.

## 검증 기록

| 항목 | 확인한 범위 |
|---|---|
| Linux 클라우드 | Blender 4.3.2, Node 24.22.3, Python 3.12.14, Three.js 0.174.0, esbuild 0.25.9, MediaPipe Tasks Vision 0.10.22-rc.20250304, Lite float16 v1 |
| `npm test` | 27개 통과. 합성 관절과 충돌, 다운 후 시계, KO·TKO·판정·무승부, 재개, 양손 보정, 중복 판정, AI 한 경기, Unity 전달 구조 |
| Blender 원본 재개방 | 3개 리그 각각 19개 뼈, 28개 액션을 세 프레임 간격으로 샘플링해 좌표와 변형 범위를 점검. FBX 재임포트에서 인물 높이 약 1.848m 확인. 모든 자세의 메시 관통을 자동 배제하는 검사는 아님 |
| Chromium 156 / Playwright 1.62 Linux WebKit | 가상 카메라로 권한 거부·재연결, 샘플 사진으로 실제 모델 초기화 및 보정 안내까지 확인. 별도 개발 빌드에서 합성 관절로 보정, 심판 시작, 가드, 추적 중단·복귀, 백그라운드 이벤트, 단축 경기 종료와 영상 정지 확인 |
| [GitHub Pages 배포](https://github.com/michgajgo/Theboxer/actions/runs/50566536739) | `ea28fcc` 성공. HTTPS `/Theboxer/` 및 `gray/` 확인. 17개 파일 모두 HTTP 200, 로컬 빌드와 바이트 일치. HTML·JS·두 WASM·모델·GLB는 gzip, WebP와 PNG는 identity. WASM MIME은 application/wasm |
| 공개 주소의 Linux WebKit | 두 페이지 모두 카메라 거부와 재연결 모의 검사 통과. 가상 영상으로 실제 Pose Landmarker Lite의 앞손 보정 안내까지 확인 |
| 미검증 | iPad Air M3 Safari의 실제 전면 카메라로 잽·훅·가드·재연결과 한 경기 완료, 실제 홈 화면 복귀와 발열, Unity 편집기·Web 빌드 |

### 웹 렌더링 비교

| 동일 조건의 개발 빌드 | 첫 배포본 | 개선판 |
|---|---:|---:|
| 모델·텍스처 파일 합계 (전송 압축 전) | 15.76 MB | 4.93 MB |
| 프레임당 그리기 요청 | 60 | 9 |
| 그린 삼각형 | 104,828 | 85,016 |
| 프레임 간격 중앙값 / p95 | 441.1 / 903.0 ms | 196.1 / 583.6 ms |
| 평균 프레임 속도 | 2.18 fps | 4.44 fps |

위 표는 클라우드 Linux Chromium의 **SwiftShader 소프트웨어 렌더링** 1회씩의 결과입니다. 640×452, 픽셀 비율 1, 고정된 AI 가드 자세와 1/60초 시뮬레이션 간격으로 처음 7프레임을 제외하고 30개 프레임 간격을 기록했습니다. 짧은 표본이라 서버 부하의 영향을 받습니다. 포즈 모델과 카메라는 꺼져 있었으므로 이 수치로 iPad의 프레임 속도나 입력 지연을 추정할 수 없습니다.

회귀 검사는 `npm run dev` 후 프로젝트 루트에서 `python3 -m http.server 3000 --bind 127.0.0.1`을 실행하고 별도 터미널에서 진행합니다. Python Playwright와 해당 브라우저를 먼저 설치하세요. 테스트 사진은 [MediaPipe 공개 예제](https://storage.googleapis.com/mediapipe-assets/pose.jpg)를 로컬에 별도로 받아 씁니다. 프로젝트와 공개 사이트에는 포함하지 않았습니다.

```sh
python3 qa/benchmark.py
python3 qa/browser.py --browser chromium
python3 qa/browser.py --browser webkit
python3 qa/browser.py --browser webkit --url http://localhost:3000/dist/ --image /path/to/pose.jpg
blender -b Art/ShadowRing.blend -t 2 --python-exit-code 1 -P qa/validate_art.py
```

### iPad 측정표

가장 먼저 회색 빌드로 권한 거부 후 재연결과 앞손 양쪽 보정, 각각의 잽·스트레이트·훅, 가드 유지와 팔 회수를 시험합니다. 이어서 실제 경기에서 거리별 헛손질, 연속 접촉, 벨 직전 타격, 홈 화면 복귀와 트랙 중단을 확인합니다. 기기를 식힌 후 가로 모드에서 시작하고 1분·10분·20분 시점에 같은 동작을 반복해 프레임 저하와 발열을 기록합니다. iPadOS/Safari 버전과 조명 환경을 함께 남깁니다.

| 지표 | 목표 | iPad Air M3 결과 |
|---|---|---|
| 경기 프레임 속도 | 안정적 30fps 이상, 지향 60fps | 미측정 |
| 카메라 프레임 콜백 → 렌더 제출 | 중앙값 100ms 이하, p95 병기 | 중앙값·p95 미측정 |
| 분류에 사용한 관찰 구간 | 중앙값과 p95 기록 | 미측정 |
| 실제 동작 → 화면 표시 | 외부 고속 촬영으로 별도 측정 | 미측정 |
| 동작별 오인식, 중복 판정, 미확정 비율, 발열 | 횟수 및 연속 플레이 추이 기록 | 미측정 |

`lab/` 전용 Safari Web Inspector 콘솔에서 `window.metrics()`를 실행합니다. 카메라 콜백에서 받은 시각부터 대응하는 렌더 제출 직후까지의 `cameraCallbackToSubmit`, 분류에 쓰인 첫 관절 샘플부터 확정 프레임까지의 `classificationWindow`가 밀리초 단위입니다. 최근 최대 3,600개 표본의 중앙값과 p95, 활성 구간 렌더 fps를 확인할 수 있습니다. 이 수치는 센서 노출이나 화면 표시 완료까지의 시간을 포함하지 않습니다. 실제 전체 지연은 손동작과 화면을 동시에 촬영한 영상에서 프레임 차이를 재야 합니다. 개발용 함수와 입력 주입 기능은 공개 빌드에서 제거됩니다. 카메라 대기열을 늘리지 않고 렌더 해상도를 먼저 낮춥니다.

소프트웨어 렌더링을 사용한 Chromium 검사 중에 첫 장면 렌더링이 길어지면서 340ms 추적 제한을 넘겨 재보정되는 사례가 있었습니다. 판정 안전 제한은 유지하며 지연이 반복되면 해상도를 즉시 낮추고 두 번 누적되면 미세 재질을 줄입니다. 이는 iPad에서의 성능 보장이 아닙니다. 발·관절과 의복의 작은 겹침, 빠른 정면 펀치 누락, 전면 카메라의 깊이 추정 오차는 추가 검증 대상입니다.

## 라이선스

- 캐릭터의 기반 MakeHuman hm08, 체형 타깃, 기본 웨이트는 [MakeHuman 프로젝트](https://github.com/makehumancommunity/makehuman/tree/a8bc2d54ff0ac92e78ff71431b1023eda42bf482/makehuman/data)의 CC0 자료입니다. `Art/base/`에 원본 고지가 있습니다. 얼굴과 체형을 조합해 만든 가상 성인 캐릭터입니다.
- Three.js는 MIT, MediaPipe Tasks Vision과 [Pose Landmarker Lite 모델 카드](https://huggingface.co/litert-community/MediaPipe-PoseLandmarker-Lite)는 Apache 2.0입니다. 포함한 모델의 SHA-256은 `59929e1d1ee95287735ddd833b19cf4ac46d29bc7afddbbf6753c459690d574a`입니다. 사본은 `public/licenses/`와 빌드의 `licenses/`에 있습니다.
- 장갑, 의복, 케이지, 텍스처, 리그 조정, 키프레임, 합성 공 소리는 이 프로젝트에서 제작했습니다. ABC 문서는 링크만 제공하며 공식 승인이나 제휴 관계가 없습니다. Unity 에디터와 런타임의 이용에는 Unity 사용 조건이 적용됩니다.
