document.getElementById('save').addEventListener('click', () => {
  const targetRaw = document.getElementById('target').value;
  const mask = document.getElementById('mask').value;
  const domain = document.getElementById('domain').value;

  const parts = targetRaw.split(',').map(p => p.trim()).filter(p => p);
  
  const patternArray = parts.map(part => {
    // 개별 항목이 /.../ 형태의 정규식인지 확인
    if (part.startsWith('/') && part.endsWith('/') && part.length > 2) {
      return part.slice(1, -1); // 슬래시 제거 후 패턴만 추출
    }
    // 일반 단어라면 정규식 특수문자를 이스케이프 처리 (\. \* 등)
    return part.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  });

  const finalRegexSource = patternArray.join('|');

  chrome.storage.sync.set({
    target: targetRaw,           // 설정 창에 다시 보여줄 원본 텍스트
    regexSource: finalRegexSource, // content.js에서 연산 없이 바로 사용할 정규식 소스
    mask: mask,
    domain: domain
  }, () => {
    alert('설정이 저장되었습니다.\n이미 열려있는 페이지는 새로고침해야 적용됩니다.');
  });
});

// 저장된 설정 불러오기
chrome.storage.sync.get(['target', 'mask', 'domain'], (res) => {
  if (res.target) document.getElementById('target').value = res.target;
  if (res.mask) document.getElementById('mask').value = res.mask;
  if (res.domain) document.getElementById('domain').value = res.domain;
});