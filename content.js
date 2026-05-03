let maskRegex = null;
let maskStr = "OOO";

/**
 * 편집 가능 영역 여부를 확인
 */
function isEditable(el) {
    if (!el || el.nodeType !== 1) return false;
    return el.tagName === 'INPUT' || 
           el.tagName === 'TEXTAREA' || 
           el.isContentEditable || 
           el.closest('[contenteditable="true"], [role="textbox"]');
}

/**
 * 텍스트 노드 순회 마스킹
 */
function runMasking(root) {
    if (!maskRegex || !root || isEditable(root)) return;

    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
        acceptNode: (node) => {
            // 부모가 편집 영역이면 하위 트리 전체를 거부
            if (isEditable(node.parentElement)) return NodeFilter.FILTER_REJECT;
            return NodeFilter.FILTER_ACCEPT;
        }
    });

    let node;
    while (node = walker.nextNode()) {
        // 정규식 매칭 확인 및 치환
        if (maskRegex.test(node.textContent)) {
            if (!isEditable(node.parentElement)) {
                node.textContent = node.textContent.replace(maskRegex, maskStr);
            }
        }
    }
}

/**
 * 정규식 소스(regexSource)를 가져와서 실행합니다.
 */
chrome.storage.sync.get(['regexSource', 'mask', 'domain'], (res) => {
    // regexSource가 없으면 마스킹할 내용이 없는 것이므로 종료
    if (!res.regexSource) return;

    // 1. 도메인 필터링 체크
    const host = window.location.hostname;
    if (res.domain) {
        const allowed = res.domain.split('\n').map(d => d.trim()).filter(d => d);
        if (allowed.length > 0 && !allowed.some(d => host.includes(d))) return;
    }

    // 2. 마스킹 문자열 및 정규식 객체 준비
    maskStr = res.mask || "OOO";
    try {
        maskRegex = new RegExp(res.regexSource, 'gi');
    } catch (e) {
        return;
    }

    // 3. 초기 로드 시 마스킹 실행
    runMasking(document.body);

    // 4. 실시간 변화 감시 (MutationObserver)
    const observer = new MutationObserver((mutations) => {
        for (const m of mutations) {
            // 변화가 발생한 타겟 자체가 편집 영역 내부라면 무시 (입구 차단)
            if (isEditable(m.target)) continue;

            m.addedNodes.forEach(node => {
                // 추가된 노드가 요소(Element)일 때만 마스킹 함수 실행
                if (node.nodeType === 1) runMasking(node);
            });
        }
    });

    observer.observe(document.body, { childList: true, subtree: true });
});