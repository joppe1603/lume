<?php
/** After local wp-load.php with WooCommerce, AWCDP and the staged MAUYI mu-plugins.
 * No database writes to orders or products and no e-mail, network or payment.
 */
if (PHP_SAPI!=='cli'||!defined('ABSPATH')||wp_get_environment_type()!=='local')exit(1);
$fail=static function(){ throw new RuntimeException('Prohibited external operation or persistent order in local receipts.'); };
foreach(['pre_wp_mail','pre_http_request','woocommerce_before_order_object_save','woocommerce_before_order_item_object_save','woocommerce_before_product_object_save'] as $hook)add_filter($hook,$fail,-999999);
$check=static function($ok,$message){ if(!$ok)throw new RuntimeException($message); };
$check(ma_legal_current(),'The approved terms are missing');
$shop=ma_legal_shop();
$names=['MAU-JELLY-30'=>'Jelly Serum · 30 ml','MAU-MILK-190'=>'Reinigingsmelk · 190 ml','MAU-DAY-50'=>'Dagcrème · 50 ml'];
$emails=[];
foreach(WC()->mailer()->get_emails() as $message)$emails[$message->id]=$message;
$checks=0;$sample=[];
foreach(array_keys(MAUYI_JELLY_PACKS) as $pack)foreach(array_keys(MAUYI_ADDONS) as $extras)foreach(['deposit','full'] as $plan) {
    $deposit=$plan==='deposit';
    $email=$emails[$deposit?'awcdp_deposit_paid':'customer_processing_order'];
    $order=new class extends WC_Order {public function get_order_number(){return 'VOORBEELD';}};
    $order->set_address(['first_name'=>'Robin','country'=>'NL','email'=>'voorbeeld@example.invalid'],'billing');
    $order->set_date_created(strtotime('2026-12-15 09:00:00 UTC'));
    $order->set_currency('EUR');
    $order->set_order_key('wc_order_local_example');
    $order->set_status($deposit?'partially-paid':'processing');
    $order->update_meta_data('_mauyi_sale_plan',$plan);
    $order->update_meta_data('_mauyi_sale_terms',$shop['version']);
    $order->update_meta_data('_mauyi_sale_terms_hash',$shop['termsSha256']);
    $total=mauyi_basket_total($pack,$extras);
    $order->set_total($total);
    if($deposit){
        $order->update_meta_data('_awcdp_deposits_order_has_deposit','yes');
        $order->update_meta_data('_awcdp_deposits_deposit_amount',$total/2);
        $order->update_meta_data('_awcdp_deposits_second_payment',$total/2);
        $order->update_meta_data('_awcdp_deposits_second_payment_paid','no');
        $order->update_meta_data('_awcdp_deposits_deposit_paid','yes');
    }
    foreach(mauyi_basket($pack,$extras) as $sku=>$line){
        $product=new WC_Product_Simple();
        $product->set_name($names[$sku]);
        $product->set_sku($sku);
        $item=new class extends WC_Order_Item_Product {
            public $fixture;
            public function get_product(){return $this->fixture;}
        };
        $item->fixture=$product;
        $item->set_name($names[$sku]);
        $item->set_quantity($line['quantity']);
        $item->set_total($line['unit']*$line['quantity']);
        $item->set_subtotal($line['unit']*$line['quantity']);
        $order->add_item($item);
    }
    $email->object=$order;
    $email->placeholders['{order_number}']='VOORBEELD';
    $email->placeholders['{awcdp_payment_link}']='<a href="https://voorbeeld.invalid/TE-VROEG">Betaal nu</a>';
    $html=apply_filters('woocommerce_mail_content',$email->style_inline($email->get_content_html()));
    $plain=apply_filters('woocommerce_mail_content',html_entity_decode(wp_strip_all_tags($email->get_content_plain()),ENT_QUOTES|ENT_HTML5,'UTF-8'));
    $sum='€'.number_format($total,2,',','.');
    $half='€'.number_format($total/2,2,',','.');
    foreach(['html'=>$html,'plain'=>$plain] as $format=>$message) {
        $text=html_entity_decode(wp_strip_all_tags($message),ENT_QUOTES|ENT_HTML5,'UTF-8');
        foreach(['Jelly Serum','Clamz',$shop['kvk'],$shop['vat'],$shop['returnAddress'],'Selfnamed','14 dagen','We aanvaarden je bestelling'] as $label)
            $check(str_contains($text,$label),'Missing purchase information in '.$plan.' '.$format.' ('.strlen($label).')');
        $check(str_contains($message,'https://mauyi.nl/herroepen'),'Withdrawal link');
        $check(!str_contains($message,'TE-VROEG')&&!str_contains($message,'pay_for_order')&&!str_contains($message,'/order-pay/'),'Premature payment link');
        $check(!str_contains($message,'<input')&&!str_contains($message,'{awcdp_'),'Raw field in confirmation');
        if ($deposit) {
            $check(!str_contains($text,'Future payments')&&!str_contains($text,'Deposit Amount'),'Untranslated instalments');
            $trim=preg_replace('/\s+/u','',$text);
            $check(str_contains($trim,'Nalevering'.$half)||str_contains($trim,'Nalevering:'.$half),'Wrong remaining balance in the table');
        }
        if($deposit)$check(str_contains($text,"Je hebt $half van $sum betaald.")&&str_contains($text,"Pas na levering krijg je een betaalverzoek voor de overige $half."),'Amounts or time of second payment');
        else $check(!str_contains($text,'overige €'),'Unnecessary payment request');
    }
    $attachments=$email->get_attachments();
    $check(count($attachments)===1&&hash_file('sha256',reset($attachments))===$shop['termsSha256'],'Expected exactly one correct attachment');
    $check(count(ma_sale_attachments($attachments,$email->id,$order))===1,'Attachment deduplication');
    $check(!$order->get_id()&&!$item->get_id()&&!$product->get_id(),'Unexpected persistent ID');
    if($pack==='single'&&$extras==='none')$sample[$plan]=['text'=>$plain,'html'=>$html];
    $checks++;
}
$check($checks===24,'Missing confirmation');
echo 'PASS WordPress '.get_bloginfo('version').' · WooCommerce '.WC_VERSION.' · '.get_locale().' · 24/24 purchase confirmations in HTML and text.'.PHP_EOL;
echo 'PASS 12 deposits with correct amounts, no immediate second payment link. 12 paid in full. Return address, cancellation link, one verified attachment in each.'.PHP_EOL;
echo 'PASS No payment, saved order, email delivery or supplier request.'.PHP_EOL;
