$(document).ready(function () {
    size_li = $(".prjt-list-main .prjt-list-item").size();
    x=6;
    if(size_li <= 6){
        $('#prjt-load-more').hide();
      } 
    $('.prjt-list-main .prjt-list-item:lt('+x+')').show();
    $('#prjt-load-more').click(function () {
        x= (x+6 <= size_li) ? x+6 : size_li;
        $('.prjt-list-main .prjt-list-item:lt('+x+')').fadeIn(300);
        if(x == size_li){
        $('#prjt-load-more').hide();
        }
    });
});