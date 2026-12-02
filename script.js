import $ from "jquery";

$('document').ready(function() {
  
      if(window.matchMedia("(max-width: 767px)").matches){

        // The viewport is less than 768 pixels wide

        alert("For best viewing, please turn your device horizontally." +"\n" +"\n" + "For audio funtionality, please view on desktop device.");

    }
  $(window).scroll(function() {
    
  if ( $(window).scrollTop() >= 40 && $(window).scrollTop() <= $("#Dog").offset().top+10)
    $("#Barking")[0].play();
  
   
  if ( $(window).scrollTop() >= $("#Dog").offset().top && $(window).scrollTop()<= $("#Dog").offset().top+20)
    $("#Baby")[0].play();
  
  if ( $(window).scrollTop() >= $("#Kids").offset().top+30 && $(window).scrollTop()<= $("#Kids").offset().top+60)
    $("#GymMusic")[0].play();
 
  if ( $(window).scrollTop() >= $("#Gym").offset().top-30 && $(window).scrollTop()<= $("#Gym").offset().top)
    $("#ReadingSound")[0].play();
    
  if ( $(window).scrollTop() >= $("#Gym").offset().top+30 && $(window).scrollTop()<= $("#Gym").offset().top+60)
    $("#GuitarSound")[0].play();
 
if ( $(window).scrollTop() >= $("#Guitar").offset().top+20 && $(window).scrollTop()<= $("#Guitar").offset().top+60)
    $("#Clappers")[0].play();

if ( $(window).scrollTop() >= $("#Clapping1").offset().top+40 && $(window).scrollTop()<= $("#Clapping1").offset().top+70)
    $("#Convo")[0].play();

  
  
if ( $(window).scrollTop() >= $("#Dinner").offset().top && $(window).scrollTop()<= $("#Dinner").offset().top+60)
     $("#Birds")[0].play();
   
  if ($(window).scrollTop() >= $("#Dog2").offset().top)
      $(window).scrollTop($("#Dog").offset().top);
 
        
});
});