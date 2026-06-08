<?php

declare(strict_types=1);

add_action('wp_enqueue_scripts', 'mbt_enqueue_assets');

function mbt_enqueue_assets(): void
{
    wp_enqueue_style(
        'twentytwentyfive-style',
        get_template_directory_uri() . '/style.css',
        [],
        wp_get_theme('twentytwentyfive')->get('Version')
    );

    wp_enqueue_style(
        'mbt-style',
        get_stylesheet_uri(),
        ['twentytwentyfive-style'],
        wp_get_theme()->get('Version')
    );

    wp_enqueue_style(
        'mbt-barlow',
        'https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@700;800&family=Barlow:wght@400;500;600&display=swap',
        [],
        null
    );

    wp_enqueue_style(
        'mbt-header',
        get_stylesheet_directory_uri() . '/assets/header.css',
        ['mbt-barlow'],
        (string) filemtime(get_stylesheet_directory() . '/assets/header.css')
    );

    wp_enqueue_script(
        'mbt-header',
        get_stylesheet_directory_uri() . '/assets/header.js',
        [],
        (string) filemtime(get_stylesheet_directory() . '/assets/header.js'),
        true
    );

    wp_localize_script('mbt-header', 'mbtHeader', [
        'cart_nonce'  => wp_create_nonce('wc_store_api'),
        'cart_url'    => function_exists('wc_get_cart_url') ? wc_get_cart_url() : home_url('/carro/'),
        'catalog_url' => home_url('/catalogo/'),
        'nonce'       => wp_create_nonce('wp_rest'),
    ]);
}
