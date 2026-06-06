
  (function ($) {
  
  "use strict";

    // NAVBAR
    $('.navbar-collapse a').on('click',function(){
      $(".navbar-collapse").collapse('hide');
    });

    $(function() {
      $('.hero-slides').vegas({
          slides: [
              { src: 'images/slides/sincere-laugh-showing-picture-smartphone-casual-meeting-with-best-friends-restaurant-terrace.jpg' },
              { src: 'images/happy-waitress-giving-coffee-customers-while-serving-them-coffee-shop.jpg' },
              { src: 'images/young-female-barista-wear-face-mask-serving-take-away-hot-coffee-paper-cup-consumer-cafe.jpg' }
          ],
          timer: false,
          animation: 'kenburns',
      });
    });
    
    // RESERVE VIA WHATSAPP / TELEGRAM
    // Builds a prefilled message from the booking form fields so guests can
    // send their reservation request straight to Resto Bistro via messenger.
    // Replace the placeholder WhatsApp number and Telegram username below
    // with Resto Bistro's real contact details before going live.
    var WHATSAPP_NUMBER = '18135550142';
    var TELEGRAM_USERNAME = 'restobistro';

    function buildReservationMessage() {
      var name = $('#booking-form-name').val().trim() || 'Guest';
      var date = $('#booking-form-date').val().trim() || 'TBD';
      var time = $('#booking-form-time').val().trim() || 'TBD';
      var guests = $('#booking-form-number').val().trim();
      var phone = $('#booking-form-phone').val().trim();

      var lines = [
        'Hello Resto Bistro! I would like to reserve a table.',
        'Name: ' + name,
        'Date: ' + date,
        'Time: ' + time
      ];

      if (guests) {
        lines.push('Guests: ' + guests);
      }

      if (phone) {
        lines.push('Phone: ' + phone);
      }

      return lines.join('\n');
    }

    $('#whatsapp-reserve-btn').on('click', function () {
      var message = encodeURIComponent(buildReservationMessage());
      window.open('https://wa.me/' + WHATSAPP_NUMBER + '?text=' + message, '_blank');
    });

    $('#telegram-reserve-btn').on('click', function () {
      var message = encodeURIComponent(buildReservationMessage());
      window.open('https://t.me/' + TELEGRAM_USERNAME + '?text=' + message, '_blank');
    });

    // CUSTOM LINK
    $('.smoothscroll').click(function(){
      var el = $(this).attr('href');
      var elWrapped = $(el);
      var header_height = $('.navbar').height() + 60;
  
      scrollToDiv(elWrapped,header_height);
      return false;
  
      function scrollToDiv(element,navheight){
        var offset = element.offset();
        var offsetTop = offset.top;
        var totalScroll = offsetTop-navheight;
  
        $('body,html').animate({
        scrollTop: totalScroll
        }, 300);
      }
    });
  
  })(window.jQuery);


