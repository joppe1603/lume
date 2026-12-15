import shop from '@/woocommerce/mu/ma-shop.json'
export const merchant = { ...shop, dial: 'tel:' + shop.phone.replaceAll(' ', '') }
export const returnNotice = shop.returnAddress
  ? 'Je kunt retourneren aan Clamz, ' + shop.returnAddress + '.'
  : 'Het Nederlandse retouradres is nog niet bevestigd. De verkoop blijft tot die tijd gesloten.'
export const shippingText =
  'Selfnamed verzendt vanuit Letland naar één Nederlands adres. De verwerking en standaardbezorging duren naar verwachting zes werkdagen vanaf de start bij Selfnamed. De levertermijn loopt vanaf de koop en is maximaal 30 dagen.'
export const rightsShort =
  'Je hebt 14 dagen bedenktijd vanaf de dag na ontvangst. Bij een gewone retour betaal je de portokosten van de vervoerder. Bij een fout of gebrek zijn de noodzakelijke retourkosten voor ons.'
