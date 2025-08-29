// Hide header on scroll down
var didScroll;
var lastScrollTop = 0;
var delta = 5;
var navbarHeight = $('header').outerHeight();

$(window).scroll(function(event){
    didScroll = true;
});

setInterval(function() {
    if (didScroll) {
        hasScrolled();
        didScroll = false;
    }
}, 250);

function hasScrolled() {
    var st = $(this).scrollTop();
    
    // Make scroll more than delta
    if(Math.abs(lastScrollTop - st) <= delta)
        return;
    
    // If scrolled down and past the navbar, add class .nav-up.
    if (st > lastScrollTop && st > navbarHeight){
        // Scroll Down
        $('header').removeClass('nav-down').addClass('nav-up');
    } else {
        // Scroll Up
        if(st + $(window).height() < $(document).height()) {
            $('header').removeClass('nav-up').addClass('nav-down');
        }
    }
  
    lastScrollTop = st;
}

// Header Mob Menu 
$('.mjr-headericon').click(function(){
  $('body').toggleClass('openmjr-menu');
  $('.childTrigger2').removeClass('child-open');
  return false;
});

    $('.header-mjr .hs-item-has-children > a').after(' <div class="childTrigger2"></div>'); 
    $('.childTrigger2').click(function() {
        $(this).parent().siblings('.hs-item-has-children').find('.childTrigger2').removeClass('child-open');
        $(this).parent().siblings('.hs-item-has-children').find('.hs-menu-children-wrapper');
        
        $(this).next('.hs-menu-children-wrapper').children('.hs-item-has-children').find('.hs-menu-children-wrapper');
        $(this).next('.hs-menu-children-wrapper').children('.hs-item-has-children').find('.child-trigger2').removeClass('child-open');
        $(this).toggleClass('child-open');
        return false;
    });

