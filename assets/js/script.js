

(function ($) {
	("use strict");

	// Animation on Scroll.
	function scrollAnimation() {
		const shouldAnimate = $("body").data("scroll-animation");
		if (true === shouldAnimate) {
			new WOW().init();
		}
	}
	scrollAnimation();

	// Preloader
	$(window).on("load", function () {
		$(".zirox-pre-loader").fadeOut(500);
	});

	// Sticky Header.
	if ($(".zirox-header").length) {
		$(window).scroll(function () {
			if ($(window).scrollTop() >= 150) {
				$(".zirox-header")
					.removeClass("sticky-top")
					.addClass("sticky-top");
			} else {
				$(".zirox-header").removeClass("sticky-top");
			}
		});
	}

	
	$(".zirox-hero__slider").slick({
		dots: true,
		arrows: false,
		autoplay: true,
		autoplaySpeed: 3000,
		slidesToShow: 1,
		slidesToScroll: 1,
		fade: true,
		cssEase: "linear",
		appendDots: ".zirox-hero__slider__dots",
	});

	
	
	
	$(".zirox-pricing__table-items").slick({
		dots: false,
		arrows: true,
		prevArrow: ".zirox-pricing__text-btns-prev",
		nextArrow: ".zirox-pricing__text-btns-next",
		autoplay: true,
		autoplaySpeed: 2000,
		slidesToShow: 2,
		slidesToScroll: 2,
		fade: false,
		responsive: [
			{
				breakpoint: 1024,
				settings: {
					slidesToShow: 2,
					slidesToScroll: 2,
					infinite: true,
					dots: true,
				},
			},
			{
				breakpoint: 600,
				settings: {
					slidesToShow: 2,
					slidesToScroll: 2,
				},
			},
			{
				breakpoint: 480,
				settings: {
					slidesToShow: 1,
					slidesToScroll: 1,
				},
			},
		],
	});

	
	$(".zirox-brand__items").slick({
		dots: false,
		arrows: false,
		autoplay: true,
		autoplaySpeed: 2000,
		slidesToShow: 5,
		slidesToScroll: 5,
		fade: false,
		responsive: [
			{
				breakpoint: 1024,
				settings: {
					slidesToShow: 4,
					slidesToScroll: 4,
					infinite: true,
				},
			},
			{
				breakpoint: 600,
				settings: {
					slidesToShow: 4,
					slidesToScroll: 4,
				},
			},
			{
				breakpoint: 480,
				settings: {
					slidesToShow: 2,
					slidesToScroll: 2,
				},
			},
		],
	});

	
	
	

	/**
	 * Counter Up.
	 */
	$(".counter").counterUp({
		delay: 10,
		time: 1000,
	});

	
	$("#mobile-menu").metisMenu();
	$("#side-menu").metisMenu();

	
	$(".zirox-hamburger-menu").on("click", function () {
		$(".zirox-hamburger-menu__btn").toggleClass(
			"zirox-hamburger-menu__btn--active"
		);
		$(".overlay").toggleClass("overlay--active");
		$(".zirox-side-popup").toggleClass("zirox-side-popup--open");
	});
	$(".side-popup-close").on("click", function () {
		$(".zirox-hamburger-menu__btn").removeClass(
			"zirox-hamburger-menu__btn--active"
		);
		$(".overlay").removeClass("overlay--active");
		$(".zirox-side-popup").removeClass("zirox-side-popup--open");
	});

	// Click out side of side popup to close it.
	$(document).on("click", ".overlay", function (e) {
		$(".zirox-side-popup").removeClass("zirox-side-popup--open");
		$(".zirox-hamburger-menu__btn").removeClass(
			"zirox-hamburger-menu__btn--active"
		);
		$(".overlay").removeClass("overlay--active");
	});

	/**
	 * Footer Gallery.
	 */
	$(".footer-gallery-item").magnificPopup({
		type: "image",
		gallery: {
			enabled: true,
		},
		zoom: {
			enabled: true,
			duration: 300,
			easing: "ease-in-out",
		},
	});

	/**
	 * Youtube Popup.
	 */
	$(".popup-youtube").magnificPopup({
		type: "iframe",
	});

	/**
	 * Scroll Up.
	 */
	$(".scrollUp").on("click", function () {
		$("html, body").animate(
			{
				scrollTop: 0,
			},
			600
		);
		return false;
	});

	/**
	 * Search Popup.
	 */
	if ($(".zirox-search-popup").length) {
		$(".zirox-header__navbar__btns-search").click(function () {
			$(".zirox-search-popup").toggleClass("zirox-search-popup--open");
		});

		// Click out side of search popup to close it.
		$(document).on("click", function (e) {
			if (
				!$(".zirox-header__navbar__btns-search")[0].contains(
					e.target
				) &&
				!$(".zirox-search-popup")[0].contains(e.target)
			) {
				$(".zirox-search-popup").removeClass(
					"zirox-search-popup--open"
				);
			}
		});
	}

	

	/**
	 * Services Detail Tab
	 */
	$(".zirox-services-details__left-tab-links-link").on(
		"click",
		function (evt) {
			evt.preventDefault();
			$(".zirox-services-details__left-tab-links-link").removeClass(
				"zirox-services-details__left-tab-links-link--active"
			);
			$(this).addClass(
				"zirox-services-details__left-tab-links-link--active"
			);
			const toggleTarget = this.getAttribute("data-toggle-target");
			$(".zirox-services-details__left-tab-content")
				.removeClass("zirox-services-details__left-tab-content--active")
				.filter(toggleTarget)
				.addClass("zirox-services-details__left-tab-content--active");
		}
		
	);
	   $('.counter-content').waypoint(
            function () {
                var odo = $(".counter-content .odometer");
                odo.each(function () {
                    var countNumber = $(this).attr("data-count");
                    $(this).html(countNumber);
                });
            }, {
                offset: "80%",
                triggerOnce: true
            }
        );
})(jQuery);
(function ($) {
	"use strict";

	// ...[rest of your existing code]


	if ($('.counter-content').length) {
		$('.counter-content').waypoint(function () {
			var odo = $(this.element).find(".odometer");
			odo.each(function () {
				var countNumber = $(this).attr("data-count");
				$(this).html(countNumber);
			});
		}, {
			offset: "80%",
			triggerOnce: true
		});
	}

})(jQuery);

document.querySelectorAll('.gallery-image').forEach(img => {
    img.addEventListener('click', function () {
      const modalImage = document.getElementById('modalImage');
      modalImage.src = this.src;

      const modal = new bootstrap.Modal(document.getElementById('exampleModal'));
      modal.show();
    });
  });

  document.addEventListener("DOMContentLoaded", function () {
    const currentPage = window.location.pathname.split("/").pop(); // Get current page (e.g. about.html)

    // Select all nav links
    const navLinks = document.querySelectorAll("nav.ud-main-menu a, .zirox-side-popup a");

    navLinks.forEach(link => {
      const linkPage = link.getAttribute("href");

      if (linkPage === currentPage) {
        link.classList.add("active");

        // Check if it's in a submenu and also activate parent <li>
        const parentLi = link.closest("ul")?.closest("li");
        if (parentLi) {
          const parentLink = parentLi.querySelector("a");
          if (parentLink) parentLink.classList.add("active");
        }
      }
    });
  });

