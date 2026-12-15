<!doctype html>
<html <?php language_attributes(); ?>>
<head>
    <meta charset="<?php bloginfo('charset'); ?>">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <link rel="icon" href="https://mauyi.nl/icon.svg">
    <?php wp_head(); ?>
</head>
<body <?php body_class(); ?>>
<?php wp_body_open(); ?>
<a class="mauyi-skip" href="#winkel">Naar de inhoud</a>
<header class="mauyi-bar">
    <a class="mauyi-product-link" href="https://mauyi.nl/products/jelly-serum">Jelly Serum</a>
    <a aria-label="MAUYI, home" class="mauyi-word" href="https://mauyi.nl/">
        <img src="https://mauyi.nl/icon.svg" width="31" height="31" alt="">MAUYI
    </a>
    <a class="mauyi-cart-link" href="https://mauyi.nl/kassa/winkelmand" <?php if (is_cart()) echo 'aria-current="page"'; ?>>
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 7h16l1 14H3L4 7ZM8 9V6a4 4 0 0 1 8 0v3"/></svg>
        <span>Winkelmand</span>
    </a>
</header>
<main id="winkel" class="mauyi-main" tabindex="-1">
