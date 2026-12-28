# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: cta/generated.cta.spec.js >> indices page | tradingInstrument | tradedBtn
- Location: tests/cta/generated.cta.spec.js:37:7

# Error details

```
Error: expect(locator).toBeVisible() failed

Locator: locator('[data-type="wdg_most_traded_btn"]').first()
Expected: visible
Timeout: 5000ms
Error: element(s) not found

Call log:
  - Expect "toBeVisible" with timeout 5000ms
  - waiting for locator('[data-type="wdg_most_traded_btn"]').first()

```

```yaml
- banner:
  - text: Los CFD son instrumentos complejos y conllevan un alto riesgo de perder dinero rápidamente debido al apalancamiento.
  - strong: El 80.96 % de las cuentas de los inversores minoristas pierde dinero al operar con CFD con este proveedor.
  - text: Debes plantearte si entiendes cómo funcionan los CFD y si puedes permitirte asumir el elevado riesgo de perder tu dinero.
  - link "Capital.com":
    - /url: /es-int
    - img
  - navigation:
    - button "Trading":
      - button "Trading"
    - button "Mercados":
      - button "Mercados"
    - link "Precios":
      - /url: /es-int/ways-to-trade/fees-and-charges
    - button "Sobre nosotros":
      - button "Sobre nosotros"
  - button "es"
  - button "Iniciar sesión"
  - button "Abrir una cuenta"
- paragraph:
  - link "Inicio":
    - /url: /es-int
  - text: •
  - link "Mercados":
    - /url: /es-int/markets
  - text: •
  - link "Índices":
    - /url: /es-int/markets/indices
  - text: •US Tech 100
- heading "Operar US Tech 100 - US100 CFD" [level=1]
- button "Agregar a favoritos"
- strong: "27831.5"
- text: "-0.51%"
- link:
  - /url: ""
- button "1 m"
- button "5 m"
- button "15 m"
- button "30 m"
- button "1 h"
- button "4 h"
- button "1 d"
- button "1 s"
- img "US100"
- button "Ver gráfico detallado"
- link "Vender 27831.5":
  - /url: /instrument?id=15839732013552836
- link "Comprar 27833.3":
  - /url: /instrument?id=15839732013552836
- text: "1.8 Mínimo: 27645.7 Máximo: 28112.4"
- table
- text: "Vendedores: 40.81% Compradores: 59.19%"
- button "Horario de trading del mercado":
  - paragraph: Horario de trading del mercado
  - strong: Abierto ahora
- strong: Las rentabilidades pasadas no es un indicador fiable de los resultados futuros. Los precios de las acciones son indicativos y pueden diferir de los reales.
- button "Resumen"
- button "Datos históricos"
- strong: Condiciones de trading
- table:
  - rowgroup:
    - 'row "Tipo Este mercado financiero está disponible para hacer trading con CFD. Obtén más información sobre: CFD CFD"':
      - 'cell "Tipo Este mercado financiero está disponible para hacer trading con CFD. Obtén más información sobre: CFD CFD"':
        - text: "Tipo Este mercado financiero está disponible para hacer trading con CFD. Obtén más información sobre:"
        - link "CFD":
          - /url: /es-int/ways-to-trade/cfd-trading
        - text: CFD
    - row "Spread 1.8":
      - cell "Spread"
      - cell "1.8"
    - row "Ajuste de financiamiento nocturno de posición larga Ajuste de financiamiento nocturno de posición larga Margen. Tu inversión $1,000.00 Ajuste de financiamiento nocturno Cargos por el valor total de la posición -0.02307 % (-$23.10) Tamaño de la operación con apalancamiento ~$100,000.00 Dinero del apalancamiento ~ $$99,000.00 Ir a la plataforma -0.02307%":
      - cell "Ajuste de financiamiento nocturno de posición larga Ajuste de financiamiento nocturno de posición larga Margen. Tu inversión $1,000.00 Ajuste de financiamiento nocturno Cargos por el valor total de la posición -0.02307 % (-$23.10) Tamaño de la operación con apalancamiento ~$100,000.00 Dinero del apalancamiento ~ $$99,000.00 Ir a la plataforma":
        - text: Ajuste de financiamiento nocturno de posición larga
        - strong: Ajuste de financiamiento nocturno de posición larga
        - table
        - separator
        - table:
          - rowgroup:
            - row "Margen. Tu inversión $1,000.00":
              - cell "Margen. Tu inversión"
              - cell "$1,000.00"
            - row "Ajuste de financiamiento nocturno Cargos por el valor total de la posición -0.02307 % (-$23.10)":
              - cell "Ajuste de financiamiento nocturno Cargos por el valor total de la posición"
              - cell "-0.02307 % (-$23.10)"
        - paragraph:
          - strong: Tamaño de la operación con apalancamiento ~$100,000.00
        - paragraph:
          - strong: Dinero del apalancamiento ~ $$99,000.00
        - separator
        - link "Ir a la plataforma":
          - /url: ""
      - cell "-0.02307%"
    - row "Ajuste de financiamiento nocturno de posición corta Ajuste de financiamiento nocturno de posición corta Margen. Tu inversión $1,000.00 Ajuste de financiamiento nocturno Cargos por el valor total de la posición 0.00085 % ($0.80) Tamaño de la operación con apalancamiento ~$100,000.00 Dinero del apalancamiento ~ $$99,000.00 Ir a la plataforma 0.00085%":
      - cell "Ajuste de financiamiento nocturno de posición corta Ajuste de financiamiento nocturno de posición corta Margen. Tu inversión $1,000.00 Ajuste de financiamiento nocturno Cargos por el valor total de la posición 0.00085 % ($0.80) Tamaño de la operación con apalancamiento ~$100,000.00 Dinero del apalancamiento ~ $$99,000.00 Ir a la plataforma":
        - text: Ajuste de financiamiento nocturno de posición corta
        - strong: Ajuste de financiamiento nocturno de posición corta
        - table
        - separator
        - table:
          - rowgroup:
            - row "Margen. Tu inversión $1,000.00":
              - cell "Margen. Tu inversión"
              - cell "$1,000.00"
            - row "Ajuste de financiamiento nocturno Cargos por el valor total de la posición 0.00085 % ($0.80)":
              - cell "Ajuste de financiamiento nocturno Cargos por el valor total de la posición"
              - cell "0.00085 % ($0.80)"
        - paragraph:
          - strong: Tamaño de la operación con apalancamiento ~$100,000.00
        - paragraph:
          - strong: Dinero del apalancamiento ~ $$99,000.00
        - separator
        - link "Ir a la plataforma":
          - /url: ""
      - cell "0.00085%"
    - row "Hora de ajuste del financiamiento nocturno 22:00 (UTC)":
      - cell "Hora de ajuste del financiamiento nocturno"
      - cell "22:00 (UTC)"
    - row "Divisa USD":
      - cell "Divisa"
      - cell "USD"
    - row "Cantidad mínima operada 0.001":
      - cell "Cantidad mínima operada"
      - cell "0.001"
    - row "Margen 1.00%":
      - cell "Margen"
      - cell "1.00%"
    - row "Bolsa":
      - cell "Bolsa"
      - cell
    - row "Comisión sobre el trading1 0%":
      - cell "Comisión sobre el trading1":
        - text: Comisión sobre el trading
        - superscript: "1"
      - cell "0%"
    - row "Prima por stop-loss garantizado Se cobra una tarifa por stop-loss garantizado (GSL, por sus siglas en inglés) solo si se activa el GSL. Consulta la sección de Cargos y tarifas de nuestro sitio web para más detalles. 0.02%":
      - cell "Prima por stop-loss garantizado Se cobra una tarifa por stop-loss garantizado (GSL, por sus siglas en inglés) solo si se activa el GSL. Consulta la sección de Cargos y tarifas de nuestro sitio web para más detalles.":
        - text: Prima por stop-loss garantizado Se cobra una tarifa por stop-loss garantizado (GSL, por sus siglas en inglés) solo si se activa el GSL. Consulta la sección de
        - link "Cargos y tarifas":
          - /url: /es-int/ways-to-trade/fees-and-charges
        - text: de nuestro sitio web para más detalles.
      - cell "0.02%"
- paragraph:
  - superscript: "1"
  - text: Nuestro cargo por ejecutar tu operación es el spread, que representa la diferencia entre el precio de compra y el de venta. Para conocer más, chequea la sección
  - link "Cargos y tarifas":
    - /url: https://capital.com/es-int/ways-to-trade/fees-and-charges
  - text: de nuestro sitio web
- main:
  - heading "Operar US Tech 100 - US100" [level=2]
  - heading "Últimos artículos sobre índices" [level=2]
  - link "Trading del Nasdaq 100 mientras el presidente Powell es investigado":
    - /url: /es-int/analysis/nasdaq100-january122026-2
    - img "Trading del Nasdaq 100 mientras el presidente Powell es investigado"
  - link "Trading del Nasdaq 100 mientras el presidente Powell es investigado":
    - /url: /es-int/analysis/nasdaq100-january122026-2
  - text: Los movimientos de aversión al riesgo en el mercado financiero provocan una caída en los futuros, pero se requerirá un poco más para sacudir los aspectos técnicos positivos a largo plazo y el sentimiento mayoritario de compra entre los traders. 13:02, 12 enero 2026
  - link "Operando el Nasdaq 100 con el Progreso de la Reapertura":
    - /url: /es-int/analysis/nasdaq100-november102025
    - img "Operando el Nasdaq 100 con el Progreso de la Reapertura"
  - link "Operando el Nasdaq 100 con el Progreso de la Reapertura":
    - /url: /es-int/analysis/nasdaq100-november102025
  - text: Comienzo optimista para los mercados tras las actualizaciones fundamentales, aunque la perspectiva técnica se mantiene sin cambios en ambos marcos temporales mientras que el sentimiento de los traders es mayoritariamente largo. 17:39, 10 noviembre 2025
  - link "Operando el Nasdaq 100 por Encima de 24,000":
    - /url: /es-int/analysis/nasdaq-september152025-2
    - img "Operando el Nasdaq 100 por Encima de 24,000"
  - link "Operando el Nasdaq 100 por Encima de 24,000":
    - /url: /es-int/analysis/nasdaq-september152025-2
  - text: Otro hito para el índice de gran peso tecnológico ayuda a mantener la perspectiva técnica alcista, pero en cuanto al sentimiento, es una historia de sesgos opuestos entre los especuladores del CoT y los clientes de Capital.com. 15:50, 15 septiembre 2025
  - link:
    - /url: /es-int/analysis/nasdaq-100-forecast
  - link "Predicción del índice US Tech 100 por analistas terceros":
    - /url: /es-int/analysis/nasdaq-100-forecast
  - text: El US Tech 100 ha caído aproximadamente un 5.08 % interanual (a finales de abril de 2025) y un 11.21 % en lo que va del año, basado en su precio de apertura del 23 de abril de 2025 de $9,201.47. 12:07, 15 mayo 2025
  - strong: Noticias relacionadas
  - text: Reuters News 14:12 (UTC), 24 Diciembre 2026
  - link "MERCADOS GLOBALES-Bolsas suben gracias a tregua comercial EEUU-China y fortaleza del dólar":
    - /url: /es-int/news/mercados-globales-bolsas-suben-gracias-a-tregua-comercial-eeuu-china-y-fortaleza
    - strong: MERCADOS GLOBALES-Bolsas suben gracias a tregua comercial EEUU-China y fortaleza del dólar
  - text: Reuters News 13:16 (UTC), 24 Diciembre 2026
  - link "MERCADOS MUNDIALES-Las bolsas reciben impulso navideño por la tregua comercial entre EEUU y China, mientras el dólar se mantiene firme":
    - /url: /es-int/news/mercados-mundiales-las-bolsas-reciben-impulso-navideno-por-la-tregua-comercial
    - strong: MERCADOS MUNDIALES-Las bolsas reciben impulso navideño por la tregua comercial entre EEUU y China, mientras el dólar se mantiene firme
  - text: Reuters News 08:56 (UTC), 24 Diciembre 2026
  - link "MERCADOS MUNDIALES-La tregua comercial entre EEUU y China da un impulso navideño a las bolsas":
    - /url: /es-int/news/mercados-mundiales-la-tregua-comercial-entre-eeuu-y-china-da-un
    - strong: MERCADOS MUNDIALES-La tregua comercial entre EEUU y China da un impulso navideño a las bolsas
  - text: Reuters News 13:38 (UTC), 23 Diciembre 2026
  - link "RESUMEN DEL MERCADO BURSÁTIL ESTADOUNIDENSE-Los futuros de las bolsas estadounidenses recortan sus ganancias tras datos económicos":
    - /url: /es-int/news/resumen-del-mercado-bursatil-estadounidense-los-futuros-de-las-bolsas-estadounidenses
    - strong: RESUMEN DEL MERCADO BURSÁTIL ESTADOUNIDENSE-Los futuros de las bolsas estadounidenses recortan sus ganancias tras datos económicos
  - text: Reuters News 11:32 (UTC), 18 Diciembre 2026
  - link "MORNING BID AMÉRICAS-¿Ha salido Nvidia de la lista de los traviesos de Papá Noel?":
    - /url: /es-int/news/morning-bid-americas-ha-salido-nvidia-de-la-lista-de-los
    - strong: MORNING BID AMÉRICAS-¿Ha salido Nvidia de la lista de los traviesos de Papá Noel?
- complementary
- heading "Opiniones y valoraciones de los usuarios" [level=2]
- text: Lee las opiniones de nuestros clientes, sea cual sea su nivel de experiencia.
- region:
  - group "1 of 15":
    - link "2025-07-02 v******_u********** El mejor broker que he conocido después de probar con muchos, obviamente para que nombrarlos. Por ejemplo, la primera razón que empecé a usar Capital fue la llegada de mi dinero de inmediato a mi cuenta bancaria, a diferencia de las existentes en el mercado que tardan días o tienen mucha burocracia; y la segunda razón, que te devuelve dinero por el hecho de operar en un mercado determinado, debido a los spread y al volumen existente. Mientras más activo seas, más dinero te reembolsa. Muchas grac":
      - /url: https://www.tradingview.com/broker/Capitalcom/
      - text: 2025-07-02
      - strong: v******_u**********
      - paragraph: El mejor broker que he conocido después de probar con muchos, obviamente para que nombrarlos. Por ejemplo, la primera razón que empecé a usar Capital fue la llegada de mi dinero de inmediato a mi cuenta bancaria, a diferencia de las existentes en el mercado que tardan días o tienen mucha burocracia; y la segunda razón, que te devuelve dinero por el hecho de operar en un mercado determinado, debido a los spread y al volumen existente. Mientras más activo seas, más dinero te reembolsa. Muchas grac
  - group "2 of 15":
    - link "2025-06-20 B***** B****** E****** Muy atentos a cada duda o inconveniente que tienes, te responden súper rápido y son muy claros, muy buena aplicación, súper recomendable":
      - /url: https://www.trustpilot.com/review/capital.com
      - text: 2025-06-20
      - strong: B***** B****** E******
      - paragraph: Muy atentos a cada duda o inconveniente que tienes, te responden súper rápido y son muy claros, muy buena aplicación, súper recomendable
  - group "3 of 15":
    - link "2025-06-08 C***** A****** Excelente servicio, me ayudaron en tiempo récord en la solución a mi solicitud, es agradable sentir este respaldo. Recomendados totalmente.":
      - /url: https://www.trustpilot.com/review/capital.com
      - text: 2025-06-08
      - strong: C***** A******
      - paragraph: Excelente servicio, me ayudaron en tiempo récord en la solución a mi solicitud, es agradable sentir este respaldo. Recomendados totalmente.
  - group "4 of 15":
    - link "2025-06-05 n******* El mejor de todos, un excelente servicio y una rápida respuesta y un retiro súper rápido sin comisión":
      - /url: https://www.tradingview.com/broker/Capitalcom/
      - text: 2025-06-05
      - strong: n*******
      - paragraph: El mejor de todos, un excelente servicio y una rápida respuesta y un retiro súper rápido sin comisión
  - button "Go to last slide"
  - button "Next slide"
- paragraph: Estas son nuestras reseñas de 4 y 5 estrellas. Los datos específicos del usuario se han anonimizado intencionadamente para salvaguardar su privacidad de conformidad con los requisitos del RGPD
- link "4.5":
  - /url: https://www.tradingview.com/broker/Capitalcom/
  - strong: "4.5"
- link "Calificaciones y reseñas 4.7":
  - /url: https://capitalcom.onelink.me/700515151?cp_device_id=534582f3-669b-4030-bea9-fc3e9242c362&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
  - strong: Calificaciones y reseñas
  - strong: "4.7"
- link "Calificaciones y reseñas 4.6":
  - /url: https://capitalcom.onelink.me/700515151?af_web_dp=https%3A%2F%2Fplay.google.com%2Fstore%2Fapps%2Fdetails%3Fid%3Dcom.capital.trading&cp_device_id=534582f3-669b-4030-bea9-fc3e9242c362&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
  - strong: Calificaciones y reseñas
  - strong: "4.6"
- link "4.6":
  - /url: https://www.trustpilot.com/review/capital.com
  - strong: "4.6"
- heading "Tres pasos para empezar" [level=2]
- button "1. Crea tu cuenta (sujeto a requisitos de elegibilidad)"
- text: 1. Crea tu cuenta (sujeto a requisitos de elegibilidad) 2. Deposita fondos como desees 3. Comienza cuando estés listo
- contentinfo:
  - link "Capital.com":
    - /url: /es-int
    - img
  - link:
    - /url: https://twitter.com/capitalcom
  - link:
    - /url: https://www.linkedin.com/company/capital.com/
  - link:
    - /url: https://www.instagram.com/capitalcom/
  - link:
    - /url: https://www.tiktok.com/@capitalcom_international
  - link:
    - /url: https://www.facebook.com/capitalcom/
  - link:
    - /url: https://www.reddit.com/r/capitalcom/
  - link "App Store":
    - /url: https://capitalcom.onelink.me/700515151?cp_device_id=534582f3-669b-4030-bea9-fc3e9242c362&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
  - link "Google Play":
    - /url: https://capitalcom.onelink.me/700515151?af_web_dp=https%3A%2F%2Fplay.google.com%2Fstore%2Fapps%2Fdetails%3Fid%3Dcom.capital.trading&cp_device_id=534582f3-669b-4030-bea9-fc3e9242c362&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
  - link "AppGallery":
    - /url: https://capitalcom.onelink.me/dooT/?cp_device_id=534582f3-669b-4030-bea9-fc3e9242c362&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
  - text: "País:"
  - button "Mexico"
  - text: "• Idioma:"
  - button "Spanish"
  - text: "También puedes contactarnos:"
  - link "+525594356555":
    - /url: tel:+525594356555
    - strong: "+525594356555"
    - strong
  - text: •
  - link "support@capital.com":
    - /url: mailto:support@capital.com
    - strong: support@capital.com
  - strong: Trading
  - text: Trading
  - link "Operar con CFD":
    - /url: /es-int/ways-to-trade/cfd-trading
  - link "Obtener cuenta demo":
    - /url: /es-int/trading-platforms/demo-account
  - link "Obtén una cuenta Pro":
    - /url: /es-int/professional
  - text: Plataformas
  - link "Plataforma web":
    - /url: /es-int/trading-platforms/web-platform
  - link "Aplicación móvil":
    - /url: /es-int/trading-platforms/mobile-apps
  - text: Integraciones
  - link "TradingView":
    - /url: /es-int/trading-platforms/trading-view
  - link "MT4":
    - /url: /es-int/trading-platforms/mt4
  - link "MT5":
    - /url: /es-int/trading-platforms/mt5
  - link "Integración con IA":
    - /url: /es-int/trading-platforms/ai-integration
  - text: Aprende
  - link "Estrategias de trading":
    - /url: /es-int/learn/trading-strategies
  - link "Análisis técnico":
    - /url: /es-int/learn/technical-analysis
  - link "Psicología del trading":
    - /url: /es-int/learn/trading-psychology
  - link "Aprende":
    - /url: /es-int/learn
  - link "Guías de mercados":
    - /url: /es-int/learn/market-guides
  - link "Trading de OPI":
    - /url: /es-int/learn/ipo
  - strong: Mercados
  - text: Nuestros mercados
  - link "Mercados":
    - /url: /es-int/markets
  - link "Acciones":
    - /url: /es-int/markets/shares
  - link "Divisas":
    - /url: /es-int/markets/forex
  - link "Índices":
    - /url: /es-int/markets/indices
  - link "Materias primas":
    - /url: /es-int/markets/commodities
  - link "Criptomonedas":
    - /url: /es-int/markets/cryptocurrencies
  - link "Bonos":
    - /url: /es-int/markets/bonds
  - link "Tasas de interés":
    - /url: /es-int/markets/interest-rates
  - text: Información de mercado
  - link "Análisis de mercado":
    - /url: /es-int/analysis
  - link "Precios":
    - /url: /es-int/ways-to-trade/fees-and-charges
    - strong: Precios
  - strong: Sobre nosotros
  - text: Quiénes somos
  - link "Quiénes somos":
    - /url: /es-int/about-us
  - link "Nuestras oficinas":
    - /url: /es-int/about-us/our-offices
  - link "¿Es seguro Capital.com?":
    - /url: /es-int/security-measures
  - link "Nuestro modelo de negocio":
    - /url: /es-int/about-us/how-capital-makes-money
  - text: Trabaja con nosotros
  - link "Programas de colaboración":
    - /url: /es-int/partnerships
  - link "Recomienda a un amigo":
    - /url: /es-int/refer-a-friend
  - text: Ayuda
  - link "Centro de ayuda":
    - /url: /es-int/help
  - link "Vulnerabilidad del cliente":
    - /url: /es-int/help/client-vulnerability
  - link "Contáctanos":
    - /url: /es-int/contact-us
  - text: Legal
  - link "Términos y políticas":
    - /url: /es-int/terms-and-policies
  - link "Quejas":
    - /url: /es-int/help/complaints
  - paragraph:
    - text: Los CFD son instrumentos complejos y conllevan un alto riesgo de perder dinero rápidamente debido al apalancamiento.
    - strong: El 80.96 % de las cuentas de los inversores minoristas pierde dinero al operar con CFD con este proveedor.
    - text: Debes plantearte si entiendes cómo funcionan los CFD y si puedes permitirte asumir el elevado riesgo de perder tu dinero.
  - paragraph
  - paragraph: "Capital Com Online Investments Ltd es una compañía de responsabilidad limitada con número de sociedad 209236B. Capital Com Online Investments Ltd es una compañía registrada en la Commonwealth de las Bahamas y autorizada por la Comisión de Valores de las Bahamas con el número de licencia SIA-F245. El domicilio social de la compañía se encuentra en #3 Bayside Executive Park, Blake Road y West Bay Street, P. O. Box CB 13012, Nassau (Bahamas)."
  - paragraph: © 2026 Capital Com Online Investments Ltd
  - link "Mapa del sitio":
    - /url: /es-int/sitemap
  - link "Configuración de cookies":
    - /url: ""
  - link:
    - /url: /es-int
  - link "Términos y condiciones":
    - /url: /es-int/terms-and-policies
  - link "Procedimiento de reclamaciones (SCB)":
    - /url: /es-int/help/complaints
- button
- alert: Operar US Tech 100 - US100 CFD
```

# Test source

```ts
  2   | 
  3   | export class CTAComponent {
  4   |   constructor(page, sectionConfig) {
  5   |     this.page = page;
  6   |     // this.root = page.locator(sectionConfig.root);
  7   |     this.actions = sectionConfig.actions || {};
  8   |     this.helpers = sectionConfig.helpers || {};
  9   |     this.setup = sectionConfig.setup;
  10  |     // this.skipRootValidation = sectionConfig.skipRootValidation;
  11  |     this.root = this.resolveLocator(sectionConfig.root);
  12  |   }
  13  | 
  14  |   async expectVisible() {
  15  |     await expect(this.root).toBeVisible({ timeout: 20000 });
  16  |   }
  17  | 
  18  |   resolveLocator(locatorConfig) {
  19  |     if (!locatorConfig) {
  20  |       throw new Error("Locator is undefined in CTA config");
  21  |     }
  22  | 
  23  |     if (
  24  |       typeof locatorConfig !== "string" &&
  25  |       typeof locatorConfig !== "function"
  26  |     ) {
  27  |       throw new Error(
  28  |         `Invalid locator type: ${typeof locatorConfig}. Value: ${JSON.stringify(locatorConfig)}`,
  29  |       );
  30  |     }
  31  | 
  32  |     if (typeof locatorConfig === "function") {
  33  |       return locatorConfig(this.page);
  34  |     }
  35  | 
  36  |     if (
  37  |       locatorConfig.startsWith(":scope") ||
  38  |       locatorConfig.startsWith("xpath=")
  39  |     ) {
  40  |       return this.root.locator(locatorConfig);
  41  |     }
  42  | 
  43  |     return this.page.locator(locatorConfig);
  44  |   }
  45  | 
  46  |   getActionLocator(actionName) {
  47  |     return this.resolveLocator(this.actions[actionName].locator);
  48  |   }
  49  | 
  50  |   getHelper(helperName) {
  51  |     return this.resolveLocator(this.helpers[helperName]);
  52  |   }
  53  | 
  54  |   async runSetup() {
  55  |     if (!this.setup) {
  56  |       return;
  57  |     }
  58  | 
  59  |     await this.setup({
  60  |       page: this.page,
  61  |       getHelper: this.getHelper.bind(this),
  62  |     });
  63  |   }
  64  | 
  65  |   async runActionSetup(actionName) {
  66  |     const action = this.actions[actionName];
  67  | 
  68  |     if (!action?.setup) {
  69  |       return;
  70  |     }
  71  | 
  72  |     await action.setup({
  73  |       page: this.page,
  74  |       getHelper: this.getHelper.bind(this),
  75  |       locator: this.getActionLocator(actionName),
  76  |     });
  77  | 
  78  |     // console.log("ACTION SETUP DONE:", actionName);
  79  |     // console.log("URL:", this.page.url());
  80  |   }
  81  | 
  82  |   async click(actionName, { waitForNewPage = false } = {}) {
  83  |     console.log("START CLICK", actionName);
  84  | 
  85  |     await this.runSetup();
  86  |     await this.runActionSetup(actionName);
  87  | 
  88  |     const action = this.actions[actionName];
  89  |     let locator = this.getActionLocator(actionName);
  90  | 
  91  |     if (action.locatorIndex !== undefined) {
  92  |       locator = locator.nth(action.locatorIndex);
  93  |     }
  94  | 
  95  |     const count = await locator.count();
  96  |     console.log("COUNT", actionName, count);
  97  | 
  98  |     if (action.optional && count === 0) {
  99  |       return { skipped: true };
  100 |     }
  101 | 
> 102 |     await expect(locator).toBeVisible();
      |                           ^ Error: expect(locator).toBeVisible() failed
  103 |     await expect(locator).toBeEnabled();
  104 | 
  105 |     let newPagePromise;
  106 | 
  107 |     if (waitForNewPage) {
  108 |       // newPagePromise = this.page.context().waitForEvent("page");
  109 |       newPagePromise = this.page.waitForEvent("popup");
  110 |     }
  111 | 
  112 |     // console.log(
  113 |     //   await locator.evaluate((el) => {
  114 |     //     const rect = el.getBoundingClientRect();
  115 |     //     const center = {
  116 |     //       x: rect.left + rect.width / 2,
  117 |     //       y: rect.top + rect.height / 2,
  118 |     //     };
  119 | 
  120 |     //     return {
  121 |     //       text: el.textContent,
  122 |     //       center,
  123 |     //       elementAtPoint: document.elementFromPoint(center.x, center.y)
  124 |     //         ?.outerHTML,
  125 |     //     };
  126 |     //   }),
  127 |     // );
  128 | 
  129 |     await locator.click({ timeout: 5000 });
  130 |     const newPage = newPagePromise ? await newPagePromise : null;
  131 | 
  132 |     return { skipped: false, locator, newPage };
  133 |   }
  134 | }
  135 | 
```