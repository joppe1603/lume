<?php
/** Plugin Name: MAUYI bestelberichten */
defined('ABSPATH') || exit;

// Keep the native order tables, payment URLs, customer notes and existing mail transport.
function mauyi_order_mail_titles() {
    return [
        'awcdp_deposit_paid'        => ['Je aanbetaling is ontvangen', 'Je aanbetaling is ontvangen'],
        'customer_processing_order' => ['Bedankt voor je bestelling', 'Je bestelling is ontvangen'],
        'customer_note'             => ['Nieuws over je bestelling', 'Een update over je bestelling'],
        'customer_completed_order'  => ['Je bestelling is afgerond', 'Je bestelling is afgerond'],
        'customer_on_hold_order'    => ['Betaling nog niet bevestigd', 'We wachten op de betaalbevestiging'],
        'customer_failed_order'     => ['De betaling is niet gelukt', 'Je betaling is niet gelukt'],
        'customer_invoice'          => ['Je besteloverzicht', 'Je besteloverzicht'],
    ];
}

function mauyi_order_mail_title($email, $fallback) {
    if (function_exists('ma_is_balance_confirmation') && ma_is_balance_confirmation($email->object??null,$email)) {
        return 'Je bestelling is volledig betaald';
    }
    if ($email->id === 'customer_invoice' && $email->object instanceof WC_Order && $email->object->needs_payment()) {
        return 'Je betaalverzoek';
    }
    if ($email->id !== 'customer_note') return $fallback;
    $note = (string) ($email->customer_note ?? '');
    if (str_starts_with($note, 'Je bestelling is verzonden.')) return 'Je pakket is onderweg';
    if (str_starts_with($note, 'Je bestelling is geleverd. Je openstaande restbetaling bedraagt ')) {
        return 'Je tweede betaling';
    }
    return $fallback;
}

function mauyi_order_mail_default($email, $field) {
    if (!($email instanceof WC_Email) || !str_starts_with(get_locale(), 'nl')) return false;
    $settings = (array) get_option($email->get_option_key(), []);
    return !array_key_exists($field, $settings) || ($field !== 'additional_content' && $settings[$field] === '');
}

foreach (mauyi_order_mail_titles() as $mauyi_kind => [$mauyi_heading, $mauyi_subject]) {
    add_filter('woocommerce_email_heading_' . $mauyi_kind, static function ($heading, $order, $email) use ($mauyi_heading) {
        return mauyi_order_mail_default($email, 'heading') ? mauyi_order_mail_title($email, $mauyi_heading) : $heading;
    }, 10, 3);

    add_filter('woocommerce_email_subject_' . $mauyi_kind, static function ($subject, $order, $email) use ($mauyi_subject) {
        if (!($order instanceof WC_Order) || !mauyi_order_mail_default($email, 'subject')) return $subject;
        $number = sanitize_text_field($order->get_order_number());
        return 'MAUYI · ' . mauyi_order_mail_title($email, $mauyi_subject) . ' (#' . $number . ')';
    }, 10, 3);

    add_filter('woocommerce_email_additional_content_' . $mauyi_kind, static function ($text, $order, $email) {
        if (!mauyi_order_mail_default($email, 'additional_content')) return $text;
        return 'Heb je een vraag? Mail ons op <a href="mailto:hallo@mauyi.nl">hallo@mauyi.nl</a> en vermeld je bestelnummer.';
    }, 10, 3);
}
unset($mauyi_kind, $mauyi_heading, $mauyi_subject);

function mauyi_order_mail_copy($translation, $original) {
    static $copy = [
        'Just to let you know &mdash; we’ve received your order, and it is now being processed.' => 'We hebben je bestelling ontvangen. Zodra je pakket onderweg is, mailen we je de verzendgegevens.',
        'Here’s a reminder of what you’ve ordered:' => 'Controleer hieronder of je gegevens kloppen.',
        'The following note has been added to your order:' => '',
        'As a reminder, here are your order details:' => '',
        'We have finished processing your order.' => 'We hebben je bestelling verwerkt. Bedankt dat je voor MAUYI koos.',
        'We’ve received your order and it’s currently on hold until we can confirm your payment has been processed.' => 'Je bestelling is bij ons binnen. We wachten nog op de bevestiging van je betaling.',
        "Unfortunately, we couldn't complete your order due to an issue with your payment method." => 'Je betaling is niet afgerond.',
        "If you'd like to continue with your purchase, please return to %s and try a different method of payment." => 'Zie je al een afschrijving? Neem dan eerst contact op met %s. Anders kun je opnieuw afrekenen.',
        'Your order details are as follows:' => 'Je vindt de gegevens van je bestelling hieronder.',
        'An order has been created for you on %1$s. Your order details are below, with a link to make payment when you’re ready: %2$s' => 'Hieronder zie je welk bedrag je nog aan %1$s betaalt. %2$s',
        'Pay for this order' => 'Ga naar de betaling',
        'Free!' => '€0,00',
    ];
    return $copy[$original] ?? $translation;
}

function mauyi_order_mail_date() {
    return 'j F Y';
}

function mauyi_order_mail_footer($text) {
    return $text . "\n\n" . '<a href="https://mauyi.nl/retourbeleid">Verzending en retour</a> &nbsp; · &nbsp; <a href="https://mauyi.nl/community">Contact</a>';
}

// Some gateway versions inject checkout-only hidden inputs in the shared
// order-item hook, even when WooCommerce requests plain text. Limit the
// cleanup to the email table. Never change fields on payment pages.
add_filter('woocommerce_email_order_items_table', static function ($table) {
    return preg_replace('~<input\b(?=[^>]*\btype=["\']hidden["\'])(?=[^>]*\bname=["\']mollie-[^"\']+["\'])[^>]*>~i','',$table);
}, 99);

// WordPress esc_url() may encode the ampersand in plain-text invoices.
// Decode only our payment links. The HTML version keeps its escaped attributes.
add_filter('woocommerce_mail_content', static function ($content) {
    if (stripos($content,'<html') !== false || !str_contains($content,'/afrekenen/order-pay')) return $content;
    return preg_replace_callback('~https://mauyi\.nl/kassa/afrekenen/order-pay(?:/[0-9]+)?/?\?[^\s<>"\']+~i',
        static fn($match)=>str_replace(['&#38;','&#038;','&amp;'],'&',$match[0]),$content);
}, 20);

function mauyi_order_mail_image($html, $item) {
    if (!($item instanceof WC_Order_Item_Product) || !($product = $item->get_product())) return $html;
    $name = ['MAU-JELLY-30'=>'serum','MAU-MILK-190'=>'melk','MAU-DAY-50'=>'creme'][$product->get_sku()] ?? null;
    if (!$name) return $html;
    // The accessible name is already in the adjacent native order cell.
    return '<img src="https://mauyi.nl/mail/jelly-01/bon-'.$name.'.jpg" alt="" width="58" style="border:0;width:58px;height:auto;display:block;margin:0 10px 0 0">';
}

function mauyi_order_mail_header($doc, $xpath, $email) {
    if (!($email->object instanceof WC_Order) || !isset(mauyi_order_mail_titles()[$email->id]) || !str_starts_with(get_locale(),'nl')) return;
    $header = $xpath->query('//*[@id="header_wrapper"]')->item(0);
    $headline = $xpath->query('//*[@id="header_wrapper"]/h1')->item(0);
    if (!$header || !$headline) return;
    $serum=false;
    foreach ($email->object->get_items() as $item) {
        if ($item instanceof WC_Order_Item_Product && ($product = $item->get_product()) && $product->get_sku()==='MAU-JELLY-30') {
            $serum=true; break;
        }
    }
    $isDispatch = $email->id==='customer_note' && str_starts_with((string)($email->customer_note ?? ''),'Je bestelling is verzonden.');
    $photo = $serum && ($isDispatch || in_array($email->id,['awcdp_deposit_paid','customer_processing_order','customer_completed_order'],true)) && mauyi_order_mail_default($email,'heading');
    $number = sanitize_text_field($email->object->get_order_number());
    $strap = $doc->createElement('p');
    $strap->appendChild($doc->createTextNode('BESTELLING  #'.$number));
    $strap->setAttribute('style','margin:0 0 12px;font:600 11px/1.35 Arial,Helvetica,sans-serif;letter-spacing:1.55px;color:#213e4e;text-align:left;overflow-wrap:anywhere;');
    $header->insertBefore($strap,$headline);
    if ($photo) {
        $asset = 'https://mauyi.nl/mail/jelly-01/water.jpg';
        $header->setAttribute('class',trim($header->getAttribute('class').' mauyi-water'));
        $header->setAttribute('background',$asset);
        $header->setAttribute('style',$header->getAttribute('style').';background-color:#dbe8f2;background-image:url('.$asset.');background-size:cover;background-position:center center;background-repeat:no-repeat;');
        $headline->setAttribute('style',$headline->getAttribute('style').';max-width:52%;background-color:transparent;');
    }
    $headline->removeAttribute('bgcolor');
}

// Instructions are part of the service message, only for products the customer bought.
add_action('woocommerce_email_after_order_table', static function ($order,$admin,$plain,$email=null) {
    if ($admin || !($email instanceof WC_Email) || $email->id!=='customer_completed_order' || !($order instanceof WC_Order) || !str_starts_with(get_locale(),'nl')) return;
    $bought = [];
    foreach ($order->get_items() as $item) {
        if ($item instanceof WC_Order_Item_Product && ($product=$item->get_product())) $bought[$product->get_sku()]=true;
    }
    if (empty($bought['MAU-JELLY-30'])) return;
    $tips = [];
    if (!empty($bought['MAU-MILK-190'])) $tips[] = 'Masseer de reinigingsmelk in, spoel af en dep je gezicht droog.';
    $tips[] = 'Verdeel een dun laagje Jelly Serum over je schone gezicht.';
    $tips[] = !empty($bought['MAU-DAY-50']) ? 'Breng daarna de dagcrème aan. Gebruik overdag ook je eigen zonbescherming.' : 'Voelt de gel niet meer nat aan? Dan kan je eigen crème erover.';
    $text=implode(' ',$tips);
    if ($plain) { echo "\nZo gebruik je het serum\n".$text."\n\n"; return; }
    echo '<div class="ma-order-tip" style="background-color:#e5eefc;padding:22px;margin:12px 0 26px"><h2>Zo gebruik je het serum</h2><p style="margin:0">'.esc_html($text).'</p></div>';
}, 12, 4);

// Limit language and date filters to the outer customer template, including its nested partials.
function mauyi_order_mail_scope($template, $args) {
    $email = $args['email'] ?? null;
    return $email instanceof WC_Email && str_starts_with(get_locale(), 'nl')
        && isset(mauyi_order_mail_titles()[$email->id])
        && in_array($template, [$email->template_html, $email->template_plain], true);
}
add_action('woocommerce_before_template_part', static function ($template, $path, $file, $args) {
    if (!mauyi_order_mail_scope($template, $args)) return;
    add_filter('woocommerce_order_item_thumbnail', 'mauyi_order_mail_image', 20, 2);
    add_filter('gettext_woocommerce', 'mauyi_order_mail_copy', 20, 2);
    add_filter('woocommerce_date_format', 'mauyi_order_mail_date');
    if (empty($args['plain_text'])) add_filter('woocommerce_email_footer_text', 'mauyi_order_mail_footer', 20);
}, 10, 4);
add_action('woocommerce_after_template_part', static function ($template, $path, $file, $args) {
    if (!mauyi_order_mail_scope($template, $args)) return;
    remove_filter('woocommerce_order_item_thumbnail', 'mauyi_order_mail_image', 20);
    remove_filter('gettext_woocommerce', 'mauyi_order_mail_copy', 20);
    remove_filter('woocommerce_date_format', 'mauyi_order_mail_date');
    remove_filter('woocommerce_email_footer_text', 'mauyi_order_mail_footer', 20);
}, 10, 4);

add_filter('woocommerce_email_styles', static function ($css, $email) {
    $file = __DIR__ . '/mauyi-email.css';
    if (!($email instanceof WC_Email) || !$email->is_customer_email() || !is_readable($file)) return $css;
    return $css . "\n" . file_get_contents($file);
}, 20, 2);

// Touch the rendered customer message only. Leave order data, note text and payment URLs intact.
add_action('woocommerce_emogrifier', static function ($inliner, $email) {
    if (!($email instanceof WC_Email) || !$email->is_customer_email()) return;
    $doc = $inliner->getDomDocument();
    $xpath = new DOMXPath($doc);

    mauyi_order_mail_header($doc,$xpath,$email);
    // Checkout-only form fields from Mollie's order-item hook do not belong in emails.
    foreach ($xpath->query('//input[@type="hidden" and starts-with(@name, "mollie-")]') as $field) {
        $field->parentNode->removeChild($field);
    }

    $wordmark = $xpath->query('//*[@id="template_header_image"]//p[@class="email-logo-text"]/a')->item(0);
    if ($wordmark && trim($wordmark->textContent) === 'MAUYI') {
        $mark = $doc->createElement('img');
        $mark->setAttribute('alt', '');
        $mark->setAttribute('src', 'https://mauyi.nl/logo.png');
        $mark->setAttribute('width', '22');
        $mark->setAttribute('height', '22');
        $mark->setAttribute('style', 'width:22px;height:22px;vertical-align:-1px;margin:0 7px 0 0;border:0;border-radius:50%');
        $wordmark->insertBefore($mark, $wordmark->firstChild);
    }

    if ($email->id !== 'customer_note' || !str_starts_with(get_locale(), 'nl')) return;
    foreach ($xpath->query('//div[@class="email-introduction"]/p[not(node())]') as $empty) {
        $empty->parentNode->removeChild($empty);
    }
    $note = (string) ($email->customer_note ?? '');
    if (!str_starts_with($note, 'Je bestelling is geleverd. Je openstaande restbetaling bedraagt ')) return;
    $links = $xpath->query('//blockquote//a[starts-with(@href,"https://mauyi.nl/kassa/afrekenen/order-pay/")]');
    foreach ($links as $link) {
        if (trim($link->textContent) !== $link->getAttribute('href')) continue;
        $caption = 'Betaal het resterende bedrag';
        $lead = $link->previousSibling;
        if ($lead instanceof DOMText && preg_match('/restbetaling bedraagt (EUR|€)([0-9.]+,[0-9]{2})\. Je kunt deze voldoen via\s*$/u', $lead->data, $match)) {
            $amount = '€' . $match[2];
            $caption = 'Betaal ' . $amount;
            $lead->data = 'Je bestelling is geleverd. Van het totaalbedrag hieronder staat nog ' . $amount . ' open.';
        }
        $link->textContent = $caption;
        $link->setAttribute('style', 'display:block;color:#ffffff;background-color:#10263d;padding:17px 10px;border-radius:45px;text-decoration:none;text-align:center;font-family:Arial,Helvetica,sans-serif;font-weight:bold;line-height:125%;margin:16px 0 0');
    }
}, 20, 2);
