/* Template Name: Cristino - Responsive Personal Template
   Author: Shreethemes
   Email: shreethemes@gmail.com
   Website: http://www.shreethemes.in
   Version: 1.5.0
   Created: May 2020
   File Description: Main JS file of the template
*/

/************************/
/*       INDEX          */
/*=======================
 *  01.  Loader         *
 *  02.  Menu           *
 *  03.  Scrollspy      *
 *  04.  Magnific Popup *
 *  05.  Owl Carousel   *
 *  06.  Back to top    *
 *  07.  Feather Icon   *
 *  08.  Autocomplete   *
 =======================*/

// Preloader
window.onload = function loader() {

    if (document.querySelector("#search-input") !== null) {

        document.querySelector("#searchform").onkeydown = function (event) {
            return event.key !== "Enter";
        }

        new autoComplete({
            selector: '#search-input',
            minChars: 2,
            source: function(term, suggest){
                term = term.toLowerCase();
                var language = document.documentElement.lang || 'es';

                var choices = searchJson;
                var suggestions = [];
                for (var i = 0; i < choices.length; i++) {
                    if (choices[i][2] === language && choices[i][0].toLowerCase().indexOf(term) !== -1) {
                        suggestions.push(choices[i]);
                    }
                }
                suggest(suggestions);
            },
            renderItem: function (item, search){
                search = search.replace(/[-\/\\^$*+?.()|[\]{}]/g, '\\$&');
                var re = new RegExp("(" + search.split(' ').join('|') + ")", "gi");
                return '<div class="autocomplete-suggestion" data-name="'+item[0]+'" data-url="'+item[1]+'" data-val="'+search+'">'+item[0].replace(re, "<b>$1</b>")+'</div>';
            },
            onSelect: function(e, term, item){
                window.location = item.getAttribute('data-url');
            }
        });

        keepSuggestionsInViewport(document.querySelector('#search-input'));
    }

} 


// Autocomplete: keep suggestions inside the visible screen (mobile)
function keepSuggestionsInViewport(input) {
    if (!input || typeof input.updateSC !== 'function') {
        return;
    }

    var margin = 8;
    var minHeight = 120;
    var originalUpdateSC = input.updateSC;

    function fit() {
        var container = input.sc;
        if (!container || container.style.display === 'none') {
            return;
        }

        var viewport = window.visualViewport;
        var viewportLeft = viewport ? viewport.offsetLeft : 0;
        var viewportTop = viewport ? viewport.offsetTop : 0;
        var viewportWidth = viewport ? viewport.width : document.documentElement.clientWidth;
        var viewportHeight = viewport ? viewport.height : window.innerHeight;
        var rect = input.getBoundingClientRect();

        var width = Math.min(rect.width, viewportWidth - margin * 2);
        var left = Math.max(rect.left, viewportLeft + margin);
        left = Math.min(left, viewportLeft + viewportWidth - margin - width);

        container.style.width = Math.round(width) + 'px';
        container.style.left = Math.round(left + window.pageXOffset) + 'px';

        var availableHeight = Math.floor(viewportTop + viewportHeight - rect.bottom - margin);
        var maxHeight = Math.max(minHeight, Math.min(254, availableHeight));
        container.style.maxHeight = maxHeight + 'px';
        container.maxHeight = maxHeight;
    }

    input.updateSC = function (resize, next) {
        originalUpdateSC(resize, next);
        fit();
    };

    function reposition() {
        input.updateSC(1);
    }

    window.addEventListener('resize', reposition);
    window.addEventListener('orientationchange', reposition);
    if (window.visualViewport) {
        window.visualViewport.addEventListener('resize', reposition);
        window.visualViewport.addEventListener('scroll', reposition);
    }

    // On small screens, move the field up so the list fits above the keyboard
    input.addEventListener('focus', function () {
        if (window.innerWidth >= 768) {
            return;
        }
        setTimeout(function () {
            var top = input.getBoundingClientRect().top + window.pageYOffset - 80;
            window.scrollTo({ top: Math.max(top, 0), behavior: 'smooth' });
        }, 300);
    });
}

// Menu sticky
function windowScroll() {
    const navbar = document.getElementById("navbar");
    if (
        document.body.scrollTop >= 50 ||
        document.documentElement.scrollTop >= 50
    ) {
        navbar.classList.add("nav-sticky");
    } else {
        navbar.classList.remove("nav-sticky");
    }
}

window.addEventListener('scroll', (ev) => {
    ev.preventDefault();
    windowScroll();
})

// back-to-top
var mybutton = document.getElementById("back-to-top");
window.onscroll = function () {
    scrollFunction();
};
function scrollFunction() {
    if (document.body.scrollTop > 100 || document.documentElement.scrollTop > 100) {
        console.log(document.body.scrollTop);
        mybutton.style.display = "block";
    } else {
        mybutton.style.display = "none";
    }
}
function topFunction() {
    document.body.scrollTop = 0;
    document.documentElement.scrollTop = 0;
}

//Feather icon
feather.replace()

