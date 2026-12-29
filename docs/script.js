


document.addEventListener("DOMContentLoaded", function () {

    const wishlistOpen = document.getElementById("wishlist-open");
    const wishlistClose = document.getElementById("wishlist-close");

    const wishlistSidebar = document.getElementById("wishlist-sidebar");
    const wishlistOverlay = document.getElementById("wishlist-overlay");

    // Open Wishlist

    wishlistOpen.addEventListener("click", function () {

        wishlistSidebar.classList.add("active");
        wishlistOverlay.classList.add("active");

        document.body.classList.add("wishlist-open");

    });


    // Close Wishlist

    function closeWishlist() {

        wishlistSidebar.classList.remove("active");
        wishlistOverlay.classList.remove("active");

        document.body.classList.remove("wishlist-open");

    }


    wishlistClose.addEventListener("click", closeWishlist);
    wishlistOverlay.addEventListener("click", closeWishlist);


  });