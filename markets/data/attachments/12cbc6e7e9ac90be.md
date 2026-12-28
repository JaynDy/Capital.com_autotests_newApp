# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: cta/generated.cta.spec.js >> interestRates page | tradingInstrument | shortPositionGoToPlatformBtn
- Location: tests/cta/generated.cta.spec.js:37:7

# Error details

```
TimeoutError: locator.click: Timeout 5000ms exceeded.
Call log:
  - waiting for locator('tbody > tr').nth(5).locator('[data-type="market_go_to_platform_btn"]')
    - locator resolved to <a href="" target="_blank" rel="noopener noreferrer nofollow" data-type="market_go_to_platform_btn" class="FEBXiW_btn FEBXiW_secondary FEBXiW_sm l_btn_to_platform js-analyticsClick J7RWJq_link">…</a>
  - attempting click action
    2 × waiting for element to be visible, enabled and stable
      - element is visible, enabled and stable
      - scrolling into view if needed
      - done scrolling
      - <div class="gHaUCW_grid gHaUCW_gLg gHaUCW_fit">…</div> intercepts pointer events
    - retrying click action
    - waiting 20ms
    - waiting for element to be visible, enabled and stable
    - element is visible, enabled and stable
    - scrolling into view if needed
    - done scrolling
    - <div class="gHaUCW_grid gHaUCW_gLg gHaUCW_fit">…</div> intercepts pointer events
  2 × retrying click action
      - waiting 100ms
      - waiting for element to be visible, enabled and stable
      - element is visible, enabled and stable
      - scrolling into view if needed
      - done scrolling
      - <span>Les CFD sont des instruments complexes et comport…</span> from <header id="header" class="_5l4Jq_header" data-height-observer-attached="true">…</header> subtree intercepts pointer events
  2 × retrying click action
      - waiting 500ms
      - waiting for element to be visible, enabled and stable
      - element is visible, enabled and stable
      - scrolling into view if needed
      - done scrolling
      - <div class="gHaUCW_grid gHaUCW_gLg gHaUCW_fit">…</div> intercepts pointer events
    - retrying click action
      - waiting 500ms
      - waiting for element to be visible, enabled and stable
      - element is visible, enabled and stable
      - scrolling into view if needed
      - done scrolling
      - <div class="gHaUCW_grid gHaUCW_gLg gHaUCW_fit">…</div> intercepts pointer events
    - retrying click action
      - waiting 500ms
      - waiting for element to be visible, enabled and stable
      - element is visible, enabled and stable
      - scrolling into view if needed
      - done scrolling
      - <span>Les CFD sont des instruments complexes et comport…</span> from <header id="header" class="_5l4Jq_header" data-height-observer-attached="true">…</header> subtree intercepts pointer events
    - retrying click action
      - waiting 500ms
      - waiting for element to be visible, enabled and stable
      - element is visible, enabled and stable
      - scrolling into view if needed
      - done scrolling
      - <span>Les CFD sont des instruments complexes et comport…</span> from <header id="header" class="_5l4Jq_header" data-height-observer-attached="true">…</header> subtree intercepts pointer events
  - retrying click action
    - waiting 500ms

```

# Page snapshot

```yaml
- generic [active] [ref=e1]:
  - banner [ref=e2]:
    - generic [ref=e7]:
      - text: Les CFD sont des instruments complexes et comportent un risque élevé de perte d'argent rapide en raison de l'effet de levier.
      - generic [ref=e8]:
        - generic [ref=e9]:
          - strong [ref=e10]: Entre 74 et 89 % des comptes d'investisseurs particuliers perdent de l'argent en tradant des CFD
          - text: .
        - text: Vous devriez considérer si vous comprenez comment les CFD fonctionnent et si vous pouvez vous permettre de prendre le risque élevé de perdre votre argent. Veuillez vous référer à notre
        - link "Déclaration de Divulgation des Risques" [ref=e11] [cursor=pointer]:
          - /url: https://capital.com/risk-disclosure-policy-cceu
    - generic [ref=e13]:
      - link "Capital.com" [ref=e14] [cursor=pointer]:
        - /url: /fr-fr
        - img [ref=e15]
      - generic [ref=e20]:
        - navigation [ref=e21]:
          - button "Trading et investissement" [ref=e22]:
            - button "Trading et investissement" [ref=e23]:
              - generic [ref=e24]: Trading et investissement
          - button "Marchés" [ref=e25]:
            - button "Marchés" [ref=e26]:
              - generic [ref=e27]: Marchés
          - link "Tarification" [ref=e30] [cursor=pointer]:
            - /url: /fr-fr/ways-to-trade/fees-and-charges/stocks
          - button "Infos" [ref=e31]:
            - button "Infos" [ref=e32]:
              - generic [ref=e33]: Infos
        - button "fr" [ref=e34] [cursor=pointer]:
          - generic [ref=e36]: fr
      - generic [ref=e38]:
        - button "Se connecter" [ref=e39] [cursor=pointer]: Se connecter
        - button "Ouvrir un compte" [ref=e40] [cursor=pointer]: Ouvrir un compte
  - generic [ref=e41]:
    - paragraph [ref=e44]:
      - generic [ref=e45]:
        - link "Accueil" [ref=e46] [cursor=pointer]:
          - /url: /fr-fr
        - text: •
      - generic [ref=e47]:
        - link "Les marchés" [ref=e48] [cursor=pointer]:
          - /url: /fr-fr/markets
        - text: •
      - generic [ref=e49]:
        - link "Taux d’intérêt" [ref=e50] [cursor=pointer]:
          - /url: /fr-fr/markets/interest-rates
        - text: •
      - text: Euribor Future
    - generic [ref=e51]:
      - generic [ref=e54]:
        - generic [ref=e56]:
          - heading "Négociation Euribor Future - FEIU2027 CFD" [level=1] [ref=e58]
          - button "Ajouter aux favoris" [ref=e59] [cursor=pointer]: Ajouter aux favoris
        - generic [ref=e60]:
          - generic [ref=e61]:
            - generic [ref=e62]:
              - generic [ref=e63]:
                - strong [ref=e64]: "96.77"
                - generic [ref=e65]: 0.00%
              - link [ref=e66] [cursor=pointer]:
                - /url: ""
            - generic [ref=e67]:
              - generic [ref=e68]:
                - generic [ref=e69]:
                  - button "1 m" [ref=e70]
                  - button "5 m" [ref=e71] [cursor=pointer]
                  - button "15 m" [ref=e72] [cursor=pointer]
                  - button "30 m" [ref=e73] [cursor=pointer]
                  - button "1h" [ref=e74] [cursor=pointer]
                  - button "4h" [ref=e75] [cursor=pointer]
                  - button "1j" [ref=e76] [cursor=pointer]
                  - button "1s" [ref=e77] [cursor=pointer]
                - img "FEIU2027" [ref=e79]
              - button "Voir le graphique détaillé" [ref=e80] [cursor=pointer]
            - generic [ref=e81]:
              - generic [ref=e82]:
                - link "Vendre 96.77" [ref=e83] [cursor=pointer]:
                  - /url: /instrument?id=5952189017118034
                  - text: Vendre
                  - generic [ref=e84]: "96.77"
                - link "Acheter 96.79" [ref=e85] [cursor=pointer]:
                  - /url: /instrument?id=5952189017118034
                  - text: Acheter
                  - generic [ref=e86]: "96.79"
                - generic [ref=e87]: "0.02"
              - generic [ref=e88]:
                - generic [ref=e89]: "Bas: 96.75"
                - generic [ref=e90]: "Élevé: 96.79"
              - table [ref=e92]
              - generic [ref=e93]:
                - generic [ref=e94]:
                  - generic [ref=e95]: "Vendeurs:"
                  - generic [ref=e96]: 20%
                - generic [ref=e97]:
                  - generic [ref=e98]: "Acheteurs:"
                  - generic [ref=e99]: 80%
            - generic [ref=e100]:
              - button "Heures de Trading du Marché (UTC)" [ref=e103]:
                - generic [ref=e105] [cursor=pointer]:
                  - paragraph [ref=e106]: Heures de Trading du Marché (UTC)
                  - strong [ref=e107]: Ouvrir maintenant
              - strong [ref=e109]: Les performances passées ne sont pas un indicateur fiable des résultats futurs. Les cours des actions sont donnés à titre indicatif et peuvent différer des prix du marché en direct.
          - generic [ref=e110]:
            - generic [ref=e112]:
              - button "Résumé" [ref=e113]: Résumé
              - button "Données historiques" [ref=e114] [cursor=pointer]: Données historiques
            - generic [ref=e118]:
              - strong [ref=e119]: Conditions de trading
              - table [ref=e120]:
                - rowgroup [ref=e121]:
                  - 'row "Type Ce marché financier est disponible pour le trading de CFD. En savoir plus sur : CFD CFD" [ref=e122]':
                    - 'cell "Type Ce marché financier est disponible pour le trading de CFD. En savoir plus sur : CFD CFD" [ref=e123]':
                      - generic [ref=e124]:
                        - generic [ref=e125] [cursor=pointer]:
                          - generic [ref=e127]: Type
                          - generic [ref=e130]:
                            - generic [ref=e131]: Ce marché financier est disponible pour le trading de CFD.
                            - generic [ref=e132]:
                              - generic [ref=e133]: "En savoir plus sur :"
                              - link "CFD" [ref=e134]:
                                - /url: /fr-fr/ways-to-trade/cfd-trading
                                - generic [ref=e135]: CFD
                        - generic [ref=e136]: CFD
                  - row "Écart 0.02" [ref=e137]:
                    - cell "Écart" [ref=e138]
                    - cell "0.02" [ref=e139]
                  - row "Frais de session nocturne pour une position longue Frais de session nocturne pour une position longue Marge. Votre investissement €1,000.00 Ajustement des fonds de overnight Frais sur la valeur totale de la position -0.01096 % (-€0.55) Taille de la position avec effet de levier ~€5,000.00 Valeur nominale avec effet de levier ~€4,000.00 Vers la plateforme -0.01096%" [ref=e140]:
                    - cell "Frais de session nocturne pour une position longue Frais de session nocturne pour une position longue Marge. Votre investissement €1,000.00 Ajustement des fonds de overnight Frais sur la valeur totale de la position -0.01096 % (-€0.55) Taille de la position avec effet de levier ~€5,000.00 Valeur nominale avec effet de levier ~€4,000.00 Vers la plateforme" [ref=e141]:
                      - generic [ref=e142] [cursor=pointer]:
                        - generic [ref=e144]: Frais de session nocturne pour une position longue
                        - generic [ref=e146]:
                          - strong [ref=e147]: Frais de session nocturne pour une position longue
                          - table [ref=e149]
                          - separator [ref=e150]
                          - generic [ref=e151]:
                            - table [ref=e152]:
                              - rowgroup [ref=e153]:
                                - row "Marge. Votre investissement €1,000.00" [ref=e154]:
                                  - cell "Marge. Votre investissement" [ref=e155]:
                                    - generic [ref=e156]: Marge. Votre investissement
                                  - cell "€1,000.00" [ref=e158]
                                - row "Ajustement des fonds de overnight Frais sur la valeur totale de la position -0.01096 % (-€0.55)" [ref=e159]:
                                  - cell "Ajustement des fonds de overnight Frais sur la valeur totale de la position" [ref=e160]:
                                    - generic [ref=e161]:
                                      - text: Ajustement des fonds de overnight
                                      - generic [ref=e163]: Frais sur la valeur totale de la position
                                  - cell "-0.01096 % (-€0.55)" [ref=e164]:
                                    - generic [ref=e165]: "-0.01096 %"
                                    - generic [ref=e166]: (-€0.55)
                            - paragraph [ref=e167]:
                              - strong [ref=e168]: Taille de la position avec effet de levier ~€5,000.00
                            - paragraph [ref=e169]:
                              - strong [ref=e170]: Valeur nominale avec effet de levier ~€4,000.00
                          - separator [ref=e171]
                          - link "Vers la plateforme" [ref=e173]:
                            - /url: ""
                            - generic [ref=e174]: Vers la plateforme
                    - cell "-0.01096%" [ref=e175]:
                      - generic [ref=e176]: "-0.01096%"
                  - row "Frais de session nocturne pour une position courte Frais de session nocturne pour une position courte Marge. Votre investissement €1,000.00 Ajustement des fonds de overnight Frais sur la valeur totale de la position -0.01096 % (-€0.55) Taille de la position avec effet de levier ~€5,000.00 Valeur nominale avec effet de levier ~€4,000.00 Vers la plateforme -0.01096%" [ref=e177]:
                    - cell "Frais de session nocturne pour une position courte Frais de session nocturne pour une position courte Marge. Votre investissement €1,000.00 Ajustement des fonds de overnight Frais sur la valeur totale de la position -0.01096 % (-€0.55) Taille de la position avec effet de levier ~€5,000.00 Valeur nominale avec effet de levier ~€4,000.00 Vers la plateforme" [ref=e178]:
                      - generic [ref=e179] [cursor=pointer]:
                        - generic [ref=e181]: Frais de session nocturne pour une position courte
                        - generic [ref=e183]:
                          - strong [ref=e184]: Frais de session nocturne pour une position courte
                          - table [ref=e186]
                          - separator [ref=e187]
                          - generic [ref=e188]:
                            - table [ref=e189]:
                              - rowgroup [ref=e190]:
                                - row "Marge. Votre investissement €1,000.00" [ref=e191]:
                                  - cell "Marge. Votre investissement" [ref=e192]:
                                    - generic [ref=e193]: Marge. Votre investissement
                                  - cell "€1,000.00" [ref=e195]
                                - row "Ajustement des fonds de overnight Frais sur la valeur totale de la position -0.01096 % (-€0.55)" [ref=e196]:
                                  - cell "Ajustement des fonds de overnight Frais sur la valeur totale de la position" [ref=e197]:
                                    - generic [ref=e198]:
                                      - text: Ajustement des fonds de overnight
                                      - generic [ref=e200]: Frais sur la valeur totale de la position
                                  - cell "-0.01096 % (-€0.55)" [ref=e201]:
                                    - generic [ref=e202]: "-0.01096 %"
                                    - generic [ref=e203]: (-€0.55)
                            - paragraph [ref=e204]:
                              - strong [ref=e205]: Taille de la position avec effet de levier ~€5,000.00
                            - paragraph [ref=e206]:
                              - strong [ref=e207]: Valeur nominale avec effet de levier ~€4,000.00
                          - separator [ref=e208]
                          - link "Vers la plateforme" [ref=e210]:
                            - /url: ""
                            - generic [ref=e211]: Vers la plateforme
                    - cell "-0.01096%" [ref=e212]:
                      - generic [ref=e213]: "-0.01096%"
                  - row "Horaires des frais de session nocturne 22:00 (UTC)" [ref=e214]:
                    - cell "Horaires des frais de session nocturne" [ref=e215]
                    - cell "22:00 (UTC)" [ref=e216]
                  - row "Devise EUR" [ref=e217]:
                    - cell "Devise" [ref=e218]
                    - cell "EUR" [ref=e219]
                  - row "Quantité minimale négociée 0.1" [ref=e220]:
                    - cell "Quantité minimale négociée" [ref=e221]
                    - cell "0.1" [ref=e222]
                  - row "Marge 20.00%" [ref=e223]:
                    - cell "Marge" [ref=e224]
                    - cell "20.00%" [ref=e225]:
                      - generic [ref=e226]: 20.00%
                  - row "Bourse" [ref=e227]:
                    - cell "Bourse" [ref=e228]
                    - cell [ref=e229]
                  - row "Commission sur la négociation1 0%" [ref=e230]:
                    - cell "Commission sur la négociation1" [ref=e231]:
                      - text: Commission sur la négociation
                      - superscript [ref=e232]: "1"
                    - cell "0%" [ref=e233]
                  - row "Prime de stop garanti Des frais de stop-loss garanti (SLG) ne sont facturés que si le SLG est déclenché. Veuillez consulter la section 'Tarifs et Frais de notre site web pour plus de détails. 0.1%" [ref=e234]:
                    - cell "Prime de stop garanti Des frais de stop-loss garanti (SLG) ne sont facturés que si le SLG est déclenché. Veuillez consulter la section 'Tarifs et Frais de notre site web pour plus de détails." [ref=e235]:
                      - generic [ref=e236] [cursor=pointer]:
                        - generic [ref=e238]: Prime de stop garanti
                        - generic [ref=e241]: Des frais de stop-loss garanti (SLG) ne sont facturés que si le SLG est déclenché. Veuillez consulter la section 'Tarifs et Frais de notre site web pour plus de détails.
                    - cell "0.1%" [ref=e242]:
                      - generic [ref=e243]: 0.1%
              - paragraph [ref=e244]:
                - generic [ref=e245]:
                  - superscript [ref=e246]: "1"
                  - text: Notre rémunération pour l’exécution de votre trade correspond au spread, soit la différence entre le prix d’achat et le prix de vente. Veuillez consulter la section Frais et Commissions sur notre site internet pour plus d’informations
      - generic [ref=e248]:
        - main [ref=e249]:
          - generic [ref=e251]:
            - heading "Négociation Euribor Future - FEIU2027" [level=2] [ref=e252]
            - text: Euribor - Sep 2027
        - complementary [ref=e253]:
          - generic [ref=e254]:
            - generic [ref=e256]:
              - strong [ref=e257]: Marchés associés
              - generic [ref=e261]:
                - button "Les plus négociés" [ref=e262]: Les plus négociés
                - button "Top haussiers" [ref=e263] [cursor=pointer]: Top haussiers
                - button "Top baissiers" [ref=e264] [cursor=pointer]: Top baissiers
                - button "Les plus volatils" [ref=e265] [cursor=pointer]: Les plus volatils
              - generic [ref=e266]:
                - generic [ref=e269]:
                  - generic [ref=e271]:
                    - link "Euribor - Sep 2027" [ref=e272] [cursor=pointer]:
                      - /url: /fr-fr/markets/interest-rates/euribor-sep-2027
                    - generic [ref=e273]: "96.79"
                  - button "Négociation" [ref=e274] [cursor=pointer]
                - generic [ref=e276]:
                  - generic [ref=e277]:
                    - generic [ref=e279]:
                      - link "Euribor - Mar 2027" [ref=e280] [cursor=pointer]:
                        - /url: /fr-fr/markets/interest-rates/euribor-future
                      - generic [ref=e281]: "96.93"
                    - button "Négociation" [ref=e282] [cursor=pointer]
                  - generic [ref=e283]:
                    - generic [ref=e285]: 0.02%
                    - img "Euribor Future" [ref=e289]
                - generic [ref=e292]:
                  - generic [ref=e294]:
                    - link "Euribor - Jun 2027" [ref=e295] [cursor=pointer]:
                      - /url: /fr-fr/markets/interest-rates/euribor-jun-2027
                    - generic [ref=e296]: "96.82"
                  - button "Négociation" [ref=e297] [cursor=pointer]
                - generic [ref=e300]:
                  - generic [ref=e302]:
                    - link "3-month SONIA - Jun 2027" [ref=e303] [cursor=pointer]:
                      - /url: /fr-fr/markets/interest-rates/3-month-sonia-jun-2027
                    - generic [ref=e304]: "95.4800"
                  - button "Négociation" [ref=e305] [cursor=pointer]
                - generic [ref=e308]:
                  - generic [ref=e310]:
                    - link "3-month SONIA - Mar 2027" [ref=e311] [cursor=pointer]:
                      - /url: /fr-fr/markets/interest-rates/3-month-sonia-future-4
                    - generic [ref=e312]: "95.6475"
                  - button "Négociation" [ref=e313] [cursor=pointer]
            - text: Les cours des actions sont donnés à titre indicatif et peuvent différer des prix du marché en direct.
      - generic [ref=e314]:
        - generic [ref=e315]:
          - generic [ref=e317]:
            - heading "Avis et évaluations des utilisateurs" [level=2] [ref=e318]
            - generic [ref=e319]:
              - text: Consultez les commentaires de nos clients
              - superscript [ref=e320]: "1"
              - text: ", quel que soit leur niveau d'expérience."
          - generic [ref=e321]:
            - region [ref=e322]:
              - generic [ref=e324]:
                - group [ref=e325]:
                  - link [ref=e326] [cursor=pointer]:
                    - /url: https://www.tradingview.com/broker/Capitalcom/
                    - generic [ref=e329]: 2025-05-29
                    - strong [ref=e330]: s*****
                    - paragraph [ref=e332]: C'est vraiment un très bon brokers hyper simple à manipuler
                - group [ref=e334]:
                  - link [ref=e335] [cursor=pointer]:
                    - /url: https://www.tradingview.com/broker/Capitalcom/
                    - generic [ref=e338]: 2025-06-09
                    - strong [ref=e339]: m**********
                    - paragraph [ref=e341]: Très facile d’utilisation, service client impeccable pas de prise de tête, je n’ai pas rencontré de problème pour ma part depuis le début...
                - group [ref=e343]:
                  - link [ref=e344] [cursor=pointer]:
                    - /url: https://www.trustpilot.com/review/capital.com
                    - generic [ref=e347]: 2025-06-10
                    - strong [ref=e348]: A******** F*******
                    - paragraph [ref=e350]: Bonjour je tenais vraiment a remercier le service client qui est actif et qui aide vraiment quand vous faites une erreur, a toute les personnes qui hésite, je vous le recommande a 100%. Un courtier très fiable et digne de cette 5 étoiles
                - group [ref=e352]:
                  - link [ref=e353] [cursor=pointer]:
                    - /url: https://www.trustpilot.com/review/capital.com
                    - generic [ref=e356]: 2025-04-11
                    - strong [ref=e357]: F*****
                    - paragraph [ref=e359]: Bonne interface compréhensible et userfriendly. Facile à utiliser. Les actualités sont biens aussi.
                - group [ref=e361]:
                  - link [ref=e362] [cursor=pointer]:
                    - /url: https://www.tradingview.com/broker/Capitalcom/
                    - generic [ref=e365]: 2025-06-26
                    - strong [ref=e366]: t***********
                    - paragraph [ref=e368]: "Trop bien pour les débutants qui veulent se lancer dans le trading. Les spread son raisonnable et la plate-forme et facile d'accès et d'utilisation. Merci à capital.com pour tout ce qu'il a mis en place pour les débutants. Ex: cours de trading Merci infiniment."
                - group [ref=e370]:
                  - link [ref=e371] [cursor=pointer]:
                    - /url: https://capitalcom.onelink.me/700515151?af_web_dp=https%3A%2F%2Fplay.google.com%2Fstore%2Fapps%2Fdetails%3Fid%3Dcom.capital.trading
                    - generic [ref=e374]: 2025-06-26
                    - strong [ref=e375]: G*****
                    - paragraph [ref=e377]: En bourse depuis plus de 20 ans et perdu une fortune. Ici chez Capital, je ressens que je pourrai récupérer une partie grâce à l' outil qui me plaît, et l' accueil vraiment bien Les "robots" sont super accueillants et nous placent dans une position d' un avenir sympathique possible.
                - group [ref=e379]:
                  - link [ref=e380] [cursor=pointer]:
                    - /url: https://www.trustpilot.com/review/capital.com
                    - generic [ref=e383]: 2025-01-21
                    - strong [ref=e384]: A**** C******
                    - paragraph [ref=e386]: Très bon service, rapide et à l’écoute de tout, j’ai eu un soucis de banque il m’ont très bien indiquer ce que je devais faire et tout est rentré dans l’ordre
                - group [ref=e388]:
                  - link [ref=e389] [cursor=pointer]:
                    - /url: https://www.tradingview.com/broker/Capitalcom/
                    - generic [ref=e392]: 2025-07-02
                    - strong [ref=e393]: a****************
                    - paragraph [ref=e395]: Très bonne app s'agissant du Trading , c'est app est fiable et meme conseillé par les tradeur eux meme
                - group [ref=e397]:
                  - link [ref=e398] [cursor=pointer]:
                    - /url: https://www.tradingview.com/broker/Capitalcom/
                    - generic [ref=e401]: 2025-06-29
                    - strong [ref=e402]: b*********
                    - paragraph [ref=e404]: Une bonne plateforme, répond à toutes mes exigences, une seule demande lors du retrait d'argent d'un compte de trading, j'aimerais le recevoir sur une carte bancaire plus rapidement, mais dans l'ensemble je suis satisfait.
                - group [ref=e406]:
                  - link [ref=e407] [cursor=pointer]:
                    - /url: https://www.tradingview.com/broker/Capitalcom/
                    - generic [ref=e410]: 2025-06-15
                    - strong [ref=e411]: s*******E**********
                    - paragraph [ref=e413]: tres bien une fois bien pris en main. il manque un outil important pour valider l'étude, le market profil avec l'intégralité de ses paramètres modifiable comme son heure d'ouverture pour le près marché à 14h30 etc
                - group [ref=e415]:
                  - link [ref=e416] [cursor=pointer]:
                    - /url: https://www.tradingview.com/broker/Capitalcom/
                    - generic [ref=e419]: 2025-05-25
                    - strong [ref=e420]: y********i*********D******
                    - paragraph [ref=e422]: Je recommande vivement Capital.com pour la qualité de son service de courtage. L’interface est claire, rapide, et facile à utiliser, idéale autant pour les débutants que pour les traders expérimentés. Le service client est réactif et professionnel, et les spreads sont très compétitifs. Un broker fiable, transparent, et efficace. Très satisfait de mon expérience jusqu’à présent ! ✅
                - group [ref=e424]:
                  - link [ref=e425] [cursor=pointer]:
                    - /url: https://capitalcom.onelink.me/700515151?af_web_dp=https%3A%2F%2Fplay.google.com%2Fstore%2Fapps%2Fdetails%3Fid%3Dcom.capital.trading
                    - generic [ref=e428]: 2025-05-12
                    - strong [ref=e429]: N*****
                    - paragraph [ref=e431]: j'ai mis longtemps a faire impeux d'argent mais maintenant c'est bon. je recommande pour toute les personnes super appli
                - group [ref=e433]:
                  - link [ref=e434] [cursor=pointer]:
                    - /url: https://capitalcom.onelink.me/700515151?af_web_dp=https%3A%2F%2Fplay.google.com%2Fstore%2Fapps%2Fdetails%3Fid%3Dcom.capital.trading
                    - generic [ref=e437]: 2025-01-02
                    - strong [ref=e438]: J B G*****
                    - paragraph [ref=e440]: Pas de problème pour moi , cash out rapide . à voir dans le temps. satisfait
                - group "1 of 13" [ref=e442]:
                  - link "2025-05-29 s***** C'est vraiment un très bon brokers hyper simple à manipuler" [ref=e443] [cursor=pointer]:
                    - /url: https://www.tradingview.com/broker/Capitalcom/
                    - generic [ref=e446]: 2025-05-29
                    - strong [ref=e447]: s*****
                    - paragraph [ref=e449]: C'est vraiment un très bon brokers hyper simple à manipuler
                - group "2 of 13" [ref=e451]:
                  - link "2025-06-09 m********** Très facile d’utilisation, service client impeccable pas de prise de tête, je n’ai pas rencontré de problème pour ma part depuis le début..." [ref=e452] [cursor=pointer]:
                    - /url: https://www.tradingview.com/broker/Capitalcom/
                    - generic [ref=e455]: 2025-06-09
                    - strong [ref=e456]: m**********
                    - paragraph [ref=e458]: Très facile d’utilisation, service client impeccable pas de prise de tête, je n’ai pas rencontré de problème pour ma part depuis le début...
                - group "3 of 13" [ref=e460]:
                  - link "2025-06-10 A******** F******* Bonjour je tenais vraiment a remercier le service client qui est actif et qui aide vraiment quand vous faites une erreur, a toute les personnes qui hésite, je vous le recommande a 100%. Un courtier très fiable et digne de cette 5 étoiles" [ref=e461] [cursor=pointer]:
                    - /url: https://www.trustpilot.com/review/capital.com
                    - generic [ref=e464]: 2025-06-10
                    - strong [ref=e465]: A******** F*******
                    - paragraph [ref=e467]: Bonjour je tenais vraiment a remercier le service client qui est actif et qui aide vraiment quand vous faites une erreur, a toute les personnes qui hésite, je vous le recommande a 100%. Un courtier très fiable et digne de cette 5 étoiles
                - group "4 of 13" [ref=e469]:
                  - link "2025-04-11 F***** Bonne interface compréhensible et userfriendly. Facile à utiliser. Les actualités sont biens aussi." [ref=e470] [cursor=pointer]:
                    - /url: https://www.trustpilot.com/review/capital.com
                    - generic [ref=e473]: 2025-04-11
                    - strong [ref=e474]: F*****
                    - paragraph [ref=e476]: Bonne interface compréhensible et userfriendly. Facile à utiliser. Les actualités sont biens aussi.
                - group [ref=e478]:
                  - link [ref=e479] [cursor=pointer]:
                    - /url: https://www.tradingview.com/broker/Capitalcom/
                    - generic [ref=e482]: 2025-06-26
                    - strong [ref=e483]: t***********
                    - paragraph [ref=e485]: "Trop bien pour les débutants qui veulent se lancer dans le trading. Les spread son raisonnable et la plate-forme et facile d'accès et d'utilisation. Merci à capital.com pour tout ce qu'il a mis en place pour les débutants. Ex: cours de trading Merci infiniment."
                - group [ref=e487]:
                  - link [ref=e488] [cursor=pointer]:
                    - /url: https://capitalcom.onelink.me/700515151?af_web_dp=https%3A%2F%2Fplay.google.com%2Fstore%2Fapps%2Fdetails%3Fid%3Dcom.capital.trading&cp_device_id=6635c442-c13c-44cd-a41b-52279569f919&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
                    - generic [ref=e491]: 2025-06-26
                    - strong [ref=e492]: G*****
                    - paragraph [ref=e494]: En bourse depuis plus de 20 ans et perdu une fortune. Ici chez Capital, je ressens que je pourrai récupérer une partie grâce à l' outil qui me plaît, et l' accueil vraiment bien Les "robots" sont super accueillants et nous placent dans une position d' un avenir sympathique possible.
                - group [ref=e496]:
                  - link [ref=e497] [cursor=pointer]:
                    - /url: https://www.trustpilot.com/review/capital.com
                    - generic [ref=e500]: 2025-01-21
                    - strong [ref=e501]: A**** C******
                    - paragraph [ref=e503]: Très bon service, rapide et à l’écoute de tout, j’ai eu un soucis de banque il m’ont très bien indiquer ce que je devais faire et tout est rentré dans l’ordre
                - group [ref=e505]:
                  - link [ref=e506] [cursor=pointer]:
                    - /url: https://www.tradingview.com/broker/Capitalcom/
                    - generic [ref=e509]: 2025-07-02
                    - strong [ref=e510]: a****************
                    - paragraph [ref=e512]: Très bonne app s'agissant du Trading , c'est app est fiable et meme conseillé par les tradeur eux meme
                - group [ref=e514]:
                  - link [ref=e515] [cursor=pointer]:
                    - /url: https://www.tradingview.com/broker/Capitalcom/
                    - generic [ref=e518]: 2025-06-29
                    - strong [ref=e519]: b*********
                    - paragraph [ref=e521]: Une bonne plateforme, répond à toutes mes exigences, une seule demande lors du retrait d'argent d'un compte de trading, j'aimerais le recevoir sur une carte bancaire plus rapidement, mais dans l'ensemble je suis satisfait.
                - group [ref=e523]:
                  - link [ref=e524] [cursor=pointer]:
                    - /url: https://www.tradingview.com/broker/Capitalcom/
                    - generic [ref=e527]: 2025-06-15
                    - strong [ref=e528]: s*******E**********
                    - paragraph [ref=e530]: tres bien une fois bien pris en main. il manque un outil important pour valider l'étude, le market profil avec l'intégralité de ses paramètres modifiable comme son heure d'ouverture pour le près marché à 14h30 etc
                - group [ref=e532]:
                  - link [ref=e533] [cursor=pointer]:
                    - /url: https://www.tradingview.com/broker/Capitalcom/
                    - generic [ref=e536]: 2025-05-25
                    - strong [ref=e537]: y********i*********D******
                    - paragraph [ref=e539]: Je recommande vivement Capital.com pour la qualité de son service de courtage. L’interface est claire, rapide, et facile à utiliser, idéale autant pour les débutants que pour les traders expérimentés. Le service client est réactif et professionnel, et les spreads sont très compétitifs. Un broker fiable, transparent, et efficace. Très satisfait de mon expérience jusqu’à présent ! ✅
                - group [ref=e541]:
                  - link [ref=e542] [cursor=pointer]:
                    - /url: https://capitalcom.onelink.me/700515151?af_web_dp=https%3A%2F%2Fplay.google.com%2Fstore%2Fapps%2Fdetails%3Fid%3Dcom.capital.trading&cp_device_id=6635c442-c13c-44cd-a41b-52279569f919&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
                    - generic [ref=e545]: 2025-05-12
                    - strong [ref=e546]: N*****
                    - paragraph [ref=e548]: j'ai mis longtemps a faire impeux d'argent mais maintenant c'est bon. je recommande pour toute les personnes super appli
                - group [ref=e550]:
                  - link [ref=e551] [cursor=pointer]:
                    - /url: https://capitalcom.onelink.me/700515151?af_web_dp=https%3A%2F%2Fplay.google.com%2Fstore%2Fapps%2Fdetails%3Fid%3Dcom.capital.trading&cp_device_id=6635c442-c13c-44cd-a41b-52279569f919&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
                    - generic [ref=e554]: 2025-01-02
                    - strong [ref=e555]: J B G*****
                    - paragraph [ref=e557]: Pas de problème pour moi , cash out rapide . à voir dans le temps. satisfait
                - group [ref=e559]:
                  - link [ref=e560] [cursor=pointer]:
                    - /url: https://www.tradingview.com/broker/Capitalcom/
                    - generic [ref=e563]: 2025-05-29
                    - strong [ref=e564]: s*****
                    - paragraph [ref=e566]: C'est vraiment un très bon brokers hyper simple à manipuler
                - group [ref=e568]:
                  - link [ref=e569] [cursor=pointer]:
                    - /url: https://www.tradingview.com/broker/Capitalcom/
                    - generic [ref=e572]: 2025-06-09
                    - strong [ref=e573]: m**********
                    - paragraph [ref=e575]: Très facile d’utilisation, service client impeccable pas de prise de tête, je n’ai pas rencontré de problème pour ma part depuis le début...
                - group [ref=e577]:
                  - link [ref=e578] [cursor=pointer]:
                    - /url: https://www.trustpilot.com/review/capital.com
                    - generic [ref=e581]: 2025-06-10
                    - strong [ref=e582]: A******** F*******
                    - paragraph [ref=e584]: Bonjour je tenais vraiment a remercier le service client qui est actif et qui aide vraiment quand vous faites une erreur, a toute les personnes qui hésite, je vous le recommande a 100%. Un courtier très fiable et digne de cette 5 étoiles
                - group [ref=e586]:
                  - link [ref=e587] [cursor=pointer]:
                    - /url: https://www.trustpilot.com/review/capital.com
                    - generic [ref=e590]: 2025-04-11
                    - strong [ref=e591]: F*****
                    - paragraph [ref=e593]: Bonne interface compréhensible et userfriendly. Facile à utiliser. Les actualités sont biens aussi.
                - group [ref=e595]:
                  - link [ref=e596] [cursor=pointer]:
                    - /url: https://www.tradingview.com/broker/Capitalcom/
                    - generic [ref=e599]: 2025-06-26
                    - strong [ref=e600]: t***********
                    - paragraph [ref=e602]: "Trop bien pour les débutants qui veulent se lancer dans le trading. Les spread son raisonnable et la plate-forme et facile d'accès et d'utilisation. Merci à capital.com pour tout ce qu'il a mis en place pour les débutants. Ex: cours de trading Merci infiniment."
                - group [ref=e604]:
                  - link [ref=e605] [cursor=pointer]:
                    - /url: https://capitalcom.onelink.me/700515151?af_web_dp=https%3A%2F%2Fplay.google.com%2Fstore%2Fapps%2Fdetails%3Fid%3Dcom.capital.trading
                    - generic [ref=e608]: 2025-06-26
                    - strong [ref=e609]: G*****
                    - paragraph [ref=e611]: En bourse depuis plus de 20 ans et perdu une fortune. Ici chez Capital, je ressens que je pourrai récupérer une partie grâce à l' outil qui me plaît, et l' accueil vraiment bien Les "robots" sont super accueillants et nous placent dans une position d' un avenir sympathique possible.
                - group [ref=e613]:
                  - link [ref=e614] [cursor=pointer]:
                    - /url: https://www.trustpilot.com/review/capital.com
                    - generic [ref=e617]: 2025-01-21
                    - strong [ref=e618]: A**** C******
                    - paragraph [ref=e620]: Très bon service, rapide et à l’écoute de tout, j’ai eu un soucis de banque il m’ont très bien indiquer ce que je devais faire et tout est rentré dans l’ordre
                - group [ref=e622]:
                  - link [ref=e623] [cursor=pointer]:
                    - /url: https://www.tradingview.com/broker/Capitalcom/
                    - generic [ref=e626]: 2025-07-02
                    - strong [ref=e627]: a****************
                    - paragraph [ref=e629]: Très bonne app s'agissant du Trading , c'est app est fiable et meme conseillé par les tradeur eux meme
                - group [ref=e631]:
                  - link [ref=e632] [cursor=pointer]:
                    - /url: https://www.tradingview.com/broker/Capitalcom/
                    - generic [ref=e635]: 2025-06-29
                    - strong [ref=e636]: b*********
                    - paragraph [ref=e638]: Une bonne plateforme, répond à toutes mes exigences, une seule demande lors du retrait d'argent d'un compte de trading, j'aimerais le recevoir sur une carte bancaire plus rapidement, mais dans l'ensemble je suis satisfait.
                - group [ref=e640]:
                  - link [ref=e641] [cursor=pointer]:
                    - /url: https://www.tradingview.com/broker/Capitalcom/
                    - generic [ref=e644]: 2025-06-15
                    - strong [ref=e645]: s*******E**********
                    - paragraph [ref=e647]: tres bien une fois bien pris en main. il manque un outil important pour valider l'étude, le market profil avec l'intégralité de ses paramètres modifiable comme son heure d'ouverture pour le près marché à 14h30 etc
                - group [ref=e649]:
                  - link [ref=e650] [cursor=pointer]:
                    - /url: https://www.tradingview.com/broker/Capitalcom/
                    - generic [ref=e653]: 2025-05-25
                    - strong [ref=e654]: y********i*********D******
                    - paragraph [ref=e656]: Je recommande vivement Capital.com pour la qualité de son service de courtage. L’interface est claire, rapide, et facile à utiliser, idéale autant pour les débutants que pour les traders expérimentés. Le service client est réactif et professionnel, et les spreads sont très compétitifs. Un broker fiable, transparent, et efficace. Très satisfait de mon expérience jusqu’à présent ! ✅
                - group [ref=e658]:
                  - link [ref=e659] [cursor=pointer]:
                    - /url: https://capitalcom.onelink.me/700515151?af_web_dp=https%3A%2F%2Fplay.google.com%2Fstore%2Fapps%2Fdetails%3Fid%3Dcom.capital.trading
                    - generic [ref=e662]: 2025-05-12
                    - strong [ref=e663]: N*****
                    - paragraph [ref=e665]: j'ai mis longtemps a faire impeux d'argent mais maintenant c'est bon. je recommande pour toute les personnes super appli
                - group [ref=e667]:
                  - link [ref=e668] [cursor=pointer]:
                    - /url: https://capitalcom.onelink.me/700515151?af_web_dp=https%3A%2F%2Fplay.google.com%2Fstore%2Fapps%2Fdetails%3Fid%3Dcom.capital.trading
                    - generic [ref=e671]: 2025-01-02
                    - strong [ref=e672]: J B G*****
                    - paragraph [ref=e674]: Pas de problème pour moi , cash out rapide . à voir dans le temps. satisfait
              - generic:
                - button "Go to last slide" [ref=e676] [cursor=pointer]
                - button "Next slide" [ref=e677] [cursor=pointer]
            - paragraph [ref=e678]: Affichage de nos avis 4 et 5 étoiles. Les détails spécifiques des utilisateurs ont été intentionnellement anonymisés pour protéger leur vie privée conformément aux exigences du RGPD.
          - generic [ref=e680]:
            - link "4.5" [ref=e681] [cursor=pointer]:
              - /url: https://www.tradingview.com/broker/Capitalcom/
              - strong [ref=e684]: "4.5"
            - link "Notes et Avis 4.7" [ref=e687] [cursor=pointer]:
              - /url: https://capitalcom.onelink.me/700515151?cp_device_id=6635c442-c13c-44cd-a41b-52279569f919&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
              - strong [ref=e689]: Notes et Avis
              - strong [ref=e691]: "4.7"
            - link "Notes et Avis 4.6" [ref=e694] [cursor=pointer]:
              - /url: https://capitalcom.onelink.me/700515151?af_web_dp=https%3A%2F%2Fplay.google.com%2Fstore%2Fapps%2Fdetails%3Fid%3Dcom.capital.trading&cp_device_id=6635c442-c13c-44cd-a41b-52279569f919&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
              - strong [ref=e696]: Notes et Avis
              - strong [ref=e698]: "4.6"
            - link "4.6" [ref=e701] [cursor=pointer]:
              - /url: https://www.trustpilot.com/review/capital.com
              - strong [ref=e704]: "4.6"
        - generic [ref=e708]:
          - heading "Trois étapes pour commencer" [level=2] [ref=e710]
          - generic [ref=e711]:
            - button "1. Créez votre compte (sous réserve d'éligibilité)" [ref=e713] [cursor=pointer]
            - generic [ref=e716]: 1. Créez votre compte (sous réserve d'éligibilité)
            - generic [ref=e717]: 2. Déposez à votre convenance
            - generic [ref=e718]: 3. Commencez quand vous êtes prêt
  - contentinfo [ref=e720]:
    - generic [ref=e721]:
      - link "Capital.com" [ref=e722] [cursor=pointer]:
        - /url: /fr-fr
        - img [ref=e723]
      - generic [ref=e727]:
        - link [ref=e728] [cursor=pointer]:
          - /url: https://www.linkedin.com/company/capital.com/
        - link [ref=e729] [cursor=pointer]:
          - /url: https://www.youtube.com/@Capitaltrading/videos
      - generic [ref=e730]:
        - link "App Store" [ref=e731] [cursor=pointer]:
          - /url: https://capitalcom.onelink.me/700515151?cp_device_id=6635c442-c13c-44cd-a41b-52279569f919&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
        - link "Google Play" [ref=e732] [cursor=pointer]:
          - /url: https://capitalcom.onelink.me/700515151?af_web_dp=https%3A%2F%2Fplay.google.com%2Fstore%2Fapps%2Fdetails%3Fid%3Dcom.capital.trading&cp_device_id=6635c442-c13c-44cd-a41b-52279569f919&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
        - link "AppGallery" [ref=e733] [cursor=pointer]:
          - /url: https://capitalcom.onelink.me/dooT/?cp_device_id=6635c442-c13c-44cd-a41b-52279569f919&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
    - generic [ref=e734]:
      - generic [ref=e735]:
        - generic [ref=e736]:
          - generic [ref=e737]:
            - generic [ref=e738]: "Pays / Région:"
            - button "France" [ref=e739] [cursor=pointer]:
              - generic [ref=e741]: France
          - generic [ref=e742]: •
          - generic [ref=e743]:
            - generic [ref=e744]: "Langue:"
            - button "French" [ref=e745] [cursor=pointer]:
              - generic [ref=e746]: French
        - generic [ref=e747]:
          - generic [ref=e748]: Contactez-nous
          - link "+33 187654090" [ref=e751] [cursor=pointer]:
            - /url: tel:+33 187654090
            - strong [ref=e752]: +33 187654090
            - strong
          - generic [ref=e753]: •
          - link "support@capital.com" [ref=e755] [cursor=pointer]:
            - /url: mailto:support@capital.com
            - strong [ref=e756]: support@capital.com
      - generic [ref=e757]:
        - generic [ref=e758]:
          - strong [ref=e760]: Trading et investissement
          - generic [ref=e761]:
            - generic [ref=e762]:
              - generic [ref=e763]: Investissement
              - link "Investir en actions" [ref=e766] [cursor=pointer]:
                - /url: /fr-fr/ways-to-trade/stocks-and-etfs
            - generic [ref=e767]:
              - generic [ref=e768]: Trading
              - generic [ref=e769]:
                - link "Trader des CFD" [ref=e771] [cursor=pointer]:
                  - /url: /fr-fr/ways-to-trade/cfd-trading
                - link "Trader les knock-out" [ref=e773] [cursor=pointer]:
                  - /url: /fr-fr/ways-to-trade/knock-outs
                - link "Compte démo" [ref=e775] [cursor=pointer]:
                  - /url: /fr-fr/trading-platforms/demo-account
                - link "Compte pro" [ref=e777] [cursor=pointer]:
                  - /url: /fr-fr/professional-clients
            - generic [ref=e778]:
              - generic [ref=e779]: Plateformes de trading
              - generic [ref=e780]:
                - link "Plateforme web" [ref=e782] [cursor=pointer]:
                  - /url: /fr-fr/trading-platforms/web-platform
                - link "Application mobile" [ref=e784] [cursor=pointer]:
                  - /url: /fr-fr/trading-platforms/mobile-apps
                - link "TradingView" [ref=e786] [cursor=pointer]:
                  - /url: /fr-fr/trading-platforms/trading-view
            - generic [ref=e787]:
              - generic [ref=e788]: Apprendre
              - generic [ref=e789]:
                - link "Stratégies de trading" [ref=e791] [cursor=pointer]:
                  - /url: /fr-fr/learn/trading-strategies
                - link "Analyse technique" [ref=e793] [cursor=pointer]:
                  - /url: /fr-fr/learn/technical-analysis
                - link "La psychologie du trading" [ref=e795] [cursor=pointer]:
                  - /url: /fr-fr/learn/trading-psychology
                - link "Apprendre" [ref=e797] [cursor=pointer]:
                  - /url: /fr-fr/learn
                - link "Guides du marché" [ref=e799] [cursor=pointer]:
                  - /url: /fr-fr/learn/market-guides
                - link "Glossaire financier" [ref=e801] [cursor=pointer]:
                  - /url: /fr-fr/learn/glossary
                - link "Trading d’IPO" [ref=e803] [cursor=pointer]:
                  - /url: /fr-fr/learn/ipo
        - generic [ref=e804]:
          - strong [ref=e806]: Marchés
          - generic [ref=e807]:
            - generic [ref=e808]:
              - generic [ref=e809]: Nos marchés
              - generic [ref=e810]:
                - link "Les marchés" [ref=e812] [cursor=pointer]:
                  - /url: /fr-fr/markets
                - link "Forex" [ref=e814] [cursor=pointer]:
                  - /url: /fr-fr/markets/forex
                - link "Actions" [ref=e816] [cursor=pointer]:
                  - /url: /fr-fr/markets/shares
                - link "Indices" [ref=e818] [cursor=pointer]:
                  - /url: /fr-fr/markets/indices
                - link "Matières premières" [ref=e820] [cursor=pointer]:
                  - /url: /fr-fr/markets/commodities
                - link "Cryptomonnaies" [ref=e822] [cursor=pointer]:
                  - /url: /fr-fr/markets/cryptocurrencies
                - link "Obligations" [ref=e824] [cursor=pointer]:
                  - /url: /fr-fr/markets/bonds
                - link "Taux d’intérêt" [ref=e826] [cursor=pointer]:
                  - /url: /fr-fr/markets/interest-rates
            - generic [ref=e827]:
              - generic [ref=e828]: Infos marchés
              - generic [ref=e829]:
                - link "Analyse du marché" [ref=e831] [cursor=pointer]:
                  - /url: /fr-fr/analysis
                - link "Cotation des marchés" [ref=e833] [cursor=pointer]:
                  - /url: /fr-fr/about-us/how-our-markets-are-priced
        - link "Tarification" [ref=e836] [cursor=pointer]:
          - /url: /fr-fr/ways-to-trade/fees-and-charges/stocks
          - strong [ref=e837]: Tarification
        - generic [ref=e838]:
          - strong [ref=e840]: Infos
          - generic [ref=e841]:
            - generic [ref=e842]:
              - generic [ref=e843]: Qui nous sommes
              - generic [ref=e844]:
                - link "À propos" [ref=e846] [cursor=pointer]:
                  - /url: /fr-fr/about-us
                - link "Nos bureaux" [ref=e848] [cursor=pointer]:
                  - /url: /fr-fr/about-us/our-offices
                - link "Capital.com est-il sûr ?" [ref=e850] [cursor=pointer]:
                  - /url: /fr-fr/security-measures
                - link "Notre modèle économique" [ref=e852] [cursor=pointer]:
                  - /url: /fr-fr/about-us/how-capital-makes-money
            - generic [ref=e853]:
              - generic [ref=e854]: Travailler avec nous
              - link "Carrières" [ref=e857] [cursor=pointer]:
                - /url: /fr-fr/about-us/careers
            - generic [ref=e858]:
              - generic [ref=e859]: Obtenir du soutien
              - generic [ref=e860]:
                - link "Centre d’aide" [ref=e862] [cursor=pointer]:
                  - /url: /fr-fr/help
                - link "Vulnérabilité du client" [ref=e864] [cursor=pointer]:
                  - /url: /fr-fr/help/client-vulnerability
                - link "Nous contacter" [ref=e866] [cursor=pointer]:
                  - /url: /fr-fr/contact-us
                - link "Protection contre les arnaques" [ref=e868] [cursor=pointer]:
                  - /url: /fr-fr/help/scam-protection
            - generic [ref=e869]:
              - generic [ref=e870]: Documentation juridique
              - generic [ref=e871]:
                - link "Documents légaux" [ref=e873] [cursor=pointer]:
                  - /url: /fr-fr/terms-and-policies
                - link "Procédure de réclamation - Capital Com Group Ltd" [ref=e875] [cursor=pointer]:
                  - /url: /fr-fr/terms-and-policies/complaints-procedure-cceu
                - link "Procédure de réclamation - Capital Com SV Investments Limited" [ref=e877] [cursor=pointer]:
                  - /url: /fr-fr/terms-and-policies/complaints-procedure
                - 'link "Conformité et Juridique : trading de CFD" [ref=e879] [cursor=pointer]':
                  - /url: /fr-fr/terms-and-policies/compliance-and-legals
    - generic [ref=e881]:
      - paragraph [ref=e882]:
        - text: "Capital Com SV Investments Limited:"
        - text: Les CFD sont des instruments complexes et comportent un risque élevé de perte d'argent rapide en raison de l'effet de levier.
        - generic [ref=e883]:
          - generic [ref=e884]:
            - strong [ref=e885]: 73% des comptes d'investisseurs particuliers perdent de l'argent en tradant des CFD avec ce fournisseur
            - text: .
          - text: Vous devez vous demander si vous comprenez le fonctionnement des CFD et si vous pouvez vous permettre de prendre le risque élevé de perdre votre capital. Veuillez vous référer à notre
          - link "Déclaration de Divulgation des Risques" [ref=e886] [cursor=pointer]:
            - /url: https://capital.com/risk-disclosure-policy
      - paragraph [ref=e887]:
        - text: "Capital Com Group Ltd:"
        - text: Les CFD sont des instruments complexes et comportent un risque élevé de perte rapide d'argent en raison de l'effet de levier.
        - strong [ref=e888]: Entre 74 et 89 % des comptes d'investisseurs particuliers perdent de l'argent en tradant des CFD.
        - text: Vous devriez considérer si vous comprenez comment les CFD fonctionnent et si vous pouvez vous permettre de prendre le risque élevé de perdre votre argent. Veuillez vous référer à notre
        - link "Déclaration de Divulgation des Risques" [ref=e889] [cursor=pointer]:
          - /url: https://capital.com/risk-disclosure-policy-cceu
        - text: .
      - paragraph [ref=e890]:
        - text: "Avertissement sur les risques : La valeur des actions et des ETF achetés via un compte-titres peut baisser et augmenter, ce qui signifie que vous pourriez récupérer moins que le montant initialement investi. Les performances passées ne préjugent pas des résultats futurs."
        - text: Les transactions sur instruments de gré à gré non livrables, tels que les options knock-out et les CFD, sont des produits financiers complexes qui présentent un risque élevé de perdre l'intégralité du capital investi. Ces produits ne conviennent pas à tous les investisseurs, car ils peuvent entraîner à la fois des gains et des pertes significatives. Avant de vous engager dans ce type de trading, vous devez examiner attentivement si vous comprenez le fonctionnement de ces instruments et si vous pouvez vous permettre de prendre le risque élevé de perdre votre argent.
        - text: Pour les clients professionnels, il existe un risque de perdre plus que le dépôt initial. Les informations présentes sur ce site sont de nature générale et ne tiennent pas compte de votre situation financière, de vos objectifs ou de vos besoins. Veuillez consulter nos documents juridiques et vous assurer de bien comprendre les risques avant de prendre toute décision de trading. Nous vous encourageons à utiliser les services de formation de notre société pour mieux comprendre les risques avant de vous engager dans des opérations de trading.
      - paragraph [ref=e891]:
        - strong [ref=e892]: Avertissement
        - text: ": capital.com est le seul nom de domaine officiel des deux sociétés susmentionnées, comme il peut être vérifié sur le site officiel de la CySEC (www.cysec.gov.cy). Toutes les pages web et services officiels de Capital.com, y compris les versions en langues locales (par exemple, capital.com/it-it/), sont hébergés sur capital.com ou ses sous-domaines (adresses web se terminant par \".capital.com\", par exemple, help.capital.com). Aucune des deux sociétés n'est associée à, ni responsable d'aucun autre domaine ou site web prétendant la représenter."
      - paragraph [ref=e893]: "Capital Com SV Investments Limited est une société enregistrée en République de Chypre sous le numéro d'enregistrement HE 354252 et est agrée et régulée par la Cyprus Securities and Exchange Commission (Numéro de licence 319/17). Siège social : 66 Christaki Kranou, 7e étage, City Tower, 4042, Germasogeia, Limassol, Chypre."
      - paragraph [ref=e894]: "Capital Com Group Ltd est une société enregistrée en République de Chypre sous le numéro d'enregistrement ΗΕ 446198 et est agrée et régulée par la Cyprus Securities and Exchange Commission (Numéro de licence 463/25). Siège social : 66 Christaki Kranou, 7e étage, City Tower, 4042, Germasogeia, Limassol, Chypre."
      - paragraph [ref=e895]: Les informations sur ce site ne sont pas destinées aux résidents des États-Unis, du Canada et de la Belgique ou de tout autre pays en dehors de l’EEE, et ne sont pas destinées à être distribuées ou utilisées par toute personne dans un pays ou une juridiction où une telle distribution ou utilisation serait contraire à la législation ou à la réglementation locale.
    - generic [ref=e896]:
      - paragraph [ref=e897]: © 2026 Capital Com SV Investments Limited
      - generic [ref=e898]:
        - link "Plan du site" [ref=e899] [cursor=pointer]:
          - /url: /fr-fr/sitemap
        - link "Paramètres des cookies" [ref=e900] [cursor=pointer]:
          - /url: ""
        - link "Réglementations" [ref=e901] [cursor=pointer]:
          - /url: /fr-fr/terms-and-policies/regulations
        - link "Conditions générales et politiques" [ref=e902] [cursor=pointer]:
          - /url: /fr-fr/terms-and-policies
        - link "Procédure de dépôt de plainte" [ref=e903] [cursor=pointer]:
          - /url: /fr-fr/terms-and-policies/complaints-procedures
  - button [ref=e904] [cursor=pointer]
  - alert [ref=e906]: Négociation Euribor Future - FEIU2027 CFD
```

# Test source

```ts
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
  102 |     await expect(locator).toBeVisible();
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
> 129 |     await locator.click({ timeout: 5000 });
      |                   ^ TimeoutError: locator.click: Timeout 5000ms exceeded.
  130 |     const newPage = newPagePromise ? await newPagePromise : null;
  131 | 
  132 |     return { skipped: false, locator, newPage };
  133 |   }
  134 | }
  135 | 
```