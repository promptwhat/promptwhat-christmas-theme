# 프롬왓 크리스마스 테마 (Promptwhat Christmas)

Claude 데스크톱 앱(Code 탭)을 크리스마스 분위기로 바꿔 주는 테마예요.
A Christmas look for the Claude desktop app's Code tab, in light and dark.

| 라이트 Light | 다크 Dark |
| --- | --- |
| ![light](previews/light.png) | ![dark](previews/dark.png) |

## 들어 있는 것

- 눈 내리는 전나무 숲 위로 순록 두 마리가 끄는 산타 썰매가 천천히 지나가요
- 하늘엔 초록·보라 오로라가 흔들리고 네 갈래 별이 반짝여요. 트리·눈·전구가 네온처럼 은은하게 빛나요(다크에서 가장 잘 보여요)
- 화면 아래 트리 숲과 눈 언덕, 오른쪽 끝에 깜빡이는 전구 줄
- 내가 보낸 말풍선은 금빛 네온 선을 따라 크리스마스 전구가 둘러진 테두리

  ![bubble](previews/bubble.png)

- 메시지를 보내는 순간 굵은 눈이 한바탕 쏟아져요
- 답변은 상자 없이, 대화창 전체에 깔린 옅은 눈 안개 위에 글이 바로 놓여요
- 라이트는 세이지 초록 숲, 다크는 짙은 전나무 숲 밤 (앱의 라이트·다크 설정을 따라가요)
- 「움직임 줄이기」를 켠 사람에게는 눈·썰매가 멈춘 그림으로 보여요

![sleigh](previews/sleigh.png)

## 설치

Claude Code 터미널 입력창에서:

```
/plugin install christmas-theme --marketplace promptwhat/promptwhat-christmas-theme
```

장터 추가를 물으면 `y`, 범위는 원하는 대로 고르면 돼요.

셸에서:

```
claude plugin install christmas-theme --marketplace promptwhat/promptwhat-christmas-theme
```

설치 뒤 데스크톱 앱에서 **새 방을 열고 첫 메시지를 보내면** 테마가 나타나요.
이미 열려 있던 방은 입력창에 `/reload-plugins`를 치면 바로 바뀌어요.

## 원래 화면으로 되돌리기

```
claude plugin uninstall christmas-theme@promptwhat
```

## 알아 둘 점

- 데스크톱 앱과 모바일 앱에서 보여요. 터미널은 원래 색을 그대로 써요.
- 사이드바는 앱이 직접 그리는 영역이라 단색(초록)으로만 바뀌어요.
- 데스크톱 입력창은 테마가 꾸밀 수 없어서, 타이핑 효과 대신 「보낼 때 눈 쏟아지기」를 넣었어요.
- 글 없이 사진만 보낸 칸에는 말풍선 테두리가 그려지지 않아요.

## 만든 곳

[프롬왓 (Promptwhat)](https://promptwhatstudio.com) · MIT License
