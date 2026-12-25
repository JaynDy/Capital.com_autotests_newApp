# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: cta/generated.cta.spec.js >> GLOBAL | main page | footer | socialMediaBar | getGooglePlayBtn
- Location: tests/cta/generated.cta.spec.js:37:7

# Error details

```
Error: expect(received).toContain(expected) // indexOf

Expected substring: "https://app.appsflyer.com/com.capital.trading"
Received string:    "https://capitalcom.onelink.me/700515151?af_web_dp=https%3A%2F%2Fplay.google.com%2Fstore%2Fapps%2Fdetails%3Fid%3Dcom.capital.trading&cp_device_id=4865ad3d-5221-420a-82ea-f5e7d60b53e7&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true"
```

# Page snapshot

```yaml
- generic [ref=e1]:
  - banner [ref=e2]:
    - generic [ref=e7]:
      - text: Los CFD son instrumentos complejos y conllevan un alto riesgo de perder dinero rápidamente debido al apalancamiento.
      - generic [ref=e8]:
        - strong [ref=e9]: El 80.96 % de las cuentas de los inversores minoristas pierde dinero al operar con CFD con este proveedor.
        - text: Debes plantearte si entiendes cómo funcionan los CFD y si puedes permitirte asumir el elevado riesgo de perder tu dinero.
    - generic [ref=e11]:
      - link "Capital.com" [ref=e12] [cursor=pointer]:
        - /url: /es-int
        - img [ref=e13]
      - generic [ref=e18]:
        - navigation [ref=e19]:
          - button "Trading" [ref=e20]:
            - button "Trading" [ref=e21]:
              - generic [ref=e22]: Trading
          - button "Mercados" [ref=e23]:
            - button "Mercados" [ref=e24]:
              - generic [ref=e25]: Mercados
          - link "Precios" [ref=e28] [cursor=pointer]:
            - /url: /es-int/ways-to-trade/fees-and-charges
          - button "Sobre nosotros" [ref=e29]:
            - button "Sobre nosotros" [ref=e30]:
              - generic [ref=e31]: Sobre nosotros
        - button "es" [ref=e32] [cursor=pointer]:
          - generic [ref=e34]: es
      - generic [ref=e36]:
        - button "Iniciar sesión" [ref=e37] [cursor=pointer]: Iniciar sesión
        - button "Abrir una cuenta" [ref=e38] [cursor=pointer]: Abrir una cuenta
  - generic [ref=e41]:
    - generic [ref=e42]:
      - generic [ref=e43]:
        - generic [ref=e48]:
          - generic [ref=e50]:
            - heading "En mercados llenos de ruido, diseñamos para mejores decisiones" [level=1] [ref=e51]
            - generic [ref=e53]:
              - text: Global
              - text: Plataforma de trading de CFD
              - text: 6,500+ instrumentos
            - button "Abrir una cuenta" [ref=e54] [cursor=pointer]: Abrir una cuenta
          - generic [ref=e55]:
            - generic:
              - generic:
                - img "Hero slide 1 Bottom"
          - generic [ref=e57]:
            - link "Android" [ref=e58] [cursor=pointer]:
              - /url: /es-int/trading-platforms/mobile-apps
            - link "IOS" [ref=e59] [cursor=pointer]:
              - /url: /es-int/trading-platforms/mobile-apps
            - link "MT4" [ref=e60] [cursor=pointer]:
              - /url: /es-int/trading-platforms/mt4
            - link "MT5" [ref=e61] [cursor=pointer]:
              - /url: /es-int/trading-platforms/mt5
            - link "TradingView" [ref=e62] [cursor=pointer]:
              - /url: /es-int/trading-platforms/trading-view
            - link "Terminal web" [ref=e63] [cursor=pointer]:
              - /url: /es-int/trading-platforms/web-platform
        - generic [ref=e66]:
          - heading "Soporte local. Conexión global." [level=2] [ref=e67]:
            - generic [ref=e68]: Soporte local.
            - text: Conexión global.
          - paragraph [ref=e70]: Autorizada y regulada por la Comisión de Valores de Bahamas (SCB)
      - generic [ref=e72]:
        - img "MarketsFeature background" [ref=e74]
        - generic [ref=e75]:
          - generic [ref=e76]:
            - heading "6,500+ instrumentos. Un único entorno para tus decisiones" [level=2] [ref=e77]:
              - text: 6,500+ instrumentos.
              - text: Un único entorno para tus decisiones
            - link "Explora los mercados de CFD" [ref=e78] [cursor=pointer]:
              - /url: /es-int/markets
          - list [ref=e82]:
            - listitem [ref=e83]:
              - button "Materias primas" [ref=e84] [cursor=pointer]:
                - heading "Materias primas" [level=3] [ref=e87]
            - listitem [ref=e88]:
              - button "Criptoactivos" [ref=e89] [cursor=pointer]:
                - heading "Criptoactivos" [level=3] [ref=e92]
            - listitem [ref=e93]:
              - button "Intercambio" [ref=e94] [cursor=pointer]:
                - heading "Intercambio" [level=3] [ref=e97]
            - listitem [ref=e98]:
              - button "Acciones" [ref=e99] [cursor=pointer]:
                - heading "Acciones" [level=3] [ref=e102]
            - listitem [ref=e103]:
              - button "Bonos" [ref=e104] [cursor=pointer]:
                - heading "Bonos" [level=3] [ref=e107]
            - listitem [ref=e108]:
              - button "ETF" [ref=e109] [cursor=pointer]:
                - heading "ETF" [level=3] [ref=e112]
            - listitem [ref=e113]:
              - button "Índices" [ref=e114] [cursor=pointer]:
                - heading "Índices" [level=3] [ref=e117]
            - listitem [ref=e118]:
              - button "Tasas de interés" [ref=e119] [cursor=pointer]:
                - heading "Tasas de interés" [level=3] [ref=e122]
            - listitem [ref=e123]:
              - button "Materias primas" [ref=e124] [cursor=pointer]:
                - heading "Materias primas" [level=3] [ref=e127]
            - listitem [ref=e128]:
              - button "Criptoactivos" [ref=e129] [cursor=pointer]:
                - heading "Criptoactivos" [level=3] [ref=e132]
            - listitem [ref=e133]:
              - button "Intercambio" [ref=e134] [cursor=pointer]:
                - heading "Intercambio" [level=3] [ref=e137]
            - listitem [ref=e138]:
              - button "Acciones" [ref=e139] [cursor=pointer]:
                - heading "Acciones" [level=3] [ref=e142]
            - listitem [ref=e143]:
              - button "Bonos" [ref=e144] [cursor=pointer]:
                - heading "Bonos" [level=3] [ref=e147]
            - listitem [ref=e148]:
              - button "ETF" [ref=e149] [cursor=pointer]:
                - heading "ETF" [level=3] [ref=e152]
            - listitem [ref=e153]:
              - button "Índices" [ref=e154] [cursor=pointer]:
                - heading "Índices" [level=3] [ref=e157]
            - listitem [ref=e158]:
              - button "Tasas de interés" [ref=e159] [cursor=pointer]:
                - heading "Tasas de interés" [level=3] [ref=e162]
            - listitem [ref=e163]:
              - button "Materias primas" [ref=e164] [cursor=pointer]:
                - heading "Materias primas" [level=3] [ref=e167]
            - listitem [ref=e168]:
              - button "Criptoactivos" [ref=e169] [cursor=pointer]:
                - heading "Criptoactivos" [level=3] [ref=e172]
            - listitem [ref=e173]:
              - button "Intercambio" [ref=e174] [cursor=pointer]:
                - heading "Intercambio" [level=3] [ref=e177]
            - listitem [ref=e178]:
              - button "Acciones" [ref=e179] [cursor=pointer]:
                - heading "Acciones" [level=3] [ref=e182]
            - listitem [ref=e183]:
              - button "Bonos" [ref=e184] [cursor=pointer]:
                - heading "Bonos" [level=3] [ref=e187]
            - listitem [ref=e188]:
              - button "ETF" [ref=e189] [cursor=pointer]:
                - heading "ETF" [level=3] [ref=e192]
            - listitem [ref=e193]:
              - button "Índices" [ref=e194] [cursor=pointer]:
                - heading "Índices" [level=3] [ref=e197]
            - listitem [ref=e198]:
              - button "Tasas de interés" [ref=e199] [cursor=pointer]:
                - heading "Tasas de interés" [level=3] [ref=e202]
    - generic [ref=e203]:
      - generic [ref=e205]:
        - heading "En cualquier pantalla. Un solo sistema." [level=2] [ref=e206]:
          - text: En cualquier pantalla.
          - generic [ref=e207]: Un solo sistema.
        - paragraph [ref=e209]: Múltiples plataformas, todos los mercados y cualquier dispositivo. Tu infraestructura de trading.
        - generic [ref=e211]:
          - button "Obtén la app" [ref=e212] [cursor=pointer]: Obtén la app
          - link "Opera en escritorio" [ref=e213] [cursor=pointer]:
            - /url: /trading/platform/
      - generic:
        - generic:
          - generic:
            - img "Mobile platform"
        - generic:
          - generic:
            - img "Web platform"
    - generic [ref=e214]:
      - img "PricingScreen background" [ref=e216]
      - generic [ref=e218]:
        - heading "Opera con una estructura de costos clara" [level=2] [ref=e219]
        - generic [ref=e220]:
          - list [ref=e221]:
            - listitem [ref=e222]:
              - heading "Ganamos en los spreads de las operaciones ejecutadas" [level=3] [ref=e223]
              - paragraph [ref=e225]: Transparencia total antes de abrir tus posiciones.
            - listitem [ref=e226]:
              - heading "Sin tarifas de depósito o retiro" [level=3] [ref=e227]
              - paragraph [ref=e229]: Pagos confiables. Transferencias bancarias, tarjetas, billeteras electrónicas.
          - generic [ref=e231]:
            - paragraph [ref=e232]: Nuestra estructura completa de tarifas está disponible en nuestra
            - paragraph [ref=e233]:
              - link "página de Cargos y comisiones." [ref=e234] [cursor=pointer]:
                - /url: /es-int/ways-to-trade/fees-and-charges
    - generic [ref=e235]:
      - generic [ref=e237]:
        - img "risk graph 1" [ref=e239]
        - img "risk graph 2" [ref=e241]
      - generic [ref=e242]:
        - generic [ref=e244]:
          - heading "La mayoría de los traders pierde dinero" [level=2] [ref=e246]
          - heading "El mercado juega su papel" [level=2] [ref=e248]
          - heading "Tus decisiones marcan la diferencia" [level=2] [ref=e250]
        - generic [ref=e251]:
          - generic [ref=e253]:
            - heading "Configúralo con calma." [level=2] [ref=e254]
            - heading "Se activa bajo presión." [level=2] [ref=e255]
          - generic [ref=e256]:
            - generic [ref=e257]:
              - heading "Configura tu stop-loss antes de operar" [level=3] [ref=e258]
              - img "trading" [ref=e260]
            - generic [ref=e261]:
              - heading "Elige tu apalancamiento" [level=3] [ref=e262]
              - img "cfd" [ref=e264]
              - img "leverage" [ref=e266]
            - generic [ref=e267]:
              - heading "Confirma la orden" [level=3] [ref=e268]
              - img "bottomSheet" [ref=e270]
    - generic [ref=e271]:
      - generic [ref=e272]:
        - heading "La disciplina se nota. La confianza también." [level=2] [ref=e274]:
          - text: La disciplina se nota.
          - text: La confianza también.
        - generic [ref=e275]:
          - img "Award" [ref=e278]
          - generic [ref=e279]:
            - img "Secondary phone" [ref=e282]
            - img "Main phone" [ref=e285]
      - list [ref=e291]:
        - listitem [ref=e292]:
          - link "4.7 App Store 1,000+ reseñas" [ref=e293] [cursor=pointer]:
            - /url: https://capitalcom.onelink.me/700515151?cp_device_id=4865ad3d-5221-420a-82ea-f5e7d60b53e7&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
            - generic [ref=e294]:
              - generic [ref=e295]:
                - generic [ref=e296]: "4.7"
                - generic [ref=e297]: App Store
              - generic [ref=e298]: 1,000+ reseñas
        - listitem [ref=e299]:
          - link "4.6 Google Play 79,000+ reseñas" [ref=e300] [cursor=pointer]:
            - /url: https://capitalcom.onelink.me/700515151?af_web_dp=https%3A%2F%2Fplay.google.com%2Fstore%2Fapps%2Fdetails%3Fid%3Dcom.capital.trading&cp_device_id=4865ad3d-5221-420a-82ea-f5e7d60b53e7&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
            - generic [ref=e301]:
              - generic [ref=e302]:
                - generic [ref=e303]: "4.6"
                - generic [ref=e304]: Google Play
              - generic [ref=e305]: 79,000+ reseñas
        - listitem [ref=e306]:
          - link "4.5 TradingView 29,000+ reseñas" [ref=e307] [cursor=pointer]:
            - /url: https://www.tradingview.com/broker/Capitalcom/
            - generic [ref=e308]:
              - generic [ref=e309]:
                - generic [ref=e310]: "4.5"
                - generic [ref=e311]: TradingView
              - generic [ref=e312]: 29,000+ reseñas
        - listitem [ref=e313]:
          - link "4.6 Trustpilot 15,000+ reseñas" [ref=e314] [cursor=pointer]:
            - /url: https://www.trustpilot.com/review/capital.com
            - generic [ref=e315]:
              - generic [ref=e316]:
                - generic [ref=e317]: "4.6"
                - generic [ref=e318]: Trustpilot
              - generic [ref=e319]: 15,000+ reseñas
        - listitem [ref=e320]:
          - link "4.7 App Store 1,000+ reseñas" [ref=e321] [cursor=pointer]:
            - /url: https://capitalcom.onelink.me/700515151?cp_device_id=4865ad3d-5221-420a-82ea-f5e7d60b53e7&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
            - generic [ref=e322]:
              - generic [ref=e323]:
                - generic [ref=e324]: "4.7"
                - generic [ref=e325]: App Store
              - generic [ref=e326]: 1,000+ reseñas
        - listitem [ref=e327]:
          - link "4.6 Google Play 79,000+ reseñas" [ref=e328] [cursor=pointer]:
            - /url: https://capitalcom.onelink.me/700515151?af_web_dp=https%3A%2F%2Fplay.google.com%2Fstore%2Fapps%2Fdetails%3Fid%3Dcom.capital.trading&cp_device_id=4865ad3d-5221-420a-82ea-f5e7d60b53e7&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
            - generic [ref=e329]:
              - generic [ref=e330]:
                - generic [ref=e331]: "4.6"
                - generic [ref=e332]: Google Play
              - generic [ref=e333]: 79,000+ reseñas
        - listitem [ref=e334]:
          - link "4.5 TradingView 29,000+ reseñas" [ref=e335] [cursor=pointer]:
            - /url: https://www.tradingview.com/broker/Capitalcom/
            - generic [ref=e336]:
              - generic [ref=e337]:
                - generic [ref=e338]: "4.5"
                - generic [ref=e339]: TradingView
              - generic [ref=e340]: 29,000+ reseñas
        - listitem [ref=e341]:
          - link "4.6 Trustpilot 15,000+ reseñas" [ref=e342] [cursor=pointer]:
            - /url: https://www.trustpilot.com/review/capital.com
            - generic [ref=e343]:
              - generic [ref=e344]:
                - generic [ref=e345]: "4.6"
                - generic [ref=e346]: Trustpilot
              - generic [ref=e347]: 15,000+ reseñas
        - listitem [ref=e348]:
          - link "4.7 App Store 1,000+ reseñas" [ref=e349] [cursor=pointer]:
            - /url: https://capitalcom.onelink.me/700515151?cp_device_id=4865ad3d-5221-420a-82ea-f5e7d60b53e7&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
            - generic [ref=e350]:
              - generic [ref=e351]:
                - generic [ref=e352]: "4.7"
                - generic [ref=e353]: App Store
              - generic [ref=e354]: 1,000+ reseñas
        - listitem [ref=e355]:
          - link "4.6 Google Play 79,000+ reseñas" [ref=e356] [cursor=pointer]:
            - /url: https://capitalcom.onelink.me/700515151?af_web_dp=https%3A%2F%2Fplay.google.com%2Fstore%2Fapps%2Fdetails%3Fid%3Dcom.capital.trading&cp_device_id=4865ad3d-5221-420a-82ea-f5e7d60b53e7&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
            - generic [ref=e357]:
              - generic [ref=e358]:
                - generic [ref=e359]: "4.6"
                - generic [ref=e360]: Google Play
              - generic [ref=e361]: 79,000+ reseñas
        - listitem [ref=e362]:
          - link "4.5 TradingView 29,000+ reseñas" [ref=e363] [cursor=pointer]:
            - /url: https://www.tradingview.com/broker/Capitalcom/
            - generic [ref=e364]:
              - generic [ref=e365]:
                - generic [ref=e366]: "4.5"
                - generic [ref=e367]: TradingView
              - generic [ref=e368]: 29,000+ reseñas
        - listitem [ref=e369]:
          - link "4.6 Trustpilot 15,000+ reseñas" [ref=e370] [cursor=pointer]:
            - /url: https://www.trustpilot.com/review/capital.com
            - generic [ref=e371]:
              - generic [ref=e372]:
                - generic [ref=e373]: "4.6"
                - generic [ref=e374]: Trustpilot
              - generic [ref=e375]: 15,000+ reseñas
  - contentinfo [ref=e377]:
    - generic [ref=e378]:
      - link "Capital.com" [ref=e379] [cursor=pointer]:
        - /url: /es-int
        - img [ref=e380]
      - generic [ref=e384]:
        - link [ref=e385] [cursor=pointer]:
          - /url: https://twitter.com/capitalcom
        - link [ref=e386] [cursor=pointer]:
          - /url: https://www.linkedin.com/company/capital.com/
        - link [ref=e387] [cursor=pointer]:
          - /url: https://www.instagram.com/capitalcom/
        - link [ref=e388] [cursor=pointer]:
          - /url: https://www.tiktok.com/@capitalcom_international
        - link [ref=e389] [cursor=pointer]:
          - /url: https://www.facebook.com/capitalcom/
        - link [ref=e390] [cursor=pointer]:
          - /url: https://www.reddit.com/r/capitalcom/
      - generic [ref=e391]:
        - link "App Store" [ref=e392] [cursor=pointer]:
          - /url: https://capitalcom.onelink.me/700515151?cp_device_id=4865ad3d-5221-420a-82ea-f5e7d60b53e7&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
        - link "Google Play" [active] [ref=e393] [cursor=pointer]:
          - /url: https://capitalcom.onelink.me/700515151?af_web_dp=https%3A%2F%2Fplay.google.com%2Fstore%2Fapps%2Fdetails%3Fid%3Dcom.capital.trading&cp_device_id=4865ad3d-5221-420a-82ea-f5e7d60b53e7&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
        - link "AppGallery" [ref=e394] [cursor=pointer]:
          - /url: https://capitalcom.onelink.me/dooT/?cp_device_id=4865ad3d-5221-420a-82ea-f5e7d60b53e7&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
    - generic [ref=e395]:
      - generic [ref=e396]:
        - generic [ref=e397]:
          - generic [ref=e398]:
            - generic [ref=e399]: "País:"
            - button "Mexico" [ref=e400] [cursor=pointer]:
              - generic [ref=e402]: Mexico
          - generic [ref=e403]: •
          - generic [ref=e404]:
            - generic [ref=e405]: "Idioma:"
            - button "Spanish" [ref=e406] [cursor=pointer]:
              - generic [ref=e407]: Spanish
        - generic [ref=e408]:
          - generic [ref=e409]: "También puedes contactarnos:"
          - link "+525594356555" [ref=e412] [cursor=pointer]:
            - /url: tel:+525594356555
            - strong [ref=e413]: "+525594356555"
            - strong
          - generic [ref=e414]: •
          - link "support@capital.com" [ref=e416] [cursor=pointer]:
            - /url: mailto:support@capital.com
            - strong [ref=e417]: support@capital.com
      - generic [ref=e418]:
        - generic [ref=e419]:
          - strong [ref=e421]: Trading
          - generic [ref=e422]:
            - generic [ref=e423]:
              - generic [ref=e424]: Trading
              - generic [ref=e425]:
                - link "Operar con CFD" [ref=e427] [cursor=pointer]:
                  - /url: /es-int/ways-to-trade/cfd-trading
                - link "Obtener cuenta demo" [ref=e429] [cursor=pointer]:
                  - /url: /es-int/trading-platforms/demo-account
                - link "Obtén una cuenta Pro" [ref=e431] [cursor=pointer]:
                  - /url: /es-int/professional
            - generic [ref=e432]:
              - generic [ref=e433]: Plataformas
              - generic [ref=e434]:
                - link "Plataforma web" [ref=e436] [cursor=pointer]:
                  - /url: /es-int/trading-platforms/web-platform
                - link "Aplicación móvil" [ref=e438] [cursor=pointer]:
                  - /url: /es-int/trading-platforms/mobile-apps
            - generic [ref=e439]:
              - generic [ref=e440]: Integraciones
              - generic [ref=e441]:
                - link "TradingView" [ref=e443] [cursor=pointer]:
                  - /url: /es-int/trading-platforms/trading-view
                - link "MT4" [ref=e445] [cursor=pointer]:
                  - /url: /es-int/trading-platforms/mt4
                - link "MT5" [ref=e447] [cursor=pointer]:
                  - /url: /es-int/trading-platforms/mt5
                - link "Integración con IA" [ref=e449] [cursor=pointer]:
                  - /url: /es-int/trading-platforms/ai-integration
            - generic [ref=e450]:
              - generic [ref=e451]: Aprende
              - generic [ref=e452]:
                - link "Estrategias de trading" [ref=e454] [cursor=pointer]:
                  - /url: /es-int/learn/trading-strategies
                - link "Análisis técnico" [ref=e456] [cursor=pointer]:
                  - /url: /es-int/learn/technical-analysis
                - link "Psicología del trading" [ref=e458] [cursor=pointer]:
                  - /url: /es-int/learn/trading-psychology
                - link "Aprende" [ref=e460] [cursor=pointer]:
                  - /url: /es-int/learn
                - link "Guías de mercados" [ref=e462] [cursor=pointer]:
                  - /url: /es-int/learn/market-guides
                - link "Trading de OPI" [ref=e464] [cursor=pointer]:
                  - /url: /es-int/learn/ipo
        - generic [ref=e465]:
          - strong [ref=e467]: Mercados
          - generic [ref=e468]:
            - generic [ref=e469]:
              - generic [ref=e470]: Nuestros mercados
              - generic [ref=e471]:
                - link "Mercados" [ref=e473] [cursor=pointer]:
                  - /url: /es-int/markets
                - link "Acciones" [ref=e475] [cursor=pointer]:
                  - /url: /es-int/markets/shares
                - link "Divisas" [ref=e477] [cursor=pointer]:
                  - /url: /es-int/markets/forex
                - link "Índices" [ref=e479] [cursor=pointer]:
                  - /url: /es-int/markets/indices
                - link "Materias primas" [ref=e481] [cursor=pointer]:
                  - /url: /es-int/markets/commodities
                - link "Criptomonedas" [ref=e483] [cursor=pointer]:
                  - /url: /es-int/markets/cryptocurrencies
                - link "Bonos" [ref=e485] [cursor=pointer]:
                  - /url: /es-int/markets/bonds
                - link "Tasas de interés" [ref=e487] [cursor=pointer]:
                  - /url: /es-int/markets/interest-rates
            - generic [ref=e488]:
              - generic [ref=e489]: Información de mercado
              - link "Análisis de mercado" [ref=e492] [cursor=pointer]:
                - /url: /es-int/analysis
        - link "Precios" [ref=e495] [cursor=pointer]:
          - /url: /es-int/ways-to-trade/fees-and-charges
          - strong [ref=e496]: Precios
        - generic [ref=e497]:
          - strong [ref=e499]: Sobre nosotros
          - generic [ref=e500]:
            - generic [ref=e501]:
              - generic [ref=e502]: Quiénes somos
              - generic [ref=e503]:
                - link "Quiénes somos" [ref=e505] [cursor=pointer]:
                  - /url: /es-int/about-us
                - link "Nuestras oficinas" [ref=e507] [cursor=pointer]:
                  - /url: /es-int/about-us/our-offices
                - link "¿Es seguro Capital.com?" [ref=e509] [cursor=pointer]:
                  - /url: /es-int/security-measures
                - link "Nuestro modelo de negocio" [ref=e511] [cursor=pointer]:
                  - /url: /es-int/about-us/how-capital-makes-money
            - generic [ref=e512]:
              - generic [ref=e513]: Trabaja con nosotros
              - generic [ref=e514]:
                - link "Programas de colaboración" [ref=e516] [cursor=pointer]:
                  - /url: /es-int/partnerships
                - link "Recomienda a un amigo" [ref=e518] [cursor=pointer]:
                  - /url: /es-int/refer-a-friend
            - generic [ref=e519]:
              - generic [ref=e520]: Ayuda
              - generic [ref=e521]:
                - link "Centro de ayuda" [ref=e523] [cursor=pointer]:
                  - /url: /es-int/help
                - link "Vulnerabilidad del cliente" [ref=e525] [cursor=pointer]:
                  - /url: /es-int/help/client-vulnerability
                - link "Contáctanos" [ref=e527] [cursor=pointer]:
                  - /url: /es-int/contact-us
            - generic [ref=e528]:
              - generic [ref=e529]: Legal
              - generic [ref=e530]:
                - link "Términos y políticas" [ref=e532] [cursor=pointer]:
                  - /url: /es-int/terms-and-policies
                - link "Quejas" [ref=e534] [cursor=pointer]:
                  - /url: /es-int/help/complaints
    - generic [ref=e536]:
      - paragraph [ref=e537]:
        - text: Los CFD son instrumentos complejos y conllevan un alto riesgo de perder dinero rápidamente debido al apalancamiento.
        - generic [ref=e538]:
          - strong [ref=e539]: El 80.96 % de las cuentas de los inversores minoristas pierde dinero al operar con CFD con este proveedor.
          - text: Debes plantearte si entiendes cómo funcionan los CFD y si puedes permitirte asumir el elevado riesgo de perder tu dinero.
      - paragraph
      - paragraph [ref=e540]: "Capital Com Online Investments Ltd es una compañía de responsabilidad limitada con número de sociedad 209236B. Capital Com Online Investments Ltd es una compañía registrada en la Commonwealth de las Bahamas y autorizada por la Comisión de Valores de las Bahamas con el número de licencia SIA-F245. El domicilio social de la compañía se encuentra en #3 Bayside Executive Park, Blake Road y West Bay Street, P. O. Box CB 13012, Nassau (Bahamas)."
    - generic [ref=e541]:
      - paragraph [ref=e542]: © 2026 Capital Com Online Investments Ltd
      - generic [ref=e543]:
        - link "Mapa del sitio" [ref=e544] [cursor=pointer]:
          - /url: /es-int/sitemap
        - link "Configuración de cookies" [ref=e545] [cursor=pointer]:
          - /url: ""
        - link:
          - /url: /es-int
        - link "Términos y condiciones" [ref=e546] [cursor=pointer]:
          - /url: /es-int/terms-and-policies
        - link "Procedimiento de reclamaciones (SCB)" [ref=e547] [cursor=pointer]:
          - /url: /es-int/help/complaints
  - button [ref=e548] [cursor=pointer]
  - alert [ref=e550]
```

# Test source

```ts
  1   | import { expect } from "@playwright/test";
  2   | import { ctaRegistry } from "../test_data/CTA/pages.cta.registry";
  3   | import { expectNoPageError } from "../helpers/expectNoPageError";
  4   | 
  5   | export async function expectPageState(
  6   |   page,
  7   |   action,
  8   |   expectation,
  9   |   testInfo,
  10  |   locator,
  11  |   newPage,
  12  | ) {
  13  |   console.log("EXPECTATION ASSERTIONS", expectation);
  14  |   const currentUrl = testInfo.project.use.baseURL;
  15  |   const currentLicense = testInfo.project.use.licenseName;
  16  |   const currentLang = testInfo.project.use.langName;
  17  |   // console.log("Current URL: ", currentUrl);
  18  | 
  19  |   const expectationType =
  20  |     typeof expectation === "string" ? expectation : expectation.type;
  21  | 
  22  |   switch (expectationType) {
  23  |     case "redirects to platform":
  24  |       await expect(page).toHaveURL(/trading\/platform/);
  25  |       await expectNoPageError(page);
  26  |       break;
  27  | 
  28  |     case "shows signup form":
  29  |       await expect(
  30  |         // page.locator('form[data-sentry-component="SignUp"]'),
  31  |         page.locator('[data-type="SIGN_UP_close"]'),
  32  |       ).toBeVisible();
  33  |       break;
  34  | 
  35  |     case "shows login form":
  36  |       await expect(page.locator('[data-testid="modal-title"]'));
  37  |       break;
  38  | 
  39  |     case "redirect": {
  40  |       const pageConfig = ctaRegistry[expectation.page].path;
  41  | 
  42  |       // const pagePath = ctaRegistry[expectation.page].path;
  43  |       const pagePath =
  44  |         typeof pageConfig === "function"
  45  |           ? pageConfig(currentLicense)
  46  |           : pageConfig;
  47  | 
  48  |       const expectedURL = pagePath ? `${currentUrl}/${pagePath}` : currentUrl;
  49  |       await expect(page).toHaveURL(new RegExp(`${expectedURL}/?$`));
  50  |       await expectNoPageError(page);
  51  |       break;
  52  |     }
  53  | 
  54  |     case "opens external link": {
  55  |       const href = await locator.getAttribute("href");
> 56  |       expect(href).toContain(action.expectedHrefContains);
      |                    ^ Error: expect(received).toContain(expected) // indexOf
  57  |       await expect(locator).toHaveAttribute("target", "_blank");
  58  | 
  59  |       expect(newPage, "External link did not open a new page").toBeTruthy();
  60  | 
  61  |       await newPage
  62  |         .waitForLoadState("domcontentloaded", {
  63  |           timeout: 5000,
  64  |         })
  65  |         .catch(() => {});
  66  |       // expect(newPage.url()).toContain(action.expectedHrefContains);
  67  |       await expectNoPageError(newPage);
  68  |       break;
  69  |     }
  70  | 
  71  |     case "opens regional settings window": {
  72  |       await expect(page.locator('[data-sentry-component="CountryLangSelect"]'));
  73  |       await expectNoPageError(page);
  74  |       break;
  75  |     }
  76  | 
  77  |     case "exist corresponding license": {
  78  |       const expectedLicenses = action.licenseText?.[currentLicense];
  79  | 
  80  |       if (expectedLicenses?.length) {
  81  |         for (const text of expectedLicenses) {
  82  |           await expect(locator).toContainText(text);
  83  |         }
  84  |       } else {
  85  |         await expect(locator).toContainText(currentLicense);
  86  |       }
  87  | 
  88  |       break;
  89  |     }
  90  | 
  91  |     case "opens cookie menu": {
  92  |       await expect(page.locator(".consent-pc-modal__content"));
  93  |       await expectNoPageError(page);
  94  |       break;
  95  |     }
  96  | 
  97  |     case "opens pdf document": {
  98  |       const href = await locator.getAttribute("href");
  99  | 
  100 |       expect(href).toContain(action.expectedHrefContains);
  101 |       await expect(locator).toHaveAttribute("target", "_blank");
  102 | 
  103 |       const browserName = testInfo.project.use.browserName;
  104 | 
  105 |       if (browserName.includes("webkit")) {
  106 |         const [download] = await Promise.all([
  107 |           page.waitForEvent("download"),
  108 |           locator.click(),
  109 |         ]);
  110 | 
  111 |         const path = await download.path();
  112 |         expect(path).not.toBeNull();
  113 | 
  114 |         const fs = await import("node:fs/promises");
  115 |         const stat = await fs.stat(path);
  116 | 
  117 |         expect(
  118 |           stat.size,
  119 |           `Downloaded file "${download.suggestedFilename()}" is empty`,
  120 |         ).toBeGreaterThan(0);
  121 |       } else {
  122 |         const [pdfPage] = await Promise.all([
  123 |           page.context().waitForEvent("page"),
  124 |           locator.click(),
  125 |         ]);
  126 | 
  127 |         await pdfPage.waitForLoadState("domcontentloaded");
  128 | 
  129 |         expect(pdfPage.url()).toContain(action.expectedHrefContains);
  130 |         await expect(pdfPage.locator("body")).not.toContainText(
  131 |           "HTTP ERROR 404",
  132 |         );
  133 |         await expectNoPageError(pdfPage);
  134 |       }
  135 |       break;
  136 |     }
  137 | 
  138 |     case "opens link on currentURL": {
  139 |       const currentUrl = page.url();
  140 | 
  141 |       console.log("EXPECTED:", await locator.getAttribute("href"));
  142 |       console.log("ACTUAL:", currentUrl);
  143 | 
  144 |       expect(currentUrl).toContain(action.expectedHrefContains);
  145 |       await expectNoPageError(page);
  146 | 
  147 |       break;
  148 |     }
  149 | 
  150 |     default:
  151 |       throw new Error(`Unknown expectation: ${expectation}`);
  152 |   }
  153 | }
  154 | 
```