/*!
 * Mahdi Ashraf Portfolio v1.0.0
 * Copyright 2025 Mahdi Ashraf
 * Licensed under MIT
 */
(function ($) {
    "use strict"; // Start of use strict

    // Smooth scrolling using jQuery easing
    $('a.js-scroll-trigger[href*="#"]:not([href="#"])').click(function () {
        if (
            location.pathname.replace(/^\//, "") ==
                this.pathname.replace(/^\//, "") &&
            location.hostname == this.hostname
        ) {
            var target = $(this.hash);
            target = target.length
                ? target
                : $("[name=" + this.hash.slice(1) + "]");
            if (target.length) {
                $("html, body").animate(
                    {
                        scrollTop: target.offset().top - 72,
                    },
                    1000,
                    "easeInOutExpo"
                );
                return false;
            }
        }
    });

    // Closes responsive menu when a scroll trigger link is clicked
    $(".js-scroll-trigger").click(function () {
        $(".navbar-collapse").collapse("hide");
    });

    // Mobile menu toggle
    $(".mobile-menu-toggle").click(function() {
        $("#navMenu").toggleClass("active");
        $(this).toggleClass("active");
    });

    // Activate scrollspy to add active class to navbar items on scroll
    $("body").scrollspy({
        target: "#mainNav",
        offset: 74,
    });

    // Collapse Navbar
    var navbarCollapse = function () {
        if ($(window).scrollTop() > 100) {
            $("header").addClass("navbar-shrink");
        } else {
            $("header").removeClass("navbar-shrink");
        }
    };
    
    // Collapse now if page is not at top
    navbarCollapse();
    
    // Collapse the navbar when page is scrolled
    $(window).scroll(navbarCollapse);

    // Typing effect for hero title
    function typeWriter() {
        const heroTitle = document.querySelector('.hero-content h1');
        if (heroTitle) {
            const text = "Mahdi Ashraf";
            heroTitle.textContent = '';
            let index = 0;

            function type() {
                if (index < text.length) {
                    heroTitle.textContent += text.charAt(index);
                    index++;
                    setTimeout(type, 100);
                }
            }
            type();
        }
    }

    // Parallax effect for hero section
    $(window).scroll(function() {
        var scrolled = $(window).scrollTop();
        $('#home').css('transform', 'translateY(' + (scrolled * 0.5) + 'px)');
    });

    // Fade in animation on scroll using Intersection Observer
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                $(entry.target).addClass('visible');
            }
        });
    }, observerOptions);

    // Observe all fade-in elements
    $('.fade-in').each(function() {
        observer.observe(this);
    });

    // Stagger animation for project cards
    $('.project-card, .favorite-card').each(function(index) {
        $(this).css('animation-delay', (index * 0.1) + 's');
    });

    // Timeline items animation
    $('.timeline-item').each(function(index) {
        var item = $(this);
        item.css({
            'opacity': '0',
            'transform': 'translateX(-30px)'
        });
        
        setTimeout(function() {
            item.css({
                'transition': 'all 0.6s ease',
                'opacity': '1',
                'transform': 'translateX(0)'
            });
        }, 200 * (index + 1));
    });

    // Dynamic copyright year
    const currentYear = new Date().getFullYear();
    $('.copyright').html($('.copyright').html().replace('2025', currentYear));

    // Page load animations
    $(window).on('load', function() {
        // Start typing effect
        setTimeout(typeWriter, 500);
        
        // Add loaded class for fade-in
        $('body').addClass('loaded');
        
        // Remove loading screen if exists
        if ($('#loader').length) {
            $('#loader').fadeOut('slow');
        }
    });

    // Add active class to current nav item based on scroll
    $(window).scroll(function() {
        var scrollDistance = $(window).scrollTop();
        
        // Assign active class to nav links
        $('section').each(function(i) {
            if ($(this).position().top <= scrollDistance + 100) {
                $('nav ul li a.active').removeClass('active');
                $('nav ul li a').eq(i).addClass('active');
            }
        });
    }).scroll();

    // Skill bars animation (if you want to add them later)
    $('.skill-bar').each(function() {
        $(this).find('.skill-progress').animate({
            width: $(this).attr('data-percent')
        }, 2000);
    });

    // Counter animation for statistics (if needed later)
    $('.counter').each(function() {
        var $this = $(this);
        var countTo = $this.attr('data-count');
        
        $({ countNum: $this.text() }).animate({
            countNum: countTo
        },
        {
            duration: 2000,
            easing: 'linear',
            step: function() {
                $this.text(Math.floor(this.countNum));
            },
            complete: function() {
                $this.text(this.countNum);
            }
        });
    });

    // Console Easter egg
    console.log('%c Welcome to Mahdi Ashraf\'s Portfolio! 🚀', 'color: #3498DB; font-size: 20px; font-weight: bold;');
    console.log('%c Looking for a developer? Let\'s connect! 💻', 'color: #667eea; font-size: 14px;');
    console.log('%c Email: ashraf.mahdi8060@gmail.com', 'color: #764ba2; font-size: 12px;');
    console.log('%c GitHub: https://github.com/DividedbyZero8060', 'color: #764ba2; font-size: 12px;');

})(jQuery); // End of use strict