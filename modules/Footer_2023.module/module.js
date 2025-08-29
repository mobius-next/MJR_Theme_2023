$('.accordion-title').click(function(){
  $(this).parents().siblings().children().find('.accordion-content').slideUp();
  $(this).parents().siblings().children().find('.accordion-inner').removeClass('active');
  $(this).siblings('.accordion-content').slideToggle();
  $(this).parent('.accordion-inner').toggleClass('active');
  
  $(this).parents().siblings().children('.accordion-inner').removeClass('active');
});




$(document).ready(() => {
  
  const backToTop = $('#backToTop')
  const amountScrolled = 300
  
  $(window).scroll(() => {
    $(window).scrollTop() >= amountScrolled 
      ? backToTop.fadeIn('fast') 
      : backToTop.fadeOut('fast')
  })
  
  backToTop.click(() => {
    $('body, html').animate({
      scrollTop: 0
    }, 600)
    return false
  })
})