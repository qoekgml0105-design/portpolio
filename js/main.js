$(document).ready(function(){ //실행틀 시작

  //히어로 nav 픽스 시키기
  
  function fixedNav() {
    let scrollTop = $(window).scrollTop();
    let navTop = $(".hero-nav").offset().top;

    if (scrollTop >= navTop) {

      if (!$("header ul").hasClass("fixed")) {
        $(".hero-nav").height($("header ul").outerHeight());
        $("header ul").addClass("fixed");
      }

    } else {

      $("header ul").removeClass("fixed");
      $(".hero-nav").css("height", "");

    }
  }

  $(window).on("scroll resize", fixedNav);

  fixedNav();

  // 프로필 스와이퍼

  const skills = new Swiper(".skills",{
    //모바일
    slidesPerView : 1.85,
    spaceBetween : 10,
    speed: 600,

    breakpoints: {
      480: {
        slidesPerView:2.5,
        spaceBetween: 10,
      },

      768: { //768이상
        slidesPerView: 3.2,
        spaceBetween: 10,
      },

      1024: {
        slidesPerView: 3.6,
        spaceBetween: 10,
      },

      1440: { //1200이상
        slidesPerView: 4.2,
        spaceBetween: 10,
      },

      1700:{
        slidesPerView:5.1,
        spaceBetween:10,
      }
    },
  });

  //프로젝트 단차 적용

  $(".project .project-tab li").on("click", function () {

    // 선택한 탭 활성화
    $(this).addClass("active")
      .siblings().removeClass("active");

    // 카테고리 확인
    const filter = $(this).attr("data-filter");

    // 전체 작업물
    const items = $(".project .project-list > li");

    // 기존 상태 초기화
    items.removeClass("offset show");
    items.removeAttr("hidden");
    items.css("display", "");

    // 카테고리 필터링
    if (filter === "all") {
      items.removeAttr("hidden");
    } else {
      items.attr("hidden", true);

      items.filter('[data-category="' + filter + '"]')
        .removeAttr("hidden");
    }

  });

  // 첫 화면 ALL 활성화
  $(".project .project-tab li").first().trigger("click");

  $('a[data-target]').on('click', function () {

    const target = $(this).attr('data-target');

    $('.project .project-tab li[data-filter="' + target + '"]')
      .trigger('click');

  });

}); //실행틀 끝