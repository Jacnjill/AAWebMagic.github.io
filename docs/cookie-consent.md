# Cookie banner check

Fresh headless Chrome profile, no stored consent. Run with `node tests/cookie-banner.js`.

| Page | Width | Banner | Accept px | Reject px | Weight | Size | Same row and weight | Trackers before | Trackers after Reject | Tracker hosts after Accept |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| index.html | 390 | yes | 117×32 | 117×32 | 700 | 13.6px | yes | none | none | www.googletagmanager.com, region1.google-analytics.com |
| packages.html | 390 | yes | 117×32 | 117×32 | 700 | 13.6px | yes | none | none | www.googletagmanager.com, region1.google-analytics.com |
| destinations.html | 390 | yes | 117×32 | 117×32 | 700 | 13.6px | yes | none | none | www.googletagmanager.com, region1.google-analytics.com |
| contact.html | 390 | yes | 117×32 | 117×32 | 700 | 13.6px | yes | none | none | www.googletagmanager.com, region1.google-analytics.com |
| enquiry.html | 390 | yes | 117×32 | 117×32 | 700 | 13.6px | yes | none | none | www.googletagmanager.com, region1.google-analytics.com |
| privacy.html | 390 | yes | 117×32 | 117×32 | 700 | 13.6px | yes | none | none | www.googletagmanager.com, region1.google-analytics.com |
| cookies.html | 390 | yes | 117×32 | 117×32 | 700 | 13.6px | yes | none | none | www.googletagmanager.com, region1.google-analytics.com |
| complaints.html | 390 | yes | 117×32 | 117×32 | 700 | 13.6px | yes | none | none | www.googletagmanager.com, region1.google-analytics.com |
| index.html | 1280 | yes | 123×40 | 123×40 | 700 | 13.6px | yes | none | none | www.googletagmanager.com, region1.google-analytics.com |
| packages.html | 1280 | yes | 123×40 | 123×40 | 700 | 13.6px | yes | none | none | www.googletagmanager.com, region1.google-analytics.com |
| destinations.html | 1280 | yes | 123×40 | 123×40 | 700 | 13.6px | yes | none | none | www.googletagmanager.com, region1.google-analytics.com |
| contact.html | 1280 | yes | 123×40 | 123×40 | 700 | 13.6px | yes | none | none | www.googletagmanager.com, region1.google-analytics.com |
| enquiry.html | 1280 | yes | 123×40 | 123×40 | 700 | 13.6px | yes | none | none | www.googletagmanager.com, region1.google-analytics.com |
| privacy.html | 1280 | yes | 123×40 | 123×40 | 700 | 13.6px | yes | none | none | www.googletagmanager.com, region1.google-analytics.com |
| cookies.html | 1280 | yes | 123×40 | 123×40 | 700 | 13.6px | yes | none | none | www.googletagmanager.com, region1.google-analytics.com |
| complaints.html | 1280 | yes | 123×40 | 123×40 | 700 | 13.6px | yes | none | none | www.googletagmanager.com, region1.google-analytics.com |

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
- https://admin.tripntravel.co.uk/.netlify/functions/marketing-packages?public=1
- http://127.0.0.1:8795/images/opt/favicon-32.png
- https://drmjfceedzkacllewdqt.supabase.co/storage/v1/object/public/marketing-packages/egypt-jasmine-palace-resort-spa-2027-01-24/hero.jpg
- https://drmjfceedzkacllewdqt.supabase.co/storage/v1/object/public/marketing-packages/turkey-ramada-resort-lara-2027-04-16/hero.jpg
- https://drmjfceedzkacllewdqt.supabase.co/storage/v1/object/public/marketing-packages/turkey-eftalia-marin-2027-05-09/hero.jpg
- https://drmjfceedzkacllewdqt.supabase.co/storage/v1/object/public/marketing-packages/egypt-sindbad-club-2027-01-04/hero.jpg
- https://drmjfceedzkacllewdqt.supabase.co/storage/v1/object/public/marketing-packages/spain-globales-costa-tropical-2027-01-27/hero.jpg
- https://drmjfceedzkacllewdqt.supabase.co/storage/v1/object/public/marketing-packages/greece-avra-beach-resort-2027-04-23/hero.jpg
- https://drmjfceedzkacllewdqt.supabase.co/storage/v1/object/public/marketing-packages/turkey-limak-limra-2027-02-23/hero.jpg
- https://drmjfceedzkacllewdqt.supabase.co/storage/v1/object/public/marketing-packages/greece-zante-plaza-2027-05-24/hero.jpg
- https://drmjfceedzkacllewdqt.supabase.co/storage/v1/object/public/marketing-packages/egypt-pickalbatros-aqua-blu-2027-03-12/hero.jpg
- https://drmjfceedzkacllewdqt.supabase.co/storage/v1/object/public/marketing-packages/greece-blue-bay-beach-resort-2027-04-21/hero.jpg
- https://drmjfceedzkacllewdqt.supabase.co/storage/v1/object/public/marketing-packages/spain-aluavillage-fuerteventura-2027-01-23/hero.jpg

After Reject all (requests started by the click):

- (none)

After Accept all (requests started by the click):

- https://www.googletagmanager.com/gtag/js?id=G-T3VGVEDZ7V
- https://region1.google-analytics.com/g/collect?v=2&tid=G-T3VGVEDZ7V&gtm=45je6cg1v9224426056za208zd9224426056xf1&_p=1798545455286&gcd=13l3l3l3l1l1&npa=0&dma=0&cid=1858298636.1798545455&frm=0&ngs=1&pscdl=noapi&rcb=9&sr=390x844&uaa=x86&uab=64&uafvl=Not-A.Brand%3B99.0.0.0%7CGoogle%2520Chrome%3B157.0.8103.78%7CChromium%3B157.0.8103.78&uam=&uamb=0&uap=Linux&uapv=&uaw=0&ul=en-us&_s=1&tag_exp=115938466~115938468~119863601~120213116~120385423~125040403~125040411&sid=1798545455&sct=1&seg=0&dl=http%3A%2F%2F127.0.0.1%2Findex.html&dt=Holidays%20planned%20for%20you%2C%20on%20WhatsApp%20%7C%20Trip%20N%20Travel&en=page_view&_fv=1&_nsi=1&_ss=1&_ee=1&tfd=1320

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
- http://127.0.0.1:8795/images/photos/adventure.avif
- http://127.0.0.1:8795/images/photos/heritage.avif
- http://127.0.0.1:8795/images/photos/romantic.avif
- http://127.0.0.1:8795/images/photos/flights.avif
- https://admin.tripntravel.co.uk/.netlify/functions/marketing-packages?public=1
- http://127.0.0.1:8795/images/opt/favicon-32.png
- https://drmjfceedzkacllewdqt.supabase.co/storage/v1/object/public/marketing-packages/turkey-limak-limra-2027-02-23/hero.jpg
- https://drmjfceedzkacllewdqt.supabase.co/storage/v1/object/public/marketing-packages/spain-aluavillage-fuerteventura-2027-01-23/hero.jpg
- https://drmjfceedzkacllewdqt.supabase.co/storage/v1/object/public/marketing-packages/greece-blue-bay-beach-resort-2027-04-21/hero.jpg
- https://drmjfceedzkacllewdqt.supabase.co/storage/v1/object/public/marketing-packages/egypt-jasmine-palace-resort-spa-2027-01-24/hero.jpg
- https://drmjfceedzkacllewdqt.supabase.co/storage/v1/object/public/marketing-packages/egypt-sindbad-club-2027-01-04/hero.jpg
- https://drmjfceedzkacllewdqt.supabase.co/storage/v1/object/public/marketing-packages/spain-globales-costa-tropical-2027-01-27/hero.jpg
- https://drmjfceedzkacllewdqt.supabase.co/storage/v1/object/public/marketing-packages/greece-zante-plaza-2027-05-24/hero.jpg
- https://drmjfceedzkacllewdqt.supabase.co/storage/v1/object/public/marketing-packages/turkey-ramada-resort-lara-2027-04-16/hero.jpg
- https://drmjfceedzkacllewdqt.supabase.co/storage/v1/object/public/marketing-packages/turkey-eftalia-marin-2027-05-09/hero.jpg
- https://drmjfceedzkacllewdqt.supabase.co/storage/v1/object/public/marketing-packages/greece-avra-beach-resort-2027-04-23/hero.jpg
- https://drmjfceedzkacllewdqt.supabase.co/storage/v1/object/public/marketing-packages/egypt-pickalbatros-aqua-blu-2027-03-12/hero.jpg

After Reject all (requests started by the click):

- (none)

After Accept all (requests started by the click):

- https://www.googletagmanager.com/gtag/js?id=G-T3VGVEDZ7V
- https://region1.google-analytics.com/g/collect?v=2&tid=G-T3VGVEDZ7V&gtm=45je6ch0h2v9224426056za208zd9224426056xf1&_p=1798545462535&gcd=13l3l3l3l1l1&npa=0&dma=0&cid=84949917.1798545463&frm=0&ngs=1&pscdl=noapi&rcb=6&sr=390x844&uaa=x86&uab=64&uafvl=Not-A.Brand%3B99.0.0.0%7CGoogle%2520Chrome%3B157.0.8103.78%7CChromium%3B157.0.8103.78&uam=&uamb=0&uap=Linux&uapv=&uaw=0&ul=en-us&_s=1&tag_exp=115938465~115938468~118012009~120213116~120385422~124411063~125040403~125040411&sid=1798545462&sct=1&seg=0&dl=http%3A%2F%2F127.0.0.1%2Fpackages.html&dt=Holiday%20Packages%20%7C%20Trip%20N%20Travel&en=page_view&_fv=1&_nsi=1&_ss=1&_ee=1&tfd=1414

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
- https://admin.tripntravel.co.uk/.netlify/functions/marketing-packages?public=1
- http://127.0.0.1:8795/images/opt/favicon-32.png
- https://drmjfceedzkacllewdqt.supabase.co/storage/v1/object/public/marketing-packages/egypt-jasmine-palace-resort-spa-2027-01-24/hero.jpg
- https://drmjfceedzkacllewdqt.supabase.co/storage/v1/object/public/marketing-packages/turkey-ramada-resort-lara-2027-04-16/hero.jpg
- https://drmjfceedzkacllewdqt.supabase.co/storage/v1/object/public/marketing-packages/turkey-eftalia-marin-2027-05-09/hero.jpg
- https://drmjfceedzkacllewdqt.supabase.co/storage/v1/object/public/marketing-packages/egypt-sindbad-club-2027-01-04/hero.jpg
- https://drmjfceedzkacllewdqt.supabase.co/storage/v1/object/public/marketing-packages/spain-globales-costa-tropical-2027-01-27/hero.jpg
- https://drmjfceedzkacllewdqt.supabase.co/storage/v1/object/public/marketing-packages/greece-avra-beach-resort-2027-04-23/hero.jpg
- https://drmjfceedzkacllewdqt.supabase.co/storage/v1/object/public/marketing-packages/turkey-limak-limra-2027-02-23/hero.jpg
- https://drmjfceedzkacllewdqt.supabase.co/storage/v1/object/public/marketing-packages/greece-zante-plaza-2027-05-24/hero.jpg
- https://drmjfceedzkacllewdqt.supabase.co/storage/v1/object/public/marketing-packages/egypt-pickalbatros-aqua-blu-2027-03-12/hero.jpg
- https://drmjfceedzkacllewdqt.supabase.co/storage/v1/object/public/marketing-packages/greece-blue-bay-beach-resort-2027-04-21/hero.jpg
- https://drmjfceedzkacllewdqt.supabase.co/storage/v1/object/public/marketing-packages/spain-aluavillage-fuerteventura-2027-01-23/hero.jpg

After Reject all (requests started by the click):

- (none)

After Accept all (requests started by the click):

- https://www.googletagmanager.com/gtag/js?id=G-T3VGVEDZ7V
- https://region1.google-analytics.com/g/collect?v=2&tid=G-T3VGVEDZ7V&gtm=45je6cg1v9224426056za208zd9224426056xf1&_p=1798545469618&gcd=13l3l3l3l1l1&npa=0&dma=0&cid=881031668.1798545470&frm=0&ngs=1&pscdl=noapi&rcb=18&sr=390x844&uaa=x86&uab=64&uafvl=Not-A.Brand%3B99.0.0.0%7CGoogle%2520Chrome%3B157.0.8103.78%7CChromium%3B157.0.8103.78&uam=&uamb=0&uap=Linux&uapv=&uaw=0&ul=en-us&_s=1&tag_exp=115938465~115938469~120213116~120385422~125040403~125040411&sid=1798545469&sct=1&seg=0&dl=http%3A%2F%2F127.0.0.1%2Fdestinations.html&dt=Destinations%3A%20Spain%2C%20Turkey%2C%20Greece%20and%20Egypt%20%7C%20Trip%20N%20Travel&en=page_view&_fv=1&_nsi=1&_ss=1&_ee=1&tfd=1328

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
- https://region1.google-analytics.com/g/collect?v=2&tid=G-T3VGVEDZ7V&gtm=45je6cg1v9224426056za208zd9224426056xf1&_p=1798545474585&gcd=13l3l3l3l1l1&npa=0&dma=0&cid=1902552390.1798545475&frm=0&ngs=1&pscdl=noapi&rcb=19&sr=390x844&uaa=x86&uab=64&uafvl=Not-A.Brand%3B99.0.0.0%7CGoogle%2520Chrome%3B157.0.8103.78%7CChromium%3B157.0.8103.78&uam=&uamb=0&uap=Linux&uapv=&uaw=0&ul=en-us&_s=1&tag_exp=115616986~115938466~115938468~120213116~120385422~124325908~124896444~125040403~125040411&sid=1798545474&sct=1&seg=0&dl=http%3A%2F%2F127.0.0.1%2Fcontact.html&dt=Contact%20Trip%20N%20Travel&en=page_view&_fv=1&_nsi=1&_ss=1&_ee=1&tfd=767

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
- https://region1.google-analytics.com/g/collect?v=2&tid=G-T3VGVEDZ7V&gtm=45je6cg1v9224426056za208zd9224426056xf1&_p=1798545479001&gcd=13l3l3l3l1l1&npa=0&dma=0&cid=1297053288.1798545479&frm=0&ngs=1&pscdl=noapi&rcb=2&sr=390x844&uaa=x86&uab=64&uafvl=Not-A.Brand%3B99.0.0.0%7CGoogle%2520Chrome%3B157.0.8103.78%7CChromium%3B157.0.8103.78&uam=&uamb=0&uap=Linux&uapv=&uaw=0&ul=en-us&_s=1&tag_exp=115938465~115938468~120213116~120385423~124411062~125040403~125040411&sid=1798545479&sct=1&seg=0&dl=http%3A%2F%2F127.0.0.1%2Fenquiry.html&dt=Enquiry%20%7C%20Trip%20N%20Travel&en=page_view&_fv=1&_nsi=1&_ss=1&_ee=1&tfd=776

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
- https://region1.google-analytics.com/g/collect?v=2&tid=G-T3VGVEDZ7V&gtm=45je6ch0h2v9224426056za208zd9224426056xf1&_p=1798545483418&gcd=13l3l3l3l1l1&npa=0&dma=0&cid=514462005.1798545484&frm=0&ngs=1&pscdl=noapi&rcb=0&sr=390x844&uaa=x86&uab=64&uafvl=Not-A.Brand%3B99.0.0.0%7CGoogle%2520Chrome%3B157.0.8103.78%7CChromium%3B157.0.8103.78&uam=&uamb=0&uap=Linux&uapv=&uaw=0&ul=en-us&_s=1&tag_exp=115616986~115938465~115938469~119404696~120213116~120385423~124896444~125040403~125040411&sid=1798545483&sct=1&seg=0&dl=http%3A%2F%2F127.0.0.1%2Fprivacy.html&dt=Privacy%20Notice%20%7C%20Trip%20N%20Travel&en=page_view&_fv=1&_nsi=1&_ss=1&_ee=1&tfd=766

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
- https://region1.google-analytics.com/g/collect?v=2&tid=G-T3VGVEDZ7V&gtm=45je6cg1v9224426056za208zd9224426056xf1&_p=1798545487818&gcd=13l3l3l3l1l1&npa=0&dma=0&cid=1867997195.1798545488&frm=0&ngs=1&pscdl=noapi&rcb=17&sr=390x844&uaa=x86&uab=64&uafvl=Not-A.Brand%3B99.0.0.0%7CGoogle%2520Chrome%3B157.0.8103.78%7CChromium%3B157.0.8103.78&uam=&uamb=0&uap=Linux&uapv=&uaw=0&ul=en-us&_s=1&tag_exp=115616985~115938465~115938468~120213116~120385423~125040403~125040411&sid=1798545487&sct=1&seg=0&dl=http%3A%2F%2F127.0.0.1%2Fcookies.html&dt=Cookie%20Notice%20%7C%20Trip%20N%20Travel&en=page_view&_fv=1&_nsi=1&_ss=1&_ee=1&tfd=771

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
- https://region1.google-analytics.com/g/collect?v=2&tid=G-T3VGVEDZ7V&gtm=45je6cg1v9224426056za208zd9224426056xf1&_p=1798545492234&gcd=13l3l3l3l1l1&npa=0&dma=0&cid=30062794.1798545492&frm=0&ngs=1&pscdl=noapi&rcb=9&sr=390x844&uaa=x86&uab=64&uafvl=Not-A.Brand%3B99.0.0.0%7CGoogle%2520Chrome%3B157.0.8103.78%7CChromium%3B157.0.8103.78&uam=&uamb=0&uap=Linux&uapv=&uaw=0&ul=en-us&_s=1&tag_exp=115616985~115938466~115938469~119404697~120213116~120385422~124896446~125040403~125040411&sid=1798545492&sct=1&seg=0&dl=http%3A%2F%2F127.0.0.1%2Fcomplaints.html&dt=Complaints%20%7C%20Trip%20N%20Travel&en=page_view&_fv=1&_nsi=1&_ss=1&_ee=1&tfd=774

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
- https://admin.tripntravel.co.uk/.netlify/functions/marketing-packages?public=1
- http://127.0.0.1:8795/images/preview/tr-slides-pool-800.avif
- http://127.0.0.1:8795/images/opt/favicon-32.png
- https://drmjfceedzkacllewdqt.supabase.co/storage/v1/object/public/marketing-packages/egypt-jasmine-palace-resort-spa-2027-01-24/hero.jpg
- https://drmjfceedzkacllewdqt.supabase.co/storage/v1/object/public/marketing-packages/turkey-ramada-resort-lara-2027-04-16/hero.jpg
- https://drmjfceedzkacllewdqt.supabase.co/storage/v1/object/public/marketing-packages/turkey-eftalia-marin-2027-05-09/hero.jpg
- https://drmjfceedzkacllewdqt.supabase.co/storage/v1/object/public/marketing-packages/egypt-sindbad-club-2027-01-04/hero.jpg
- https://drmjfceedzkacllewdqt.supabase.co/storage/v1/object/public/marketing-packages/spain-globales-costa-tropical-2027-01-27/hero.jpg
- https://drmjfceedzkacllewdqt.supabase.co/storage/v1/object/public/marketing-packages/greece-avra-beach-resort-2027-04-23/hero.jpg
- https://drmjfceedzkacllewdqt.supabase.co/storage/v1/object/public/marketing-packages/turkey-limak-limra-2027-02-23/hero.jpg
- https://drmjfceedzkacllewdqt.supabase.co/storage/v1/object/public/marketing-packages/greece-zante-plaza-2027-05-24/hero.jpg
- https://drmjfceedzkacllewdqt.supabase.co/storage/v1/object/public/marketing-packages/egypt-pickalbatros-aqua-blu-2027-03-12/hero.jpg
- https://drmjfceedzkacllewdqt.supabase.co/storage/v1/object/public/marketing-packages/greece-blue-bay-beach-resort-2027-04-21/hero.jpg
- https://drmjfceedzkacllewdqt.supabase.co/storage/v1/object/public/marketing-packages/spain-aluavillage-fuerteventura-2027-01-23/hero.jpg

After Reject all (requests started by the click):

- (none)

After Accept all (requests started by the click):

- https://www.googletagmanager.com/gtag/js?id=G-T3VGVEDZ7V
- https://region1.google-analytics.com/g/collect?v=2&tid=G-T3VGVEDZ7V&gtm=45je6ch0h2v9224426056za208zd9224426056xf1&_p=1798545499033&gcd=13l3l3l3l1l1&npa=0&dma=0&cid=5463569.1798545499&frm=0&ngs=1&pscdl=noapi&rcb=7&sr=1280x900&uaa=x86&uab=64&uafvl=Not-A.Brand%3B99.0.0.0%7CGoogle%2520Chrome%3B157.0.8103.78%7CChromium%3B157.0.8103.78&uam=&uamb=0&uap=Linux&uapv=&uaw=0&ul=en-us&_s=1&tag_exp=115938466~115938468~118012007~120213116~120385422~125040403~125040411&sid=1798545499&sct=1&seg=0&dl=http%3A%2F%2F127.0.0.1%2Findex.html&dt=Holidays%20planned%20for%20you%2C%20on%20WhatsApp%20%7C%20Trip%20N%20Travel&en=page_view&_fv=1&_nsi=1&_ss=1&_ee=1&tfd=1383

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
- https://admin.tripntravel.co.uk/.netlify/functions/marketing-packages?public=1
- http://127.0.0.1:8795/images/photos/adventure.avif
- http://127.0.0.1:8795/images/photos/heritage.avif
- http://127.0.0.1:8795/images/photos/romantic.avif
- http://127.0.0.1:8795/images/photos/flights.avif
- http://127.0.0.1:8795/images/opt/favicon-32.png
- https://drmjfceedzkacllewdqt.supabase.co/storage/v1/object/public/marketing-packages/turkey-limak-limra-2027-02-23/hero.jpg
- https://drmjfceedzkacllewdqt.supabase.co/storage/v1/object/public/marketing-packages/spain-aluavillage-fuerteventura-2027-01-23/hero.jpg
- https://drmjfceedzkacllewdqt.supabase.co/storage/v1/object/public/marketing-packages/greece-blue-bay-beach-resort-2027-04-21/hero.jpg
- https://drmjfceedzkacllewdqt.supabase.co/storage/v1/object/public/marketing-packages/egypt-jasmine-palace-resort-spa-2027-01-24/hero.jpg
- https://drmjfceedzkacllewdqt.supabase.co/storage/v1/object/public/marketing-packages/egypt-sindbad-club-2027-01-04/hero.jpg
- https://drmjfceedzkacllewdqt.supabase.co/storage/v1/object/public/marketing-packages/spain-globales-costa-tropical-2027-01-27/hero.jpg
- https://drmjfceedzkacllewdqt.supabase.co/storage/v1/object/public/marketing-packages/greece-zante-plaza-2027-05-24/hero.jpg
- https://drmjfceedzkacllewdqt.supabase.co/storage/v1/object/public/marketing-packages/turkey-ramada-resort-lara-2027-04-16/hero.jpg
- https://drmjfceedzkacllewdqt.supabase.co/storage/v1/object/public/marketing-packages/turkey-eftalia-marin-2027-05-09/hero.jpg
- https://drmjfceedzkacllewdqt.supabase.co/storage/v1/object/public/marketing-packages/greece-avra-beach-resort-2027-04-23/hero.jpg
- https://drmjfceedzkacllewdqt.supabase.co/storage/v1/object/public/marketing-packages/egypt-pickalbatros-aqua-blu-2027-03-12/hero.jpg

After Reject all (requests started by the click):

- (none)

After Accept all (requests started by the click):

- https://www.googletagmanager.com/gtag/js?id=G-T3VGVEDZ7V
- https://region1.google-analytics.com/g/collect?v=2&tid=G-T3VGVEDZ7V&gtm=45je6cg1v9224426056za208zd9224426056xf1&_p=1798545506550&gcd=13l3l3l3l1l1&npa=0&dma=0&cid=1021160431.1798545507&frm=0&ngs=1&pscdl=noapi&rcb=1&sr=1280x900&uaa=x86&uab=64&uafvl=Not-A.Brand%3B99.0.0.0%7CGoogle%2520Chrome%3B157.0.8103.78%7CChromium%3B157.0.8103.78&uam=&uamb=0&uap=Linux&uapv=&uaw=0&ul=en-us&_s=1&tag_exp=115938465~115938468~120213116~120385423~125040403~125040411&sid=1798545506&sct=1&seg=0&dl=http%3A%2F%2F127.0.0.1%2Fpackages.html&dt=Holiday%20Packages%20%7C%20Trip%20N%20Travel&en=page_view&_fv=1&_nsi=1&_ss=1&_ee=1&tfd=1646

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
- https://admin.tripntravel.co.uk/.netlify/functions/marketing-packages?public=1
- http://127.0.0.1:8795/images/opt/favicon-32.png
- https://drmjfceedzkacllewdqt.supabase.co/storage/v1/object/public/marketing-packages/egypt-jasmine-palace-resort-spa-2027-01-24/hero.jpg
- https://drmjfceedzkacllewdqt.supabase.co/storage/v1/object/public/marketing-packages/turkey-ramada-resort-lara-2027-04-16/hero.jpg
- https://drmjfceedzkacllewdqt.supabase.co/storage/v1/object/public/marketing-packages/turkey-eftalia-marin-2027-05-09/hero.jpg
- https://drmjfceedzkacllewdqt.supabase.co/storage/v1/object/public/marketing-packages/egypt-sindbad-club-2027-01-04/hero.jpg
- https://drmjfceedzkacllewdqt.supabase.co/storage/v1/object/public/marketing-packages/spain-globales-costa-tropical-2027-01-27/hero.jpg
- https://drmjfceedzkacllewdqt.supabase.co/storage/v1/object/public/marketing-packages/greece-avra-beach-resort-2027-04-23/hero.jpg
- https://drmjfceedzkacllewdqt.supabase.co/storage/v1/object/public/marketing-packages/turkey-limak-limra-2027-02-23/hero.jpg
- https://drmjfceedzkacllewdqt.supabase.co/storage/v1/object/public/marketing-packages/greece-zante-plaza-2027-05-24/hero.jpg
- https://drmjfceedzkacllewdqt.supabase.co/storage/v1/object/public/marketing-packages/egypt-pickalbatros-aqua-blu-2027-03-12/hero.jpg
- https://drmjfceedzkacllewdqt.supabase.co/storage/v1/object/public/marketing-packages/greece-blue-bay-beach-resort-2027-04-21/hero.jpg
- https://drmjfceedzkacllewdqt.supabase.co/storage/v1/object/public/marketing-packages/spain-aluavillage-fuerteventura-2027-01-23/hero.jpg

After Reject all (requests started by the click):

- (none)

After Accept all (requests started by the click):

- https://www.googletagmanager.com/gtag/js?id=G-T3VGVEDZ7V
- https://region1.google-analytics.com/g/collect?v=2&tid=G-T3VGVEDZ7V&gtm=45je6ch0h2v9224426056za208zd9224426056xf1&_p=1798545513666&gcd=13l3l3l3l1l1&npa=0&dma=0&cid=1296081988.1798545514&frm=0&ngs=1&pscdl=noapi&rcb=19&sr=1280x900&uaa=x86&uab=64&uafvl=Not-A.Brand%3B99.0.0.0%7CGoogle%2520Chrome%3B157.0.8103.78%7CChromium%3B157.0.8103.78&uam=&uamb=0&uap=Linux&uapv=&uaw=0&ul=en-us&_s=1&tag_exp=115938465~115938469~120213116~120385422~124411063~125040403~125040411&sid=1798545513&sct=1&seg=0&dl=http%3A%2F%2F127.0.0.1%2Fdestinations.html&dt=Destinations%3A%20Spain%2C%20Turkey%2C%20Greece%20and%20Egypt%20%7C%20Trip%20N%20Travel&en=page_view&_fv=1&_nsi=1&_ss=1&_ee=1&tfd=1376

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
- https://region1.google-analytics.com/g/collect?v=2&tid=G-T3VGVEDZ7V&gtm=45je6cg1v9224426056za208zd9224426056xf1&_p=1798545518532&gcd=13l3l3l3l1l1&npa=0&dma=0&cid=1899163348.1798545519&frm=0&ngs=1&pscdl=noapi&rcb=16&sr=1280x900&uaa=x86&uab=64&uafvl=Not-A.Brand%3B99.0.0.0%7CGoogle%2520Chrome%3B157.0.8103.78%7CChromium%3B157.0.8103.78&uam=&uamb=0&uap=Linux&uapv=&uaw=0&ul=en-us&_s=1&tag_exp=115938466~115938469~120213116~120385423~124411064~125040403~125040411&sid=1798545518&sct=1&seg=0&dl=http%3A%2F%2F127.0.0.1%2Fcontact.html&dt=Contact%20Trip%20N%20Travel&en=page_view&_fv=1&_nsi=1&_ss=1&_ee=1&tfd=776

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
- https://region1.google-analytics.com/g/collect?v=2&tid=G-T3VGVEDZ7V&gtm=45je6cg1v9224426056za208zd9224426056xf1&_p=1798545522949&gcd=13l3l3l3l1l1&npa=0&dma=0&cid=744572423.1798545523&frm=0&ngs=1&pscdl=noapi&rcb=19&sr=1280x900&uaa=x86&uab=64&uafvl=Not-A.Brand%3B99.0.0.0%7CGoogle%2520Chrome%3B157.0.8103.78%7CChromium%3B157.0.8103.78&uam=&uamb=0&uap=Linux&uapv=&uaw=0&ul=en-us&_s=1&tag_exp=115938466~115938468~120213116~120385422~124411064~125040403~125040411&sid=1798545523&sct=1&seg=0&dl=http%3A%2F%2F127.0.0.1%2Fenquiry.html&dt=Enquiry%20%7C%20Trip%20N%20Travel&en=page_view&_fv=1&_nsi=1&_ss=1&_ee=1&tfd=770
- https://www.googletagmanager.com/td?id=G-T3VGVEDZ7V&v=3&t=t&pid=246843779&gtm=45je6cg1v9224426056za200zd9224426056xf1&seq=1&exp=115938466~115938468~120213116~120385422~124411064~125040403~125040411&dl=127.0.0.1%2Fenquiry.html&tdp=G-T3VGVEDZ7V;224426056;0;0;0&frm=0&rtg=224426056&slo=8&hlo=1&lst=3&bt=0&ct=3&z=0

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
- https://region1.google-analytics.com/g/collect?v=2&tid=G-T3VGVEDZ7V&gtm=45je6cg1h1v9224426056za208zd9224426056xf1&_p=1798545527366&gcd=13l3l3l3l1l1&npa=0&dma=0&cid=1436527872.1798545528&frm=0&ngs=1&pscdl=noapi&rcb=3&sr=1280x900&uaa=x86&uab=64&uafvl=Not-A.Brand%3B99.0.0.0%7CGoogle%2520Chrome%3B157.0.8103.78%7CChromium%3B157.0.8103.78&uam=&uamb=0&uap=Linux&uapv=&uaw=0&ul=en-us&_s=1&tag_exp=115616985~115938465~115938468~120213116~120385423~124411063~125040403~125040411&sid=1798545527&sct=1&seg=0&dl=http%3A%2F%2F127.0.0.1%2Fprivacy.html&dt=Privacy%20Notice%20%7C%20Trip%20N%20Travel&en=page_view&_fv=1&_nsi=1&_ss=1&_ee=1&tfd=760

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
- https://region1.google-analytics.com/g/collect?v=2&tid=G-T3VGVEDZ7V&gtm=45je6cg1v9224426056za208zd9224426056xf1&_p=1798545531766&gcd=13l3l3l3l1l1&npa=0&dma=0&cid=1530786917.1798545532&frm=0&ngs=1&pscdl=noapi&rcb=1&sr=1280x900&uaa=x86&uab=64&uafvl=Not-A.Brand%3B99.0.0.0%7CGoogle%2520Chrome%3B157.0.8103.78%7CChromium%3B157.0.8103.78&uam=&uamb=0&uap=Linux&uapv=&uaw=0&ul=en-us&_s=1&tag_exp=115938465~115938469~118012008~120213116~120385423~124896444~125040403~125040411&sid=1798545531&sct=1&seg=0&dl=http%3A%2F%2F127.0.0.1%2Fcookies.html&dt=Cookie%20Notice%20%7C%20Trip%20N%20Travel&en=page_view&_fv=1&_nsi=1&_ss=1&_ee=1&tfd=773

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
- https://region1.google-analytics.com/g/collect?v=2&tid=G-T3VGVEDZ7V&gtm=45je6cg1v9224426056za208zd9224426056xf1&_p=1798545536184&gcd=13l3l3l3l1l1&npa=0&dma=0&cid=1210670506.1798545536&frm=0&ngs=1&pscdl=noapi&rcb=10&sr=1280x900&uaa=x86&uab=64&uafvl=Not-A.Brand%3B99.0.0.0%7CGoogle%2520Chrome%3B157.0.8103.78%7CChromium%3B157.0.8103.78&uam=&uamb=0&uap=Linux&uapv=&uaw=0&ul=en-us&_s=1&tag_exp=115938465~115938469~120213116~120385423~125040403~125040411&sid=1798545536&sct=1&seg=0&dl=http%3A%2F%2F127.0.0.1%2Fcomplaints.html&dt=Complaints%20%7C%20Trip%20N%20Travel&en=page_view&_fv=1&_nsi=1&_ss=1&_ee=1&tfd=757


## Withdrawal

On index.html, Accept all was followed by Manage cookies and then Reject all.

- Google Analytics cookies after Accept all: _ga_T3VGVEDZ7V expires in 400 days; _ga expires in 400 days
- Tracker requests started by the Reject click: none
- Google Analytics cookies still present after Reject all: none
- Tracker requests on the next page load: none
- Google Analytics cookies still present after that reload: none
- The site code removes those cookies: yes
