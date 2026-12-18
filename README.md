# event-board

시험이나 행사에서 현재 시각과 공지사항을 함께 띄우는 웹 전광판입니다.

## 로컬에서 실행하기

Node.js와 Python 3가 필요합니다. 프로젝트 폴더에서 다음 명령을 순서대로 실행합니다.
```sh
npm ci
npm run build
python3 -m http.server 8000 --bind 127.0.0.1
```

브라우저에서 [http://127.0.0.1:8000](http://127.0.0.1:8000)을 엽니다.
서버를 종료하려면 터미널에서 `Ctrl+C`를 누릅니다.