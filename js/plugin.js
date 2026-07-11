/*global $, alert, document, eq */

$(function () {
	'use strict';

	$("html").niceScroll();

	$('#carousel').carousel({
		interval: 2000
	});
    
    $('#fade-quote-carousel').carousel({
		interval: 3000
	});
    
                $('#timepicker1').timepicker();

    
 $(window).scroll( function() {
    
        /* Check the location of each desired element */
        $('.features').each( function(i) {
            
            var bottom_of_object = $(this).offset().top + $(this).outerHeight();
            var bottom_of_window = $(window).scrollTop() + $(window).height();
            
            /* If the object is completely visible in the window, fade it it */
            if( bottom_of_window > bottom_of_object ) {
                
                $(this).animate({'opacity':'1'},500);
                    
            }
            
        }); 
    
    });

});


