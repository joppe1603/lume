<?php
/** MAUYI · native WooCommerce receipt, with identical HTML and plain content. */
defined('ABSPATH') || exit;
if (empty($order)||empty($email))return;
$final=ma_is_balance_confirmation($order,$email);
if (!$final && !ma_is_deposit_confirmation($order,$email))return;
$total=(int)round(100*(float)$order->get_total());
$amount=(int)round(100*(float)$order->get_meta('_awcdp_deposits_deposit_amount'));
$format=static fn($cents)=>'€'.number_format($cents/100,2,',','.');
$copy='Je hoeft nu niets meer te betalen. Wij sturen je pas na levering een betaalverzoek voor het resterende bedrag.';
if ($order->get_currency()==='EUR' && $amount>0 && $amount*2===$total) {
    $copy='Je hebt '.$format($amount).' van '.$format($total).' betaald. Je hoeft nu niets te doen. Pas na levering krijg je een betaalverzoek voor de overige '.$format($total-$amount).'.';
}
if ($final) {
    $email_heading='Je bestelling is volledig betaald';
    $copy='We hebben de laatste '.$format($total-$amount).' ontvangen. Daarmee heb je in totaal '.$format($total).' betaald. Er staat niets meer open.';
}
if($plain_text) {
    echo wp_strip_all_tags($email_heading)."\n\n".$copy."\n\n";
} else {
    do_action('woocommerce_email_header',$email_heading,$email);
    echo '<p>'.esc_html($copy).'</p>';
}
do_action('woocommerce_email_order_details',$order,false,$plain_text,$email);
do_action('woocommerce_email_order_meta',$order,false,$plain_text,$email);
do_action('woocommerce_email_customer_details',$order,false,$plain_text,$email);
if($plain_text)echo "\nVragen over je bestelling? Mail hallo@mauyi.nl en vermeld je bestelnummer.\n";
else {
    echo '<p>Vragen over je bestelling? Mail <a href="mailto:hallo@mauyi.nl">hallo@mauyi.nl</a> en vermeld je bestelnummer.</p>';
    do_action('woocommerce_email_footer',$email);
}
