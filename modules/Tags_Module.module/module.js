 

function myFunction() {
    document.getElementById("myDropdown").classList.toggle("show");
}

// Close the dropdown menu if the user clicks outside of it
window.onclick = function(event) {
  if (!event.target.matches('.dropbtn')) {

    var dropdowns = document.getElementsByClassName("dropdown-content");
    var i;
    for (i = 0; i < dropdowns.length; i++) {
      var openDropdown = dropdowns[i];
      if (openDropdown.classList.contains('show')) {
        openDropdown.classList.remove('show');
      }
    }
  }
}

 

$( document ).ready(function() {


  
  $( document ).ready(function() {
    
   var listcount = 0
   $( ".ucPostItem" ).each(function() {  
     listcount++;     
    });
 
    if(listcount < 5){
      
      $("body").addClass("nolistcount");
    }
     
  var url = window.location.href;
  var urlKey = url.replace(/\/\s*$/, "").split('/').pop();

    $( "#myDropdown li" ).each(function() {    

      var url2 = $(this).children("a").attr('href');
      
      var urlKey2 = url2.replace(/\/\s*$/, "").split('/').pop();
      
      if(urlKey2 == urlKey){
       $(this).addClass("active"); 
       //$(this).children("a").attr("href","/blog"); 
       $(".dropbtn").addClass("nodropbtn");
      } 
});
});
   
});
