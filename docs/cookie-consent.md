# Cookie banner check

Fresh headless Chrome profile, no stored consent. Run with `node tests/cookie-banner.js`.

| Page | Width | Banner | Accept px | Reject px | Weight | Size | Same row and weight | Trackers before | Trackers after Reject | Tracker hosts after Accept |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| index.html | 390 | yes | 117×32 | 117×32 | 700 | 13.6px | yes | none | none | www.googletagmanager.com, www.google-analytics.com |
| packages.html | 390 | yes | 117×32 | 117×32 | 700 | 13.6px | yes | none | none | www.googletagmanager.com, www.google-analytics.com |
| destinations.html | 390 | yes | 117×32 | 117×32 | 700 | 13.6px | yes | none | none | www.googletagmanager.com, www.google-analytics.com |
| contact.html | 390 | yes | 117×32 | 117×32 | 700 | 13.6px | yes | none | none | www.googletagmanager.com, www.google-analytics.com |
| enquiry.html | 390 | yes | 117×32 | 117×32 | 700 | 13.6px | yes | none | none | www.googletagmanager.com, www.google-analytics.com |
| privacy.html | 390 | yes | 117×32 | 117×32 | 700 | 13.6px | yes | none | none | www.googletagmanager.com, www.google-analytics.com |
| cookies.html | 390 | yes | 117×32 | 117×32 | 700 | 13.6px | yes | none | none | www.googletagmanager.com, www.google-analytics.com |
| complaints.html | 390 | yes | 117×32 | 117×32 | 700 | 13.6px | yes | none | none | www.googletagmanager.com, www.google-analytics.com |
| index.html | 1280 | yes | 123×40 | 123×40 | 700 | 13.6px | yes | none | none | www.googletagmanager.com, www.google-analytics.com |
| packages.html | 1280 | yes | 123×40 | 123×40 | 700 | 13.6px | yes | none | none | www.googletagmanager.com, www.google-analytics.com |
| destinations.html | 1280 | yes | 123×40 | 123×40 | 700 | 13.6px | yes | none | none | www.googletagmanager.com, www.google-analytics.com |
| contact.html | 1280 | yes | 123×40 | 123×40 | 700 | 13.6px | yes | none | none | www.googletagmanager.com, www.google-analytics.com |
| enquiry.html | 1280 | yes | 123×40 | 123×40 | 700 | 13.6px | yes | none | none | www.googletagmanager.com, www.google-analytics.com |
| privacy.html | 1280 | yes | 123×40 | 123×40 | 700 | 13.6px | yes | none | none | www.googletagmanager.com, www.google-analytics.com |
| cookies.html | 1280 | yes | 123×40 | 123×40 | 700 | 13.6px | yes | none | none | www.googletagmanager.com, www.google-analytics.com |
| complaints.html | 1280 | yes | 123×40 | 123×40 | 700 | 13.6px | yes | none | none | www.googletagmanager.com, www.google-analytics.com |

Accept all may request Google Analytics, because that measurement id is set. No Meta or TikTok loader is in the build, and the HubSpot embed is not on any page.

localStorage before a choice is empty. After Reject all the only new key is `tnt-consent`, with analytics and marketing false. After Accept all the same key has both true. No non-essential cookies were set before a choice or after Reject all. Google Analytics cookies (`_ga`, `_ga_T3VGVEDZ7V`) appear only after Accept all.

## Storage and cookies

- index.html at 390: localStorage before `none`; cookies before `none`. After Reject all, localStorage `tnt-consent`; cookies `none`. After Accept all, localStorage `tnt-consent`; cookies `_ga_T3VGVEDZ7V@127.0.0.1, _ga@127.0.0.1`.
- packages.html at 390: localStorage before `none`; cookies before `none`. After Reject all, localStorage `tnt-consent`; cookies `none`. After Accept all, localStorage `tnt-consent`; cookies `_ga_T3VGVEDZ7V@127.0.0.1, _ga@127.0.0.1`.
- destinations.html at 390: localStorage before `none`; cookies before `none`. After Reject all, localStorage `tnt-consent`; cookies `none`. After Accept all, localStorage `tnt-consent`; cookies `_ga_T3VGVEDZ7V@127.0.0.1, _ga@127.0.0.1`.
- contact.html at 390: localStorage before `none`; cookies before `none`. After Reject all, localStorage `tnt-consent`; cookies `none`. After Accept all, localStorage `tnt-consent`; cookies `_ga_T3VGVEDZ7V@127.0.0.1, _ga@127.0.0.1`.
- enquiry.html at 390: localStorage before `none`; cookies before `none`. After Reject all, localStorage `tnt-consent`; cookies `none`. After Accept all, localStorage `tnt-consent`; cookies `_ga_T3VGVEDZ7V@127.0.0.1, _ga@127.0.0.1`.
- privacy.html at 390: localStorage before `none`; cookies before `none`. After Reject all, localStorage `tnt-consent`; cookies `none`. After Accept all, localStorage `tnt-consent`; cookies `_ga_T3VGVEDZ7V@127.0.0.1, _ga@127.0.0.1`.
- cookies.html at 390: localStorage before `none`; cookies before `none`. After Reject all, localStorage `tnt-consent`; cookies `none`. After Accept all, localStorage `tnt-consent`; cookies `_ga_T3VGVEDZ7V@127.0.0.1, _ga@127.0.0.1`.
- complaints.html at 390: localStorage before `none`; cookies before `none`. After Reject all, localStorage `tnt-consent`; cookies `none`. After Accept all, localStorage `tnt-consent`; cookies `_ga_T3VGVEDZ7V@127.0.0.1, _ga@127.0.0.1`.
- index.html at 1280: localStorage before `none`; cookies before `none`. After Reject all, localStorage `tnt-consent`; cookies `none`. After Accept all, localStorage `tnt-consent`; cookies `_ga_T3VGVEDZ7V@127.0.0.1, _ga@127.0.0.1`.
- packages.html at 1280: localStorage before `none`; cookies before `none`. After Reject all, localStorage `tnt-consent`; cookies `none`. After Accept all, localStorage `tnt-consent`; cookies `_ga_T3VGVEDZ7V@127.0.0.1, _ga@127.0.0.1`.
- destinations.html at 1280: localStorage before `none`; cookies before `none`. After Reject all, localStorage `tnt-consent`; cookies `none`. After Accept all, localStorage `tnt-consent`; cookies `_ga_T3VGVEDZ7V@127.0.0.1, _ga@127.0.0.1`.
- contact.html at 1280: localStorage before `none`; cookies before `none`. After Reject all, localStorage `tnt-consent`; cookies `none`. After Accept all, localStorage `tnt-consent`; cookies `_ga_T3VGVEDZ7V@127.0.0.1, _ga@127.0.0.1`.
- enquiry.html at 1280: localStorage before `none`; cookies before `none`. After Reject all, localStorage `tnt-consent`; cookies `none`. After Accept all, localStorage `tnt-consent`; cookies `_ga_T3VGVEDZ7V@127.0.0.1, _ga@127.0.0.1`.
- privacy.html at 1280: localStorage before `none`; cookies before `none`. After Reject all, localStorage `tnt-consent`; cookies `none`. After Accept all, localStorage `tnt-consent`; cookies `_ga_T3VGVEDZ7V@127.0.0.1, _ga@127.0.0.1`.
- cookies.html at 1280: localStorage before `none`; cookies before `none`. After Reject all, localStorage `tnt-consent`; cookies `none`. After Accept all, localStorage `tnt-consent`; cookies `_ga_T3VGVEDZ7V@127.0.0.1, _ga@127.0.0.1`.
- complaints.html at 1280: localStorage before `none`; cookies before `none`. After Reject all, localStorage `tnt-consent`; cookies `none`. After Accept all, localStorage `tnt-consent`; cookies `_ga_T3VGVEDZ7V@127.0.0.1, _ga@127.0.0.1`.

## Network requests

### index.html at 390

Before any choice:

- http://127.0.0.1:8795/index.html
- http://127.0.0.1:8795/fonts/source-sans-400.woff2
- http://127.0.0.1:8795/fonts/source-sans-700.woff2
- http://127.0.0.1:8795/fonts/fraunces-600.woff2
- http://127.0.0.1:8795/images/preview/hero-resort-1200.avif
- http://127.0.0.1:8795/css/tokens.css
- http://127.0.0.1:8795/css/site.css
- http://127.0.0.1:8795/css/preview-phase1.css
- http://127.0.0.1:8795/images/opt/logo-128.webp
- http://127.0.0.1:8795/js/config.js
- http://127.0.0.1:8795/js/source-phrases.js
- http://127.0.0.1:8795/js/logic.js
- http://127.0.0.1:8795/js/consent.js
- http://127.0.0.1:8795/js/vendor/qrcode.js
- http://127.0.0.1:8795/js/site.js
- http://127.0.0.1:8795/js/forms.js
- http://127.0.0.1:8795/js/matchmaker.js
- http://127.0.0.1:8795/js/deals-feed.js
- http://127.0.0.1:8795/js/website-packages.js
- https://staging.tripntravel.co.uk/.netlify/functions/marketing-packages?public=1
- http://127.0.0.1:8795/images/preview/tr-slides-pool-800.avif
- http://127.0.0.1:8795/images/opt/favicon-32.png
- https://tntsalesai.netlify.app/.netlify/functions/website-content
- http://127.0.0.1:8795/js/package-cards.js?v=20261215
- http://127.0.0.1:8795/images/packages/madrid-eurostars-gran-madrid.jpg
- http://127.0.0.1:8795/images/packages/valencia-hotel-ilunion-valencia-4.jpg
- http://127.0.0.1:8795/images/packages/barcelona-hotel-sb-win.jpg
- http://127.0.0.1:8795/images/packages/gran-canaria-apartments-livvo-koala-garden.jpg
- http://127.0.0.1:8795/images/packages/dalaman-prime-beach-hotel.jpg
- http://127.0.0.1:8795/images/packages/oludeniz-oludeniz-beach-resort-by-z-hotels.jpg
- http://127.0.0.1:8795/images/packages/ozdere-paloma-pasha.jpg
- http://127.0.0.1:8795/images/packages/altinkum-aquasis-deluxe-resort-and-spa.jpg

After Reject all (requests started by the click):

- (none)

After Accept all (requests started by the click):

- https://www.googletagmanager.com/gtag/js?id=G-T3VGVEDZ7V
- https://www.google-analytics.com/g/collect?v=2&tid=G-T3VGVEDZ7V&gtm=45je6cg1v9224426056za208zd9224426056xf1&_p=1798481268059&gcd=13l3l3l3l1l1&npa=0&dma=0&cid=694555187.1798481268&frm=0&ngs=1&pscdl=noapi&rcb=16&sr=390x844&uaa=x86&uab=64&uafvl=Not-A.Brand%3B99.0.0.0%7CGoogle%2520Chrome%3B157.0.8103.50%7CChromium%3B157.0.8103.50&uam=&uamb=0&uap=Linux&uapv=&uaw=0&ul=en-us&_s=1&tag_exp=115938466~115938469~120213116~120385422~125040403~125040411&sid=1798481268&sct=1&seg=0&dl=http%3A%2F%2F127.0.0.1%2Findex.html&dt=Holidays%20planned%20for%20you%2C%20on%20WhatsApp%20%7C%20Trip%20N%20Travel&en=page_view&_fv=1&_nsi=1&_ss=1&_ee=1&tfd=1487

### packages.html at 390

Before any choice:

- http://127.0.0.1:8795/packages.html
- http://127.0.0.1:8795/fonts/source-sans-400.woff2
- http://127.0.0.1:8795/fonts/source-sans-700.woff2
- http://127.0.0.1:8795/fonts/fraunces-600.woff2
- http://127.0.0.1:8795/images/photos/packages.avif
- http://127.0.0.1:8795/css/tokens.css
- http://127.0.0.1:8795/css/site.css
- http://127.0.0.1:8795/images/opt/logo-160.webp
- http://127.0.0.1:8795/js/config.js
- http://127.0.0.1:8795/js/source-phrases.js
- http://127.0.0.1:8795/js/logic.js
- http://127.0.0.1:8795/js/consent.js
- http://127.0.0.1:8795/js/vendor/qrcode.js
- http://127.0.0.1:8795/js/site.js
- http://127.0.0.1:8795/js/forms.js
- http://127.0.0.1:8795/js/matchmaker.js
- http://127.0.0.1:8795/js/deals-feed.js
- http://127.0.0.1:8795/js/website-packages.js
- https://staging.tripntravel.co.uk/.netlify/functions/marketing-packages?public=1
- http://127.0.0.1:8795/images/photos/adventure.avif
- http://127.0.0.1:8795/images/photos/heritage.avif
- http://127.0.0.1:8795/images/photos/romantic.avif
- http://127.0.0.1:8795/images/photos/flights.avif
- http://127.0.0.1:8795/images/opt/favicon-32.png
- https://tntsalesai.netlify.app/.netlify/functions/website-content
- http://127.0.0.1:8795/js/package-cards.js?v=20261215

After Reject all (requests started by the click):

- (none)

After Accept all (requests started by the click):

- https://www.googletagmanager.com/gtag/js?id=G-T3VGVEDZ7V
- https://www.google-analytics.com/g/collect?v=2&tid=G-T3VGVEDZ7V&gtm=45je6cg1v9224426056za208zd9224426056xf1&_p=1798481275375&gcd=13l3l3l3l1l1&npa=0&dma=0&cid=137791153.1798481276&frm=0&ngs=1&pscdl=noapi&rcb=9&sr=390x844&uaa=x86&uab=64&uafvl=Not-A.Brand%3B99.0.0.0%7CGoogle%2520Chrome%3B157.0.8103.50%7CChromium%3B157.0.8103.50&uam=&uamb=0&uap=Linux&uapv=&uaw=0&ul=en-us&_s=1&tag_exp=115938465~115938469~120213116~120385422~125040403~125040411&sid=1798481275&sct=1&seg=0&dl=http%3A%2F%2F127.0.0.1%2Fpackages.html&dt=Holiday%20Packages%20%7C%20Trip%20N%20Travel&en=page_view&_fv=1&_nsi=1&_ss=1&_ee=1&tfd=1232

### destinations.html at 390

Before any choice:

- http://127.0.0.1:8795/destinations.html
- http://127.0.0.1:8795/fonts/source-sans-400.woff2
- http://127.0.0.1:8795/fonts/source-sans-700.woff2
- http://127.0.0.1:8795/fonts/fraunces-600.woff2
- http://127.0.0.1:8795/images/photos/coast.avif
- http://127.0.0.1:8795/css/tokens.css
- http://127.0.0.1:8795/css/site.css
- http://127.0.0.1:8795/images/opt/logo-160.webp
- http://127.0.0.1:8795/js/config.js
- http://127.0.0.1:8795/js/source-phrases.js
- http://127.0.0.1:8795/js/logic.js
- http://127.0.0.1:8795/js/consent.js
- http://127.0.0.1:8795/js/vendor/qrcode.js
- http://127.0.0.1:8795/js/site.js
- http://127.0.0.1:8795/js/forms.js
- http://127.0.0.1:8795/js/matchmaker.js
- http://127.0.0.1:8795/js/deals-feed.js
- http://127.0.0.1:8795/js/website-packages.js
- https://staging.tripntravel.co.uk/.netlify/functions/marketing-packages?public=1
- http://127.0.0.1:8795/images/opt/favicon-32.png
- https://tntsalesai.netlify.app/.netlify/functions/website-content
- http://127.0.0.1:8795/js/package-cards.js?v=20261215
- http://127.0.0.1:8795/images/packages/madrid-eurostars-gran-madrid.jpg
- http://127.0.0.1:8795/images/packages/valencia-hotel-ilunion-valencia-4.jpg
- http://127.0.0.1:8795/images/packages/barcelona-hotel-sb-win.jpg
- http://127.0.0.1:8795/images/packages/gran-canaria-apartments-livvo-koala-garden.jpg
- http://127.0.0.1:8795/images/packages/dalaman-prime-beach-hotel.jpg
- http://127.0.0.1:8795/images/packages/oludeniz-oludeniz-beach-resort-by-z-hotels.jpg
- http://127.0.0.1:8795/images/packages/ozdere-paloma-pasha.jpg
- http://127.0.0.1:8795/images/packages/altinkum-aquasis-deluxe-resort-and-spa.jpg

After Reject all (requests started by the click):

- (none)

After Accept all (requests started by the click):

- https://www.googletagmanager.com/gtag/js?id=G-T3VGVEDZ7V
- https://www.google-analytics.com/g/collect?v=2&tid=G-T3VGVEDZ7V&gtm=45je6cg1v9224426056za208zd9224426056xf1&_p=1798481282241&gcd=13l3l3l3l1l1&npa=0&dma=0&cid=185682639.1798481282&frm=0&ngs=1&pscdl=noapi&rcb=9&sr=390x844&uaa=x86&uab=64&uafvl=Not-A.Brand%3B99.0.0.0%7CGoogle%2520Chrome%3B157.0.8103.50%7CChromium%3B157.0.8103.50&uam=&uamb=0&uap=Linux&uapv=&uaw=0&ul=en-us&_s=1&tag_exp=115938465~115938469~120213116~120385423~124411064~125040403~125040411&sid=1798481282&sct=1&seg=0&dl=http%3A%2F%2F127.0.0.1%2Fdestinations.html&dt=Destinations%3A%20Spain%2C%20Turkey%20and%20Greece%20%7C%20Trip%20N%20Travel&en=page_view&_fv=1&_nsi=1&_ss=1&_ee=1&tfd=1217

### contact.html at 390

Before any choice:

- http://127.0.0.1:8795/contact.html
- http://127.0.0.1:8795/fonts/source-sans-400.woff2
- http://127.0.0.1:8795/fonts/source-sans-700.woff2
- http://127.0.0.1:8795/fonts/fraunces-600.woff2
- http://127.0.0.1:8795/images/photos/contact.avif
- http://127.0.0.1:8795/css/tokens.css
- http://127.0.0.1:8795/css/site.css
- http://127.0.0.1:8795/images/opt/logo-160.webp
- http://127.0.0.1:8795/js/config.js
- http://127.0.0.1:8795/js/source-phrases.js
- http://127.0.0.1:8795/js/logic.js
- http://127.0.0.1:8795/js/consent.js
- http://127.0.0.1:8795/js/vendor/qrcode.js
- http://127.0.0.1:8795/js/site.js
- http://127.0.0.1:8795/js/forms.js
- http://127.0.0.1:8795/js/matchmaker.js
- http://127.0.0.1:8795/images/opt/favicon-32.png

After Reject all (requests started by the click):

- (none)

After Accept all (requests started by the click):

- https://www.googletagmanager.com/gtag/js?id=G-T3VGVEDZ7V
- https://www.google-analytics.com/g/collect?v=2&tid=G-T3VGVEDZ7V&gtm=45je6cg1v9224426056za208zd9224426056xf1&_p=1798481287307&gcd=13l3l3l3l1l1&npa=0&dma=0&cid=1435794261.1798481287&frm=0&ngs=1&pscdl=noapi&rcb=3&sr=390x844&uaa=x86&uab=64&uafvl=Not-A.Brand%3B99.0.0.0%7CGoogle%2520Chrome%3B157.0.8103.50%7CChromium%3B157.0.8103.50&uam=&uamb=0&uap=Linux&uapv=&uaw=0&ul=en-us&_s=1&tag_exp=115616986~115938465~115938469~120213116~120385423~125040403~125040411&sid=1798481287&sct=1&seg=0&dl=http%3A%2F%2F127.0.0.1%2Fcontact.html&dt=Contact%20Trip%20N%20Travel&en=page_view&_fv=1&_nsi=1&_ss=1&_ee=1&tfd=783

### enquiry.html at 390

Before any choice:

- http://127.0.0.1:8795/enquiry.html
- http://127.0.0.1:8795/fonts/source-sans-400.woff2
- http://127.0.0.1:8795/fonts/source-sans-700.woff2
- http://127.0.0.1:8795/fonts/fraunces-600.woff2
- http://127.0.0.1:8795/css/tokens.css
- http://127.0.0.1:8795/css/site.css
- http://127.0.0.1:8795/images/opt/logo-160.webp
- http://127.0.0.1:8795/js/config.js
- http://127.0.0.1:8795/js/source-phrases.js
- http://127.0.0.1:8795/js/logic.js
- http://127.0.0.1:8795/js/consent.js
- http://127.0.0.1:8795/js/vendor/qrcode.js
- http://127.0.0.1:8795/js/site.js
- http://127.0.0.1:8795/js/forms.js
- http://127.0.0.1:8795/js/matchmaker.js
- http://127.0.0.1:8795/images/opt/favicon-32.png

After Reject all (requests started by the click):

- (none)

After Accept all (requests started by the click):

- https://www.googletagmanager.com/gtag/js?id=G-T3VGVEDZ7V
- https://www.google-analytics.com/g/collect?v=2&tid=G-T3VGVEDZ7V&gtm=45je6cg1h1v9224426056za208zd9224426056xf1&_p=1798481291807&gcd=13l3l3l3l1l1&npa=0&dma=0&cid=330756267.1798481292&frm=0&ngs=1&pscdl=noapi&rcb=16&sr=390x844&uaa=x86&uab=64&uafvl=Not-A.Brand%3B99.0.0.0%7CGoogle%2520Chrome%3B157.0.8103.50%7CChromium%3B157.0.8103.50&uam=&uamb=0&uap=Linux&uapv=&uaw=0&ul=en-us&_s=1&tag_exp=115938466~115938469~119404696~120213116~120385423~124411062~124896445~125040403~125040411&sid=1798481291&sct=1&seg=0&dl=http%3A%2F%2F127.0.0.1%2Fenquiry.html&dt=Enquiry%20%7C%20Trip%20N%20Travel&en=page_view&_fv=1&_nsi=1&_ss=1&_ee=1&tfd=770

### privacy.html at 390

Before any choice:

- http://127.0.0.1:8795/privacy.html
- http://127.0.0.1:8795/fonts/source-sans-400.woff2
- http://127.0.0.1:8795/fonts/source-sans-700.woff2
- http://127.0.0.1:8795/fonts/fraunces-600.woff2
- http://127.0.0.1:8795/css/tokens.css
- http://127.0.0.1:8795/css/site.css
- http://127.0.0.1:8795/images/opt/logo-160.webp
- http://127.0.0.1:8795/js/config.js
- http://127.0.0.1:8795/js/source-phrases.js
- http://127.0.0.1:8795/js/logic.js
- http://127.0.0.1:8795/js/consent.js
- http://127.0.0.1:8795/js/vendor/qrcode.js
- http://127.0.0.1:8795/js/site.js
- http://127.0.0.1:8795/js/forms.js
- http://127.0.0.1:8795/js/matchmaker.js
- http://127.0.0.1:8795/images/opt/favicon-32.png

After Reject all (requests started by the click):

- (none)

After Accept all (requests started by the click):

- https://www.googletagmanager.com/gtag/js?id=G-T3VGVEDZ7V
- https://www.google-analytics.com/g/collect?v=2&tid=G-T3VGVEDZ7V&gtm=45je6cg1v9224426056za208zd9224426056xf1&_p=1798481296290&gcd=13l3l3l3l1l1&npa=0&dma=0&cid=1582954938.1798481296&frm=0&ngs=1&pscdl=noapi&rcb=2&sr=390x844&uaa=x86&uab=64&uafvl=Not-A.Brand%3B99.0.0.0%7CGoogle%2520Chrome%3B157.0.8103.50%7CChromium%3B157.0.8103.50&uam=&uamb=0&uap=Linux&uapv=&uaw=0&ul=en-us&_s=1&tag_exp=115616985~115938465~115938469~120213116~120385423~124896444~125040403~125040411&sid=1798481296&sct=1&seg=0&dl=http%3A%2F%2F127.0.0.1%2Fprivacy.html&dt=Privacy%20Notice%20%7C%20Trip%20N%20Travel&en=page_view&_fv=1&_nsi=1&_ss=1&_ee=1&tfd=775

### cookies.html at 390

Before any choice:

- http://127.0.0.1:8795/cookies.html
- http://127.0.0.1:8795/fonts/source-sans-400.woff2
- http://127.0.0.1:8795/fonts/source-sans-700.woff2
- http://127.0.0.1:8795/fonts/fraunces-600.woff2
- http://127.0.0.1:8795/css/tokens.css
- http://127.0.0.1:8795/css/site.css
- http://127.0.0.1:8795/images/opt/logo-160.webp
- http://127.0.0.1:8795/js/config.js
- http://127.0.0.1:8795/js/source-phrases.js
- http://127.0.0.1:8795/js/logic.js
- http://127.0.0.1:8795/js/consent.js
- http://127.0.0.1:8795/js/vendor/qrcode.js
- http://127.0.0.1:8795/js/site.js
- http://127.0.0.1:8795/js/forms.js
- http://127.0.0.1:8795/js/matchmaker.js
- http://127.0.0.1:8795/images/opt/favicon-32.png

After Reject all (requests started by the click):

- (none)

After Accept all (requests started by the click):

- https://www.googletagmanager.com/gtag/js?id=G-T3VGVEDZ7V
- https://www.google-analytics.com/g/collect?v=2&tid=G-T3VGVEDZ7V&gtm=45je6cg1v9224426056za208zd9224426056xf1&_p=1798481300740&gcd=13l3l3l3l1l1&npa=0&dma=0&cid=398370879.1798481301&frm=0&ngs=1&pscdl=noapi&rcb=12&sr=390x844&uaa=x86&uab=64&uafvl=Not-A.Brand%3B99.0.0.0%7CGoogle%2520Chrome%3B157.0.8103.50%7CChromium%3B157.0.8103.50&uam=&uamb=0&uap=Linux&uapv=&uaw=0&ul=en-us&_s=1&tag_exp=115616986~115938466~115938468~119404697~120213116~120385422~125040403~125040411&sid=1798481300&sct=1&seg=0&dl=http%3A%2F%2F127.0.0.1%2Fcookies.html&dt=Cookie%20Notice%20%7C%20Trip%20N%20Travel&en=page_view&_fv=1&_nsi=1&_ss=1&_ee=1&tfd=774

### complaints.html at 390

Before any choice:

- http://127.0.0.1:8795/complaints.html
- http://127.0.0.1:8795/fonts/source-sans-400.woff2
- http://127.0.0.1:8795/fonts/source-sans-700.woff2
- http://127.0.0.1:8795/fonts/fraunces-600.woff2
- http://127.0.0.1:8795/css/tokens.css
- http://127.0.0.1:8795/css/site.css
- http://127.0.0.1:8795/images/opt/logo-160.webp
- http://127.0.0.1:8795/js/config.js
- http://127.0.0.1:8795/js/source-phrases.js
- http://127.0.0.1:8795/js/logic.js
- http://127.0.0.1:8795/js/consent.js
- http://127.0.0.1:8795/js/vendor/qrcode.js
- http://127.0.0.1:8795/js/site.js
- http://127.0.0.1:8795/js/forms.js
- http://127.0.0.1:8795/js/matchmaker.js
- http://127.0.0.1:8795/images/opt/favicon-32.png

After Reject all (requests started by the click):

- (none)

After Accept all (requests started by the click):

- https://www.googletagmanager.com/gtag/js?id=G-T3VGVEDZ7V
- https://www.google-analytics.com/g/collect?v=2&tid=G-T3VGVEDZ7V&gtm=45je6cg1v9224426056za208zd9224426056xf1&_p=1798481305190&gcd=13l3l3l3l1l1&npa=0&dma=0&cid=1748955889.1798481305&frm=0&ngs=1&pscdl=noapi&rcb=12&sr=390x844&uaa=x86&uab=64&uafvl=Not-A.Brand%3B99.0.0.0%7CGoogle%2520Chrome%3B157.0.8103.50%7CChromium%3B157.0.8103.50&uam=&uamb=0&uap=Linux&uapv=&uaw=0&ul=en-us&_s=1&tag_exp=115616985~115938466~115938468~120213116~120385423~124896445~125040403~125040411&sid=1798481305&sct=1&seg=0&dl=http%3A%2F%2F127.0.0.1%2Fcomplaints.html&dt=Complaints%20%7C%20Trip%20N%20Travel&en=page_view&_fv=1&_nsi=1&_ss=1&_ee=1&tfd=776

### index.html at 1280

Before any choice:

- http://127.0.0.1:8795/index.html
- http://127.0.0.1:8795/fonts/source-sans-400.woff2
- http://127.0.0.1:8795/fonts/source-sans-700.woff2
- http://127.0.0.1:8795/fonts/fraunces-600.woff2
- http://127.0.0.1:8795/images/preview/hero-resort-2000.avif
- http://127.0.0.1:8795/css/tokens.css
- http://127.0.0.1:8795/css/site.css
- http://127.0.0.1:8795/css/preview-phase1.css
- http://127.0.0.1:8795/images/opt/logo-128.webp
- http://127.0.0.1:8795/js/config.js
- http://127.0.0.1:8795/js/source-phrases.js
- http://127.0.0.1:8795/js/logic.js
- http://127.0.0.1:8795/js/consent.js
- http://127.0.0.1:8795/js/vendor/qrcode.js
- http://127.0.0.1:8795/js/site.js
- http://127.0.0.1:8795/js/forms.js
- http://127.0.0.1:8795/js/matchmaker.js
- http://127.0.0.1:8795/js/deals-feed.js
- http://127.0.0.1:8795/js/website-packages.js
- http://127.0.0.1:8795/images/preview/tr-slides-pool-800.avif
- https://staging.tripntravel.co.uk/.netlify/functions/marketing-packages?public=1
- http://127.0.0.1:8795/images/opt/favicon-32.png
- https://tntsalesai.netlify.app/.netlify/functions/website-content
- http://127.0.0.1:8795/js/package-cards.js?v=20261215
- http://127.0.0.1:8795/images/packages/madrid-eurostars-gran-madrid.jpg
- http://127.0.0.1:8795/images/packages/valencia-hotel-ilunion-valencia-4.jpg
- http://127.0.0.1:8795/images/packages/barcelona-hotel-sb-win.jpg
- http://127.0.0.1:8795/images/packages/gran-canaria-apartments-livvo-koala-garden.jpg
- http://127.0.0.1:8795/images/packages/costa-del-sol-sol-principe.jpg
- http://127.0.0.1:8795/images/packages/dalaman-prime-beach-hotel.jpg
- http://127.0.0.1:8795/images/packages/oludeniz-oludeniz-beach-resort-by-z-hotels.jpg
- http://127.0.0.1:8795/images/packages/ozdere-paloma-pasha.jpg
- http://127.0.0.1:8795/images/packages/altinkum-aquasis-deluxe-resort-and-spa.jpg
- http://127.0.0.1:8795/images/packages/alanya-eftalia-aqua-resort.jpg
- http://127.0.0.1:8795/images/packages/antalya-mediterra-art-hotel.jpg

After Reject all (requests started by the click):

- (none)

After Accept all (requests started by the click):

- https://www.googletagmanager.com/gtag/js?id=G-T3VGVEDZ7V
- https://www.google-analytics.com/g/collect?v=2&tid=G-T3VGVEDZ7V&gtm=45je6cg1v9224426056za208zd9224426056xf1&_p=1798481312173&gcd=13l3l3l3l1l1&npa=0&dma=0&cid=1794792492.1798481312&frm=0&ngs=1&pscdl=noapi&rcb=18&sr=1280x900&uaa=x86&uab=64&uafvl=Not-A.Brand%3B99.0.0.0%7CGoogle%2520Chrome%3B157.0.8103.50%7CChromium%3B157.0.8103.50&uam=&uamb=0&uap=Linux&uapv=&uaw=0&ul=en-us&_s=1&tag_exp=115616985~115938466~115938469~120213116~120385422~124411064~125040403~125040411&sid=1798481312&sct=1&seg=0&dl=http%3A%2F%2F127.0.0.1%2Findex.html&dt=Holidays%20planned%20for%20you%2C%20on%20WhatsApp%20%7C%20Trip%20N%20Travel&en=page_view&_fv=1&_nsi=1&_ss=1&_ee=1&tfd=1349

### packages.html at 1280

Before any choice:

- http://127.0.0.1:8795/packages.html
- http://127.0.0.1:8795/fonts/source-sans-400.woff2
- http://127.0.0.1:8795/fonts/source-sans-700.woff2
- http://127.0.0.1:8795/fonts/fraunces-600.woff2
- http://127.0.0.1:8795/images/photos/packages.avif
- http://127.0.0.1:8795/css/tokens.css
- http://127.0.0.1:8795/css/site.css
- http://127.0.0.1:8795/images/opt/logo-160.webp
- http://127.0.0.1:8795/js/config.js
- http://127.0.0.1:8795/js/source-phrases.js
- http://127.0.0.1:8795/js/logic.js
- http://127.0.0.1:8795/js/consent.js
- http://127.0.0.1:8795/js/vendor/qrcode.js
- http://127.0.0.1:8795/js/site.js
- http://127.0.0.1:8795/js/forms.js
- http://127.0.0.1:8795/js/matchmaker.js
- http://127.0.0.1:8795/js/deals-feed.js
- http://127.0.0.1:8795/js/website-packages.js
- http://127.0.0.1:8795/images/photos/adventure.avif
- http://127.0.0.1:8795/images/photos/heritage.avif
- http://127.0.0.1:8795/images/photos/romantic.avif
- http://127.0.0.1:8795/images/photos/flights.avif
- https://staging.tripntravel.co.uk/.netlify/functions/marketing-packages?public=1
- http://127.0.0.1:8795/images/opt/favicon-32.png
- https://tntsalesai.netlify.app/.netlify/functions/website-content
- http://127.0.0.1:8795/js/package-cards.js?v=20261215
- http://127.0.0.1:8795/images/packages/madrid-eurostars-gran-madrid.jpg
- http://127.0.0.1:8795/images/packages/valencia-hotel-ilunion-valencia-4.jpg
- http://127.0.0.1:8795/images/packages/barcelona-hotel-sb-win.jpg
- http://127.0.0.1:8795/images/packages/gran-canaria-apartments-livvo-koala-garden.jpg
- http://127.0.0.1:8795/images/packages/costa-del-sol-sol-principe.jpg

After Reject all (requests started by the click):

- (none)

After Accept all (requests started by the click):

- https://www.googletagmanager.com/gtag/js?id=G-T3VGVEDZ7V
- https://www.google-analytics.com/g/collect?v=2&tid=G-T3VGVEDZ7V&gtm=45je6ch0h2v9224426056za208zd9224426056xf1&_p=1798481319502&gcd=13l3l3l3l1l1&npa=0&dma=0&cid=1826071206.1798481320&frm=0&ngs=1&pscdl=noapi&rcb=8&sr=1280x900&uaa=x86&uab=64&uafvl=Not-A.Brand%3B99.0.0.0%7CGoogle%2520Chrome%3B157.0.8103.50%7CChromium%3B157.0.8103.50&uam=&uamb=0&uap=Linux&uapv=&uaw=0&ul=en-us&_s=1&tag_exp=115938466~115938469~120213116~120385423~124411062~125040403~125040411&sid=1798481319&sct=1&seg=0&dl=http%3A%2F%2F127.0.0.1%2Fpackages.html&dt=Holiday%20Packages%20%7C%20Trip%20N%20Travel&en=page_view&_fv=1&_nsi=1&_ss=1&_ee=1&tfd=1510

### destinations.html at 1280

Before any choice:

- http://127.0.0.1:8795/destinations.html
- http://127.0.0.1:8795/fonts/source-sans-400.woff2
- http://127.0.0.1:8795/fonts/source-sans-700.woff2
- http://127.0.0.1:8795/fonts/fraunces-600.woff2
- http://127.0.0.1:8795/images/photos/coast.avif
- http://127.0.0.1:8795/css/tokens.css
- http://127.0.0.1:8795/css/site.css
- http://127.0.0.1:8795/images/opt/logo-160.webp
- http://127.0.0.1:8795/js/config.js
- http://127.0.0.1:8795/js/source-phrases.js
- http://127.0.0.1:8795/js/logic.js
- http://127.0.0.1:8795/js/consent.js
- http://127.0.0.1:8795/js/vendor/qrcode.js
- http://127.0.0.1:8795/js/site.js
- http://127.0.0.1:8795/js/forms.js
- http://127.0.0.1:8795/js/matchmaker.js
- http://127.0.0.1:8795/js/deals-feed.js
- http://127.0.0.1:8795/js/website-packages.js
- https://staging.tripntravel.co.uk/.netlify/functions/marketing-packages?public=1
- http://127.0.0.1:8795/images/opt/favicon-32.png
- https://tntsalesai.netlify.app/.netlify/functions/website-content
- http://127.0.0.1:8795/js/package-cards.js?v=20261215
- http://127.0.0.1:8795/images/packages/madrid-eurostars-gran-madrid.jpg
- http://127.0.0.1:8795/images/packages/valencia-hotel-ilunion-valencia-4.jpg
- http://127.0.0.1:8795/images/packages/barcelona-hotel-sb-win.jpg
- http://127.0.0.1:8795/images/packages/gran-canaria-apartments-livvo-koala-garden.jpg
- http://127.0.0.1:8795/images/packages/costa-del-sol-sol-principe.jpg
- http://127.0.0.1:8795/images/packages/dalaman-prime-beach-hotel.jpg
- http://127.0.0.1:8795/images/packages/oludeniz-oludeniz-beach-resort-by-z-hotels.jpg
- http://127.0.0.1:8795/images/packages/ozdere-paloma-pasha.jpg
- http://127.0.0.1:8795/images/packages/altinkum-aquasis-deluxe-resort-and-spa.jpg
- http://127.0.0.1:8795/images/packages/alanya-eftalia-aqua-resort.jpg
- http://127.0.0.1:8795/images/packages/antalya-mediterra-art-hotel.jpg

After Reject all (requests started by the click):

- (none)

After Accept all (requests started by the click):

- https://www.googletagmanager.com/gtag/js?id=G-T3VGVEDZ7V
- https://www.google-analytics.com/g/collect?v=2&tid=G-T3VGVEDZ7V&gtm=45je6cg1v9224426056za208zd9224426056xf1&_p=1798481326623&gcd=13l3l3l3l1l1&npa=0&dma=0&cid=1982544916.1798481327&frm=0&ngs=1&pscdl=noapi&rcb=5&sr=1280x900&uaa=x86&uab=64&uafvl=Not-A.Brand%3B99.0.0.0%7CGoogle%2520Chrome%3B157.0.8103.50%7CChromium%3B157.0.8103.50&uam=&uamb=0&uap=Linux&uapv=&uaw=0&ul=en-us&_s=1&tag_exp=115938465~115938469~119404697~120213116~120385423~125040403~125040411&sid=1798481326&sct=1&seg=0&dl=http%3A%2F%2F127.0.0.1%2Fdestinations.html&dt=Destinations%3A%20Spain%2C%20Turkey%20and%20Greece%20%7C%20Trip%20N%20Travel&en=page_view&_fv=1&_nsi=1&_ss=1&_ee=1&tfd=1309

### contact.html at 1280

Before any choice:

- http://127.0.0.1:8795/contact.html
- http://127.0.0.1:8795/fonts/source-sans-400.woff2
- http://127.0.0.1:8795/fonts/source-sans-700.woff2
- http://127.0.0.1:8795/fonts/fraunces-600.woff2
- http://127.0.0.1:8795/images/photos/contact.avif
- http://127.0.0.1:8795/css/tokens.css
- http://127.0.0.1:8795/css/site.css
- http://127.0.0.1:8795/images/opt/logo-160.webp
- http://127.0.0.1:8795/js/config.js
- http://127.0.0.1:8795/js/source-phrases.js
- http://127.0.0.1:8795/js/logic.js
- http://127.0.0.1:8795/js/consent.js
- http://127.0.0.1:8795/js/vendor/qrcode.js
- http://127.0.0.1:8795/js/site.js
- http://127.0.0.1:8795/js/forms.js
- http://127.0.0.1:8795/js/matchmaker.js
- http://127.0.0.1:8795/images/opt/favicon-32.png

After Reject all (requests started by the click):

- (none)

After Accept all (requests started by the click):

- https://www.googletagmanager.com/gtag/js?id=G-T3VGVEDZ7V
- https://www.google-analytics.com/g/collect?v=2&tid=G-T3VGVEDZ7V&gtm=45je6cg1h1v9224426056za208zd9224426056xf1&_p=1798481331622&gcd=13l3l3l3l1l1&npa=0&dma=0&cid=322032786.1798481332&frm=0&ngs=1&pscdl=noapi&rcb=11&sr=1280x900&uaa=x86&uab=64&uafvl=Not-A.Brand%3B99.0.0.0%7CGoogle%2520Chrome%3B157.0.8103.50%7CChromium%3B157.0.8103.50&uam=&uamb=0&uap=Linux&uapv=&uaw=0&ul=en-us&_s=1&tag_exp=115616986~115938466~115938469~120213116~120385422~121284210~124411063~125040403~125040411&sid=1798481331&sct=1&seg=0&dl=http%3A%2F%2F127.0.0.1%2Fcontact.html&dt=Contact%20Trip%20N%20Travel&en=page_view&_fv=1&_nsi=1&_ss=1&_ee=1&tfd=780

### enquiry.html at 1280

Before any choice:

- http://127.0.0.1:8795/enquiry.html
- http://127.0.0.1:8795/fonts/source-sans-400.woff2
- http://127.0.0.1:8795/fonts/source-sans-700.woff2
- http://127.0.0.1:8795/fonts/fraunces-600.woff2
- http://127.0.0.1:8795/css/tokens.css
- http://127.0.0.1:8795/css/site.css
- http://127.0.0.1:8795/images/opt/logo-160.webp
- http://127.0.0.1:8795/js/config.js
- http://127.0.0.1:8795/js/source-phrases.js
- http://127.0.0.1:8795/js/logic.js
- http://127.0.0.1:8795/js/consent.js
- http://127.0.0.1:8795/js/vendor/qrcode.js
- http://127.0.0.1:8795/js/site.js
- http://127.0.0.1:8795/js/forms.js
- http://127.0.0.1:8795/js/matchmaker.js
- http://127.0.0.1:8795/images/opt/favicon-32.png

After Reject all (requests started by the click):

- (none)

After Accept all (requests started by the click):

- https://www.googletagmanager.com/gtag/js?id=G-T3VGVEDZ7V
- https://www.google-analytics.com/g/collect?v=2&tid=G-T3VGVEDZ7V&gtm=45je6cg1v9224426056za208zd9224426056xf1&_p=1798481336122&gcd=13l3l3l3l1l1&npa=0&dma=0&cid=1304785989.1798481336&frm=0&ngs=1&pscdl=noapi&rcb=9&sr=1280x900&uaa=x86&uab=64&uafvl=Not-A.Brand%3B99.0.0.0%7CGoogle%2520Chrome%3B157.0.8103.50%7CChromium%3B157.0.8103.50&uam=&uamb=0&uap=Linux&uapv=&uaw=0&ul=en-us&_s=1&tag_exp=115616985~115938466~115938468~119404696~120213116~120385423~124325908~125040403~125040411&sid=1798481336&sct=1&seg=0&dl=http%3A%2F%2F127.0.0.1%2Fenquiry.html&dt=Enquiry%20%7C%20Trip%20N%20Travel&en=page_view&_fv=1&_nsi=1&_ss=1&_ee=1&tfd=771

### privacy.html at 1280

Before any choice:

- http://127.0.0.1:8795/privacy.html
- http://127.0.0.1:8795/fonts/source-sans-400.woff2
- http://127.0.0.1:8795/fonts/source-sans-700.woff2
- http://127.0.0.1:8795/fonts/fraunces-600.woff2
- http://127.0.0.1:8795/css/tokens.css
- http://127.0.0.1:8795/css/site.css
- http://127.0.0.1:8795/images/opt/logo-160.webp
- http://127.0.0.1:8795/js/config.js
- http://127.0.0.1:8795/js/source-phrases.js
- http://127.0.0.1:8795/js/logic.js
- http://127.0.0.1:8795/js/consent.js
- http://127.0.0.1:8795/js/vendor/qrcode.js
- http://127.0.0.1:8795/js/site.js
- http://127.0.0.1:8795/js/forms.js
- http://127.0.0.1:8795/js/matchmaker.js
- http://127.0.0.1:8795/images/opt/favicon-32.png

After Reject all (requests started by the click):

- (none)

After Accept all (requests started by the click):

- https://www.googletagmanager.com/gtag/js?id=G-T3VGVEDZ7V
- https://www.google-analytics.com/g/collect?v=2&tid=G-T3VGVEDZ7V&gtm=45je6cg1v9224426056za208zd9224426056xf1&_p=1798481340638&gcd=13l3l3l3l1l1&npa=0&dma=0&cid=1261217671.1798481341&frm=0&ngs=1&pscdl=noapi&rcb=0&sr=1280x900&uaa=x86&uab=64&uafvl=Not-A.Brand%3B99.0.0.0%7CGoogle%2520Chrome%3B157.0.8103.50%7CChromium%3B157.0.8103.50&uam=&uamb=0&uap=Linux&uapv=&uaw=0&ul=en-us&_s=1&tag_exp=115938465~115938469~120213116~120385423~125040403~125040411&sid=1798481340&sct=1&seg=0&dl=http%3A%2F%2F127.0.0.1%2Fprivacy.html&dt=Privacy%20Notice%20%7C%20Trip%20N%20Travel&en=page_view&_fv=1&_nsi=1&_ss=1&_ee=1&tfd=770

### cookies.html at 1280

Before any choice:

- http://127.0.0.1:8795/cookies.html
- http://127.0.0.1:8795/fonts/source-sans-400.woff2
- http://127.0.0.1:8795/fonts/source-sans-700.woff2
- http://127.0.0.1:8795/fonts/fraunces-600.woff2
- http://127.0.0.1:8795/css/tokens.css
- http://127.0.0.1:8795/css/site.css
- http://127.0.0.1:8795/images/opt/logo-160.webp
- http://127.0.0.1:8795/js/config.js
- http://127.0.0.1:8795/js/source-phrases.js
- http://127.0.0.1:8795/js/logic.js
- http://127.0.0.1:8795/js/consent.js
- http://127.0.0.1:8795/js/vendor/qrcode.js
- http://127.0.0.1:8795/js/site.js
- http://127.0.0.1:8795/js/forms.js
- http://127.0.0.1:8795/js/matchmaker.js
- http://127.0.0.1:8795/images/opt/favicon-32.png

After Reject all (requests started by the click):

- (none)

After Accept all (requests started by the click):

- https://www.googletagmanager.com/gtag/js?id=G-T3VGVEDZ7V
- https://www.google-analytics.com/g/collect?v=2&tid=G-T3VGVEDZ7V&gtm=45je6cg1v9224426056za208zd9224426056xf1&_p=1798481345121&gcd=13l3l3l3l1l1&npa=0&dma=0&cid=1081154006.1798481345&frm=0&ngs=1&pscdl=noapi&rcb=5&sr=1280x900&uaa=x86&uab=64&uafvl=Not-A.Brand%3B99.0.0.0%7CGoogle%2520Chrome%3B157.0.8103.50%7CChromium%3B157.0.8103.50&uam=&uamb=0&uap=Linux&uapv=&uaw=0&ul=en-us&_s=1&tag_exp=115938465~115938468~120213116~120385422~121284208~125040403~125040411&sid=1798481345&sct=1&seg=0&dl=http%3A%2F%2F127.0.0.1%2Fcookies.html&dt=Cookie%20Notice%20%7C%20Trip%20N%20Travel&en=page_view&_fv=1&_nsi=1&_ss=1&_ee=1&tfd=790

### complaints.html at 1280

Before any choice:

- http://127.0.0.1:8795/complaints.html
- http://127.0.0.1:8795/fonts/source-sans-400.woff2
- http://127.0.0.1:8795/fonts/source-sans-700.woff2
- http://127.0.0.1:8795/fonts/fraunces-600.woff2
- http://127.0.0.1:8795/css/tokens.css
- http://127.0.0.1:8795/css/site.css
- http://127.0.0.1:8795/images/opt/logo-160.webp
- http://127.0.0.1:8795/js/config.js
- http://127.0.0.1:8795/js/source-phrases.js
- http://127.0.0.1:8795/js/logic.js
- http://127.0.0.1:8795/js/consent.js
- http://127.0.0.1:8795/js/vendor/qrcode.js
- http://127.0.0.1:8795/js/site.js
- http://127.0.0.1:8795/js/forms.js
- http://127.0.0.1:8795/js/matchmaker.js
- http://127.0.0.1:8795/images/opt/favicon-32.png

After Reject all (requests started by the click):

- (none)

After Accept all (requests started by the click):

- https://www.googletagmanager.com/gtag/js?id=G-T3VGVEDZ7V
- https://www.google-analytics.com/g/collect?v=2&tid=G-T3VGVEDZ7V&gtm=45je6cg1v9224426056za208zd9224426056xf1&_p=1798481349623&gcd=13l3l3l3l1l1&npa=0&dma=0&cid=1321928976.1798481350&frm=0&ngs=1&pscdl=noapi&rcb=19&sr=1280x900&uaa=x86&uab=64&uafvl=Not-A.Brand%3B99.0.0.0%7CGoogle%2520Chrome%3B157.0.8103.50%7CChromium%3B157.0.8103.50&uam=&uamb=0&uap=Linux&uapv=&uaw=0&ul=en-us&_s=1&tag_exp=115616985~115938466~115938469~120213116~120385423~124411063~125040403~125040411&sid=1798481349&sct=1&seg=0&dl=http%3A%2F%2F127.0.0.1%2Fcomplaints.html&dt=Complaints%20%7C%20Trip%20N%20Travel&en=page_view&_fv=1&_nsi=1&_ss=1&_ee=1&tfd=766


## Withdrawal

On index.html, Accept all was followed by Manage cookies and then Reject all.

- Google Analytics cookies after Accept all: _ga_T3VGVEDZ7V expires in 400 days; _ga expires in 400 days
- Tracker requests started by the Reject click: none
- Google Analytics cookies still present after Reject all: none
- Tracker requests on the next page load: none
- Google Analytics cookies still present after that reload: none
- The site code removes those cookies: yes
