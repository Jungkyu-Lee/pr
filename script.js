/**
 * script.js
 * 스크롤 애니메이션 및 버튼 인터랙션 처리
 */

document.addEventListener('DOMContentLoaded', () => {
  /* =========================================
     1. 스크롤 페이드인 애니메이션 (Intersection Observer)
     ========================================= */
  const fadeElements = document.querySelectorAll('.js-fade');

  // Observer 옵션 설정
  const observerOptions = {
    root: null, // 뷰포트를 root로 사용
    rootMargin: '0px 0px -50px 0px', // 요소가 화면 아래에서 50px 올라왔을 때 감지
    threshold: 0.1 // 요소가 10% 보일 때 콜백 실행
  };

  const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        // 화면에 요소가 나타나면 'is-visible' 클래스 추가
        entry.target.classList.add('is-visible');
        // 애니메이션이 한 번 실행되면 관찰 해제
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  // 대상 요소들을 순회하며 관찰 시작
  fadeElements.forEach((el, index) => {
    // 약간의 딜레이를 주어 순차적으로 나타나도록 설정 (선택사항)
    el.style.transitionDelay = `${index * 0.1}s`;
    observer.observe(el);
  });


  /* =========================================
     2. 커피챗 버튼 인터랙션
     ========================================= */
  const coffeeChatBtn = document.getElementById('coffeeChatBtn');

  if (coffeeChatBtn) {
    coffeeChatBtn.addEventListener('click', (e) => {
      const url = coffeeChatBtn.getAttribute('href');
      
      // url이 '#'인 경우 (아직 구글 폼 링크가 없는 경우)
      if (url === '#') {
        e.preventDefault();
        alert('곧 커피챗 신청 폼이 오픈될 예정입니다. 조금만 기다려주세요! ☕');
      }
      // url이 제대로 설정된 경우 기본 동작(링크 이동) 허용
    });
  }
});
