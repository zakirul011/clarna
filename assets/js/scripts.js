
const header = document.querySelectorAll('.header')

header.forEach(wrap => {
	let headerMain = wrap.querySelector('.header-main')
	let headerTop = wrap.querySelector(".header-top")
	let headerMainHolder = wrap.querySelector('.header-main-holder')
	function setHeaderHolder() {
		headerMainHolder.style.height = headerMain.clientHeight + "px"
		headerMain.style.top = headerTop.clientHeight + "px"
	}
	setHeaderHolder()
	window.addEventListener('load', setHeaderHolder)
	window.addEventListener('resize', setHeaderHolder)
});
 	

// A $( document ).ready() block.
$( document ).ready(function() {

	// product-slider
	var $status = $('.product-slide-count');
	var $productSlider = $('.product-slider');
	$productSlider.on('init reInit afterChange', function (event, slick, currentSlide, nextSlide) {
	  //currentSlide is undefined on init -- set it to 0 in this case (currentSlide is 0 based)
	  var i = (currentSlide ? currentSlide : 0) + 1;
	  $status.text(i + '/' + slick.slideCount);
	});
	
	$productSlider.slick({
		slidesToShow: 1,
		slidesToScroll: 1,
		arrows: false,
		fade: false,
		adaptiveHeight: true,
		infinite: false,
	useTransform: true,
		speed: 400,
		cssEase: 'cubic-bezier(0.77, 0, 0.18, 1)',
	responsive: [{
				breakpoint: 1200,
				settings: {
					slidesToShow: 1,
					slidesToScroll: 1,
				}
			}, {
				breakpoint: 768,
				settings: {
					slidesToShow: 1,
					slidesToScroll: 1,
				arrows: true
			}
			}]
	});

	$('.product-nav-slider')
	.on('init', function(event, slick) {
		$('.product-nav-slider .slick-slide.slick-current').addClass('is-active');
	})
	.slick({
		slidesToShow: 4,
		slidesToScroll: 1,
		dots: false,
	   loop: true,
		focusOnSelect: false,
		infinite: false,
		responsive: [{
			breakpoint: 1200,
			settings: {
				slidesToShow: 4,
				slidesToScroll: 1,
			}
		}, {
			breakpoint: 1199,
			settings: {
				slidesToShow: 3,
				slidesToScroll: 1,
		   }
		}, {
			breakpoint: 420,
			settings: {
				slidesToShow: 3,
				slidesToScroll: 3,
	   }
		}]
	});

	$productSlider.on('afterChange', function(event, slick, currentSlide) {
		$('.product-nav-slider').slick('slickGoTo', currentSlide);
		var currrentNavSlideElem = '.product-nav-slider .slick-slide[data-slick-index="' + currentSlide + '"]';
		$('.product-nav-slider .slick-slide.is-active').removeClass('is-active');
		$(currrentNavSlideElem).addClass('is-active');
	});

	$('.product-nav-slider').on('click', '.slick-slide', function(event) {
		event.preventDefault();
		var goToSingleSlide = $(this).data('slick-index');

		$productSlider.slick('slickGoTo', goToSingleSlide);
	});
	
	//  review-slider
	$('.review-slider').slick({
		dots: false,
		arrows: false,
		infinite: true,
		speed: 300,
		slidesToShow: 1,
		centerMode: false,
		variableWidth: true,
		autoplay: true,
		autoplaySpeed: 2000,
	});

	
	//  review-slider
	var $status = $('.pagingInfo');
	var $comparisonSlide = $('.comparison-slider');
	
	$comparisonSlide.on('init reInit afterChange', function (event, slick, currentSlide, nextSlide) {
	  //currentSlide is undefined on init -- set it to 0 in this case (currentSlide is 0 based)
	  var i = (currentSlide ? currentSlide : 0) + 1;
	  $status.text(i + '/' + slick.slideCount);
	});
	
	$comparisonSlide.slick({
	  dots: false,
	  arrows: true,
	  infinite: false,
	  speed: 300,
	  slidesToShow: 1,
	  centerMode: true,
  	  variableWidth: true
	});


	// offcanvas-menu
	$('.bar').on('click', function(){
		$('.offcanvas-wrapper, .overlay').addClass('active');
	})
	$('.off-close, .overlay').on('click', function(){
		$('.offcanvas-wrapper, .overlay').removeClass('active');
	})

	
	// light-box
	lightbox.option({
		resizeDuration: 200,
		wrapAround: true,
		positionFromTop: 150,
	});

	// scrollup
	$.scrollUp({
		scrollName: 'scrollUp', // Element ID
		topDistance: '300', // Distance from top before showing element (px)
		topSpeed: 300, // Speed back to top (ms)
		animation: 'fade', // Fade, slide, none
		animationInSpeed: 200, // Animation in speed (ms)
		animationOutSpeed: 200, // Animation out speed (ms)
		scrollText: '<i class="fal fa-angle-up"></i>', // Text for element
		activeOverlay: false, // Set CSS color to display scrollUp active point, e.g '#00FFFF'
	});


	
	// One Page Nav
	var top_offset = $('.header').height() - 10;
	$('.header-menu nav ul').onePageNav({
		currentClass: 'active',
		scrollOffset: top_offset,
		scrollSpeed: 750,
		scrollThreshold: 0.5,
		filter: '',
		easing: 'swing',
	});

	// slick marquer slider
	$('.feature-wrapper').slick({
		speed: 5000,
		autoplay: true,
		autoplaySpeed: 0,
		centerMode: true,
		cssEase: 'linear',
		slidesToShow: 1,
		slidesToScroll: 1,
		variableWidth: true,
		infinite: true,
		initialSlide: 1,
		arrows: false,
		buttons: false
	});


	// pagination js
	var items = $(".testimonials-wrapper .testimonial-card");
		var numItems = items.length;
		var perPage = 2;
	
		items.slice(perPage).hide();
	
	$('#pagination-container').pagination({
		items: numItems,
		itemsOnPage: perPage,
		prevText: '',
		nextText: '<i class="fal fa-chevron-circle-right"></i>',
		onPageClick: function (pageNumber) {
			var showFrom = perPage * (pageNumber - 1);
			var showTo = showFrom + perPage;
			items.hide().slice(showFrom, showTo).show();
		}
	});


});





// Sticky Header
$(window).on('scroll', function () {
	var scroll = $(window).scrollTop();
	if (scroll < $(".header-main").outerHeight() + 100) {
		$(".header-main").removeClass("sticky");
	} else {
		$(".header-main").addClass("sticky");
	}
});


// mobile sticky footer

