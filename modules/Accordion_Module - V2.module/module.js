jQuery('.accordion .open').children('.accordion--content').slideDown();
jQuery('.accordion--headline').on('click', function(){
  var $this = jQuery(this),
      $li = $this.closest('li'),
      $open = $this.closest('.accordion').find('li.open').not($li);

  //Close open accordions
  $open.children('.accordion--content').slideUp();
  $open.removeClass('open');
 
  //Open selected accordion
  $li.toggleClass('open');
  $this.next('.accordion--content').slideToggle();
});