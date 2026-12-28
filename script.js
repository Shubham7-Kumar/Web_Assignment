/* Wait until the document and jQuery are ready before finding page elements. */
$(function () {
  /* The scroll story only exists on index.html, so other pages can exit here. */
  var $panels = $('.story-panel');
  var $progress = $('.progress-segment');
  if (!$panels.length) return;

  /* Find which story panel is nearest the center of the visible browser area. */
  function updateActivePanel() {
    var viewportMiddle = $(window).scrollTop() + $(window).height() * 0.52;
    var activeIndex = 0;
    var nearestDistance = Infinity;

    /* Compare each panel's center with the viewport center and move its image
       at a small rate based on how far it is from the middle. The image gets
       a clear but restrained parallax movement as the visitor scrolls. */
    $panels.each(function (index) {
      var panelMiddle = $(this).offset().top + $(this).outerHeight() / 2;
      var distance = Math.abs(viewportMiddle - panelMiddle);
      if (distance < nearestDistance) {
        nearestDistance = distance;
        activeIndex = index;
      }

      var panelHeight = Math.max(1, $(this).outerHeight());
      var relativePosition = (panelMiddle - viewportMiddle) / panelHeight;
      var imageShift = Math.max(-34, Math.min(34, relativePosition * 34));
      $(this).find('.story-image').css('transform', 'translateY(' + imageShift + 'px) scale(1.015)');
      $(this).find('.story-text').css('transform', 'translateY(' + (-imageShift * 0.35) + 'px)');
    });

    /* Fade the current panel up and update the three small progress marks. */
    $panels.removeClass('is-active').eq(activeIndex).addClass('is-active');
    $progress.removeClass('active').eq(activeIndex).addClass('active');
    /* Change the color behind the whole scroll-story section with its active step. */
    $('.scroll-story').removeClass('tone-about tone-projects tone-education')
      .addClass(['tone-about', 'tone-projects', 'tone-education'][activeIndex]);
  }

  /* requestAnimationFrame batches scroll updates before the next screen repaint
     so the effect follows the scroll smoothly without a timer loop. */
  var framePending = false;
  $(window).on('scroll resize', function () {
    if (framePending) return;
    framePending = true;
    window.requestAnimationFrame(function () {
      updateActivePanel();
      framePending = false;
    });
  });

  /* Set the correct initial panel when the page first opens. */
  updateActivePanel();
});
