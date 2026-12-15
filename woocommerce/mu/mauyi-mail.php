<?php
/** Plugin Name: MAUYI bestelmail */
defined('ABSPATH') || exit;

function mauyi_mail_transport_ready() {
    $file='/run/mauyi-secrets/resend';
    return is_readable($file) && trim((string)file_get_contents($file))!=='';
}

add_action('phpmailer_init', function ($mail) {
    $mail->isSMTP();
    $mail->Host = 'smtp.resend.com';
    $mail->Port = 587;
    $mail->SMTPAuth = true;
    $mail->SMTPSecure = 'tls';
    $mail->Username = 'resend';
    $file = '/run/mauyi-secrets/resend';
    $mail->Password = is_readable($file) ? trim(file_get_contents($file)) : '';
    $mail->Timeout = 12;
    $mail->setFrom('hallo@mauyi.nl', 'MAUYI', false);
});

add_filter('woocommerce_mail_content', function ($html) {
    $host = 'https://mauyi-winkel.13-140-207-204.sslip.io';
    return str_replace(
        [$host.'/wp-content/uploads/', 'href="'.$host.'/"', 'href="'.$host.'"'],
        ['https://mauyi.nl/kassa/wp-content/uploads/', 'href="https://mauyi.nl/"', 'href="https://mauyi.nl/"'],
        $html
    );
});
