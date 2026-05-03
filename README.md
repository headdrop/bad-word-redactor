# 🛡️ 나쁜말 필터
사용자가 지정한 단어나 정규식 패턴을 웹 페이지에서 실시간으로 감지하여 마스킹(OOO) 처리하는 브라우저 확장 프로그램입니다.
보고 싶지 않은 나쁜말을 모두 냐냐냥!!! 으로 바꿔 보세요.

## ✨ 주요 기능

* **고속 마스킹:** `TreeWalker`와 `MutationObserver`를 사용하여 페이지 성능 저하 없이 실시간으로 작동합니다.
* **에디터 보호:** 트위터(X), 페이스북 등 `contenteditable` 영역 내의 입력 중인 텍스트는 건드리지 않아 글쓰기를 방해하지 않습니다.
* **정규식 지원:** 일반 단어는 물론 정규표현식을 활용한 정교한 필터링이 가능합니다.
* **도메인 제한:** 원하는 특정 사이트에서만 작동하도록 설정할 수 있습니다.

## 🚀 설치 방법

1. 이 저장소를 다운로드합니다.
2. 크롬 주소창에 `chrome://extensions`를 입력합니다.
3. 오른쪽 상단의 '개발자 모드'를 켭니다.
4. '압축해제된 확장 프로그램을 로드합니다'를 클릭하여 해당 폴더를 선택합니다.
5. 상세정보의 '확장 프로그램 옵션' 또는 아이콘 클릭 후 '옵션'에서 필터링할 단어를 설정합니다.

## ☕ 후원
제작자에게 힘이 되어주세요!
* [카카오 오픈채팅](https://open.kakao.com/o/sggt5cxh)

## 문의
github의 이 저장소에 남겨주세요!


---

# 🛡️ Bad Word Filter
A browser extension that detects and masks (OOO) user-defined words or regex patterns on web pages in real-time.
Change all the bad words you don't want to see into "Nyanyanyang!!!"

## ✨ Key Features

* **High Performance:** Powered by `TreeWalker` and `MutationObserver` for real-time masking without compromising page performance.
* **Editor Protection:** Automatically detects and skips `contenteditable` areas (such as Twitter/X and Facebook editors) to ensure your typing is never interrupted.
* **Regex Support:** Supports sophisticated filtering using both plain text and Regular Expressions.
* **Domain Restrictions:** Can be configured to operate only on specific domains of your choice.

## 🚀 Installation

1. Download this repository.
2. Type `chrome://extensions` in your Chrome address bar.
3. Enable 'Developer mode' in the top right corner.
4. Click 'Load unpacked' and select the folder containing this project.
5. Set your filtering keywords in 'Extension options' (found in the extension details or by clicking the icon).

## ☕ Support / Donation
Support the creator!
* [Kakao Open Chat](https://open.kakao.com/o/sggt5cxh)

## Inquiries
Please leave an issue on this GitHub repository!