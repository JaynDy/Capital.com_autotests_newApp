# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: cta/generated.cta.spec.js >> cryptocurrencies page | tradingInstrument | longPositionGoToPlatformBtn
- Location: tests/cta/generated.cta.spec.js:37:7

# Error details

```
TimeoutError: locator.click: Timeout 5000ms exceeded.
Call log:
  - waiting for locator('tbody tr').nth(2).locator('[data-type="market_go_to_platform_btn"]')
    - locator resolved to <a href="" target="_blank" rel="noopener noreferrer nofollow" data-type="market_go_to_platform_btn" class="FEBXiW_btn FEBXiW_secondary FEBXiW_sm l_btn_to_platform js-analyticsClick J7RWJq_link">…</a>
  - attempting click action
    2 × waiting for element to be visible, enabled and stable
      - element is visible, enabled and stable
      - scrolling into view if needed
      - done scrolling
      - <span class="xOY8uG_grey xOY8uG_xs">…</span> from <p>…</p> subtree intercepts pointer events
    - retrying click action
    - waiting 20ms
    - waiting for element to be visible, enabled and stable
    - element is visible, enabled and stable
    - scrolling into view if needed
    - done scrolling
    - <span class="">Des frais de stop-loss garanti (SLG) ne sont fact…</span> from <tr>…</tr> subtree intercepts pointer events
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
      - <span class="">Des frais de stop-loss garanti (SLG) ne sont fact…</span> from <tr>…</tr> subtree intercepts pointer events
  2 × retrying click action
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
    - <span class="xOY8uG_grey xOY8uG_xs">…</span> from <p>…</p> subtree intercepts pointer events
  - retrying click action
    - waiting 500ms
    - waiting for element to be visible, enabled and stable
    - element is visible, enabled and stable
    - scrolling into view if needed
    - done scrolling
    - <span class="">Des frais de stop-loss garanti (SLG) ne sont fact…</span> from <tr>…</tr> subtree intercepts pointer events
  2 × retrying click action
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
        - link "Cryptomonnaies" [ref=e50] [cursor=pointer]:
          - /url: /fr-fr/markets/cryptocurrencies
        - text: •
      - text: Bitcoin to US Dollar
    - generic [ref=e51]:
      - generic [ref=e54]:
        - generic [ref=e56]:
          - heading "Négociation Bitcoin to US Dollar - BTC/USD CFD" [level=1] [ref=e58]
          - button "Ajouter aux favoris" [ref=e59] [cursor=pointer]: Ajouter aux favoris
        - generic [ref=e60]:
          - generic [ref=e61]:
            - generic [ref=e62]:
              - generic [ref=e63]:
                - strong [ref=e64]: "48141.90"
                - generic [ref=e65]: "-2.94%"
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
                - img "BTC/USD" [ref=e79]
              - button "Voir le graphique détaillé" [ref=e80] [cursor=pointer]
            - generic [ref=e81]:
              - generic [ref=e82]:
                - link "Vendre 48141.90" [ref=e83] [cursor=pointer]:
                  - /url: /instrument?id=2604592722433220
                  - text: Vendre
                  - generic [ref=e84]: "48141.90"
                - link "Acheter 48191.90" [ref=e85] [cursor=pointer]:
                  - /url: /instrument?id=2604592722433220
                  - text: Acheter
                  - generic [ref=e86]: "48191.90"
                - generic [ref=e87]: "50.00"
              - generic [ref=e88]:
                - generic [ref=e89]: "Bas: 47891.9"
                - generic [ref=e90]: "Élevé: 50233.5"
              - table [ref=e92]
              - generic [ref=e93]:
                - generic [ref=e94]:
                  - generic [ref=e95]: "Vendeurs:"
                  - generic [ref=e96]: 17.25%
                - generic [ref=e97]:
                  - generic [ref=e98]: "Acheteurs:"
                  - generic [ref=e99]: 82.75%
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
                  - 'row "Type Cet instrument financier est disponible pour le trading via les CFD et les Knock-outs. En savoir plus sur : CFD Knock-outs CFD Knock-out" [ref=e122]':
                    - 'cell "Type Cet instrument financier est disponible pour le trading via les CFD et les Knock-outs. En savoir plus sur : CFD Knock-outs CFD Knock-out" [ref=e123]':
                      - generic [ref=e124]:
                        - generic [ref=e125] [cursor=pointer]:
                          - generic [ref=e127]: Type
                          - generic [ref=e130]:
                            - generic [ref=e131]: Cet instrument financier est disponible pour le trading via les CFD et les Knock-outs.
                            - generic [ref=e132]:
                              - generic [ref=e133]: "En savoir plus sur :"
                              - link "CFD" [ref=e134]:
                                - /url: /fr-fr/ways-to-trade/cfd-trading
                                - generic [ref=e135]: CFD
                              - link "Knock-outs" [ref=e136]:
                                - /url: /fr-fr/ways-to-trade/knock-outs
                                - generic [ref=e137]: Knock-outs
                        - generic [ref=e139]:
                          - button "CFD" [ref=e140]: CFD
                          - button "Knock-out" [ref=e141] [cursor=pointer]: Knock-out
                  - row "Écart 50" [ref=e142]:
                    - cell "Écart" [ref=e143]
                    - cell "50" [ref=e144]
                  - row "Frais de session nocturne pour une position longue Frais de session nocturne pour une position longue Marge. Votre investissement $1,000.00 Ajustement des fonds de overnight Frais sur la valeur totale de la position -0.06164 % (-$1.23) Taille de la position avec effet de levier ~$2,000.00 Valeur nominale avec effet de levier ~$1,000.00 Vers la plateforme -0.06164%" [ref=e145]:
                    - cell "Frais de session nocturne pour une position longue Frais de session nocturne pour une position longue Marge. Votre investissement $1,000.00 Ajustement des fonds de overnight Frais sur la valeur totale de la position -0.06164 % (-$1.23) Taille de la position avec effet de levier ~$2,000.00 Valeur nominale avec effet de levier ~$1,000.00 Vers la plateforme" [ref=e146]:
                      - generic [ref=e147] [cursor=pointer]:
                        - generic [ref=e149]: Frais de session nocturne pour une position longue
                        - generic [ref=e151]:
                          - strong [ref=e152]: Frais de session nocturne pour une position longue
                          - table [ref=e154]
                          - separator [ref=e155]
                          - generic [ref=e156]:
                            - table [ref=e157]:
                              - rowgroup [ref=e158]:
                                - row "Marge. Votre investissement $1,000.00" [ref=e159]:
                                  - cell "Marge. Votre investissement" [ref=e160]:
                                    - generic [ref=e161]: Marge. Votre investissement
                                  - cell "$1,000.00" [ref=e163]
                                - row "Ajustement des fonds de overnight Frais sur la valeur totale de la position -0.06164 % (-$1.23)" [ref=e164]:
                                  - cell "Ajustement des fonds de overnight Frais sur la valeur totale de la position" [ref=e165]:
                                    - generic [ref=e166]:
                                      - text: Ajustement des fonds de overnight
                                      - generic [ref=e168]: Frais sur la valeur totale de la position
                                  - cell "-0.06164 % (-$1.23)" [ref=e169]:
                                    - generic [ref=e170]: "-0.06164 %"
                                    - generic [ref=e171]: (-$1.23)
                            - paragraph [ref=e172]:
                              - strong [ref=e173]: Taille de la position avec effet de levier ~$2,000.00
                            - paragraph [ref=e174]:
                              - strong [ref=e175]: Valeur nominale avec effet de levier ~$1,000.00
                          - separator [ref=e176]
                          - link "Vers la plateforme" [ref=e178]:
                            - /url: ""
                            - generic [ref=e179]: Vers la plateforme
                    - cell "-0.06164%" [ref=e180]:
                      - generic [ref=e181]: "-0.06164%"
                  - row "Frais de session nocturne pour une position courte Frais de session nocturne pour une position courte Marge. Votre investissement $1,000.00 Ajustement des fonds de overnight Frais sur la valeur totale de la position 0.01370 % ($0.27) Taille de la position avec effet de levier ~$2,000.00 Valeur nominale avec effet de levier ~$1,000.00 Vers la plateforme 0.01370%" [ref=e182]:
                    - cell "Frais de session nocturne pour une position courte Frais de session nocturne pour une position courte Marge. Votre investissement $1,000.00 Ajustement des fonds de overnight Frais sur la valeur totale de la position 0.01370 % ($0.27) Taille de la position avec effet de levier ~$2,000.00 Valeur nominale avec effet de levier ~$1,000.00 Vers la plateforme" [ref=e183]:
                      - generic [ref=e184] [cursor=pointer]:
                        - generic [ref=e186]: Frais de session nocturne pour une position courte
                        - generic [ref=e188]:
                          - strong [ref=e189]: Frais de session nocturne pour une position courte
                          - table [ref=e191]
                          - separator [ref=e192]
                          - generic [ref=e193]:
                            - table [ref=e194]:
                              - rowgroup [ref=e195]:
                                - row "Marge. Votre investissement $1,000.00" [ref=e196]:
                                  - cell "Marge. Votre investissement" [ref=e197]:
                                    - generic [ref=e198]: Marge. Votre investissement
                                  - cell "$1,000.00" [ref=e200]
                                - row "Ajustement des fonds de overnight Frais sur la valeur totale de la position 0.01370 % ($0.27)" [ref=e201]:
                                  - cell "Ajustement des fonds de overnight Frais sur la valeur totale de la position" [ref=e202]:
                                    - generic [ref=e203]:
                                      - text: Ajustement des fonds de overnight
                                      - generic [ref=e205]: Frais sur la valeur totale de la position
                                  - cell "0.01370 % ($0.27)" [ref=e206]:
                                    - generic [ref=e207]: 0.01370 %
                                    - generic [ref=e208]: ($0.27)
                            - paragraph [ref=e209]:
                              - strong [ref=e210]: Taille de la position avec effet de levier ~$2,000.00
                            - paragraph [ref=e211]:
                              - strong [ref=e212]: Valeur nominale avec effet de levier ~$1,000.00
                          - separator [ref=e213]
                          - link "Vers la plateforme" [ref=e215]:
                            - /url: ""
                            - generic [ref=e216]: Vers la plateforme
                    - cell "0.01370%" [ref=e217]:
                      - generic [ref=e218]: 0.01370%
                  - row "Horaires des frais de session nocturne 22:00 (UTC)" [ref=e219]:
                    - cell "Horaires des frais de session nocturne" [ref=e220]
                    - cell "22:00 (UTC)" [ref=e221]
                  - row "Devise USD" [ref=e222]:
                    - cell "Devise" [ref=e223]
                    - cell "USD" [ref=e224]
                  - row "Quantité minimale négociée 0.0001" [ref=e225]:
                    - cell "Quantité minimale négociée" [ref=e226]
                    - cell "0.0001" [ref=e227]
                  - row "Marge 50.00%" [ref=e228]:
                    - cell "Marge" [ref=e229]
                    - cell "50.00%" [ref=e230]:
                      - generic [ref=e231]: 50.00%
                  - row "Bourse" [ref=e232]:
                    - cell "Bourse" [ref=e233]
                    - cell [ref=e234]
                  - row "Commission sur la négociation1 0%" [ref=e235]:
                    - cell "Commission sur la négociation1" [ref=e236]:
                      - text: Commission sur la négociation
                      - superscript [ref=e237]: "1"
                    - cell "0%" [ref=e238]
                  - row "Prime de stop garanti Des frais de stop-loss garanti (SLG) ne sont facturés que si le SLG est déclenché. Veuillez consulter la section 'Tarifs et Frais de notre site web pour plus de détails. 0.25%" [ref=e239]:
                    - cell "Prime de stop garanti Des frais de stop-loss garanti (SLG) ne sont facturés que si le SLG est déclenché. Veuillez consulter la section 'Tarifs et Frais de notre site web pour plus de détails." [ref=e240]:
                      - generic [ref=e241] [cursor=pointer]:
                        - generic [ref=e243]: Prime de stop garanti
                        - generic [ref=e246]: Des frais de stop-loss garanti (SLG) ne sont facturés que si le SLG est déclenché. Veuillez consulter la section 'Tarifs et Frais de notre site web pour plus de détails.
                    - cell "0.25%" [ref=e247]:
                      - generic [ref=e248]: 0.25%
              - paragraph [ref=e249]:
                - generic [ref=e250]:
                  - superscript [ref=e251]: "1"
                  - text: Notre rémunération pour l’exécution de votre trade correspond au spread, soit la différence entre le prix d’achat et le prix de vente. Veuillez consulter la section Frais et Commissions sur notre site internet pour plus d’informations
      - generic [ref=e253]:
        - main [ref=e254]:
          - generic [ref=e256]:
            - heading "Négociation Bitcoin to US Dollar - BTC/USD" [level=2] [ref=e257]
            - paragraph [ref=e258]: La paire BTC/USD est une paire de devises crypto-fiat, avec le bitcoin comme devise principale, et le dollar américain comme devise de contrepartie ou secondaire. Le Bitcoin est représenté par le symbole boursier BTC, tandis que le dollar US est représenté par le symbole USD. Le dollar est l'une des principales monnaies du monde soutenue par le gouvernement américain, tandis que le bitcoin est la crypto-monnaie la plus célèbre du monde. Le taux BTC/USD représente la valeur du Bitcoin par rapport au dollar américain.
            - heading "Exploration du bitcoin" [level=3] [ref=e259]
            - paragraph [ref=e260]: L'histoire de Bitcoin commence avec la publication en 2008 du « livre blanc » de Satoshi Nakamoto, une personne ou un groupe de personnes encore inconnues. Il décrit en détail un système de paiement électronique peer-to-peer ou de poste à poste.
            - paragraph [ref=e261]: L'année d’après, en janvier 2009, le Bitcoin est sorti. Il s’agit d’un système de paiement numérique, le tout premier système de paiement numérique décentralisé au monde. Le bitcoin fonctionne grâce à la technologie blockchain, dans laquelle chaque nouveau bloc - ou élément d'information - est créé pour signifier une transaction. Le système permet d'effectuer directement des transactions, sans intermédiaire, d'où le terme " peer-to-peer ".
            - paragraph [ref=e262]: En mai 2010, la crypto-monnaie a été utilisée pour la première fois pour acheter de la pizza. En effet, la première pizza achetée avec le bitcoin a coûté 10.000, soit 25 $ environ à l'époque. L’année suivante, précisément en février, le prix btc usd a augmenté et 1 BTC s’élevait à 1 USD.
            - paragraph [ref=e263]: "En 2013, le btc/usd a connu son premier pic ou hausse de prix : il est passé de 250 USD en avril à 1 200 USD en novembre. Le même mois, il a été rapporté que le Bitcoin a été utilisé dans de nombreuses transactions financières au niveau international, que le géant du paiement Western Union."
            - paragraph [ref=e264]: Malgré les problèmes de sécurité, tels que les piratages boursiers, le taux btc usd et la popularité de Bitcoin ont continué de grimper pour atteindre près de 20 000 $ en 2017, avant de régresser l'année d’après pour atteindre environ 8 000 $ - 9 000 $ (avril 2018).
            - heading "Bref historique du dollar américain" [level=3] [ref=e265]
            - paragraph [ref=e266]: Le dollar américain est l’une des monnaies les plus influentes au monde. Son histoire remonte à l'époque de Joachimstal, aujourd'hui l'Allemagne moderne. Dans la ville à l’époque, des thalers d'argent étaient frappés, chacun avec un poids standardisé de 29,2 g. Ces pièces étaient largement utilisées à travers le continent européen et elles ont réussi à se frayer un chemin vers le Nouveau Monde – l’Amérique.
            - paragraph [ref=e267]: Après la Révolution américaine de 1972, le Congrès américain nouvellement formé a instauré le « thaler » comme monnaie officielle, bien que son poids soit léger du précédent, soit 27,0 g. Cette méthode a été instaurée comme mesure de standardisation à cause du système corrompu du « billet continental ».
            - paragraph [ref=e268]: Bien qu'encore étroitement lié au prix de l'argent et de l'or, le dollar américain s'est développé comme une monnaie qui a donné naissance à une multitude de pièces et de billets. Aujourd'hui, la monnaie est contrôlée par la Réserve fédérale, la banque centrale des États-Unis, créée en 1913.
            - paragraph [ref=e269]: Le dollar américain est la monnaie de réserve la plus importante au monde, détenue par de nombreux pays dans le cadre de leurs réserves de change. Il constitue également six des huit paires de devises du monde. Le dollar américain est désigné par le symbole $.
            - heading "Qu'est-ce qui influence la paire BTC/USD ?" [level=3] [ref=e270]
            - paragraph [ref=e271]: La paire btc/usd est influencée par un certain nombre de facteurs, notamment l’actualité concernant l'une ou l'autre des devises. Des scandales comme celui du piratage Mt Gox en 2014, qui a entraîné une perte d'environ 473 millions de dollars, continuent d'affecter le prix de la crypto-monnaie. De nouvelles réglementations, en cours d'élaboration dans le monde entier, auront un impact sur l'avenir de la crypto-monnaie. Si les nouvelles réglementations renforcent le contrôle, elles offrent également plus de sécurité et de légitimité aux opérateurs.
            - paragraph [ref=e272]: En parallèle, le dollar est directement affecté par la réglementation financière et politique américaine, l’actualité et les événements. Un climat politique instable pourrait entraîner une baisse de la valeur du dollar. Pour ceux qui s'intéressent à la paire btc/usd, surveillez de près les publications de la Réserve fédérale américaine (Fed), notamment en ce qui concerne les taux d'intérêt et la politique monétaire.
            - paragraph [ref=e273]: Des facteurs externes tels que les investisseurs institutionnels, ceux qui traitent de gros volumes de transactions, et l’intérêt accru de la part de l'Asie sont également susceptibles d'influencer les prix btc usd de cette paire de devises.
            - heading "Comment puis-je trader de BTC/USD ?" [level=3] [ref=e274]
            - paragraph [ref=e275]: Explorez les graphiques BTC/USD avec Capital.com et spéculez sur le cours des actions BTC/USD. Apprenez à connaître la paire bitcoin-dollar américain et commencez à trader sur ce marché populaire.
          - generic [ref=e277]:
            - heading "Derniers articles sur les crypto-monnaies" [level=2] [ref=e280]
            - generic [ref=e281]:
              - link "Prévision du cours du Bitcoin" [ref=e282] [cursor=pointer]:
                - /url: /fr-fr/analysis/bitcoin-price-prediction-2030-2050
                - img "Prévision du cours du Bitcoin" [ref=e284]
              - generic [ref=e285]:
                - 'link "Prévision du cours du Bitcoin : 643,3 M$ de sorties des ETF au comptant" [ref=e286] [cursor=pointer]':
                  - /url: /fr-fr/analysis/bitcoin-price-prediction-2030-2050
                - generic [ref=e287]: Découvrez les prévisions de tiers sur le Bitcoin, l'analyse technique et les évolutions du marché. Le Bitcoin a reculé de 7,3 % en octobre 2026, tandis que les ETF Bitcoin au comptant américains ont enregistré 643,3 M$ de sorties nettes le 30 octobre, leur plus importante décollecte sur une seule journée depuis juin.
                - generic [ref=e288]: 11:10, 6 Novembre 2026
            - generic [ref=e289]:
              - link [ref=e290] [cursor=pointer]:
                - /url: /fr-fr/analysis/chainlink-price-prediction-will-link-coin-go-up
              - generic [ref=e292]:
                - 'link "Prévision du prix de Chainlink : expansion du partenariat avec S&P" [ref=e293] [cursor=pointer]':
                  - /url: /fr-fr/analysis/chainlink-price-prediction-will-link-coin-go-up
                - generic [ref=e294]: Chainlink (LINK) est un réseau d'oracles décentralisé qui a élargi sa collaboration avec S&P Global Ratings en octobre 2026 afin d'intégrer les données de Vault Risk Assessment onchain. Découvrez les objectifs de prix tiers pour LINK ainsi que l'analyse technique. Les performances passées ne constituent pas un indicateur fiable des résultats futurs.
                - generic [ref=e295]: 11:08, 20 Novembre 2026
            - generic [ref=e296]:
              - link [ref=e297] [cursor=pointer]:
                - /url: /fr-fr/analysis/bch-bitcoin-cash-price-prediction
              - generic [ref=e299]:
                - 'link "Prévision du cours du Bitcoin Cash : mise à niveau de THORChain" [ref=e300] [cursor=pointer]':
                  - /url: /fr-fr/analysis/bch-bitcoin-cash-price-prediction
                - generic [ref=e301]: THORChain a repris les swaps de Bitcoin Cash (BCH) le 4 novembre 2026 après sa mise à niveau v3.21.1, mettant fin à une suspension entamée le 31 octobre. Découvrez les prévisions tierces sur le BCH et l'analyse technique. Les performances passées ne constituent pas un indicateur fiable des résultats futurs.
                - generic [ref=e302]: 10:14, 10 Novembre 2026
            - generic [ref=e303]:
              - link [ref=e304] [cursor=pointer]:
                - /url: /fr-fr/analysis/stellar-lumens-xlm-price-prediction
              - generic [ref=e306]:
                - 'link "Prévision du cours du Stellar Lumens : intégration MetaMask, vote sur la mise à niveau Bell" [ref=e307] [cursor=pointer]':
                  - /url: /fr-fr/analysis/stellar-lumens-xlm-price-prediction
                - generic [ref=e308]: Stellar est un réseau blockchain utilisé pour les paiements et la tokenisation d'actifs. Les votes des validateurs sur sa mise à niveau Bell (Protocole 30) sont prévus les 3 et 23 novembre 2026. Découvrez les objectifs de cours XLM de tiers et l'analyse technique. Les performances passées ne constituent pas un indicateur fiable des résultats futurs.
                - generic [ref=e309]: 09:44, 10 Novembre 2026
          - generic [ref=e311]:
            - generic [ref=e312]:
              - strong
            - generic [ref=e314]:
              - generic [ref=e315]:
                - generic [ref=e316]:
                  - generic [ref=e318]: Reuters News
                  - generic [ref=e319]: 06:35 (UTC), 24 Décembre 2026
                - link "MARCHÉS MONDI AUX-La trêve commerciale entre les États-Unis et la Chine donne un coup de pouce aux actions à l'approche de Noël" [ref=e320] [cursor=pointer]:
                  - /url: /fr-fr/news/marches-mondi-aux-la-treve-commerciale-entre-les-etats-unis-et-la
                  - strong [ref=e321]: MARCHÉS MONDI AUX-La trêve commerciale entre les États-Unis et la Chine donne un coup de pouce aux actions à l'approche de Noël
              - generic [ref=e322]:
                - generic [ref=e323]:
                  - generic [ref=e325]: Reuters News
                  - generic [ref=e326]: 15:18 (UTC), 22 Décembre 2026
                - link "MARCHÉS MONDI AUX-Wall Street recule, le pétrole s'envole sur fond de restrictions américaines sur les puces électroniques et de tensions au Moyen-Orient" [ref=e327] [cursor=pointer]:
                  - /url: /fr-fr/news/marches-mondi-aux-wall-street-recule-le-petrole-s-envole-sur-fond
                  - strong [ref=e328]: MARCHÉS MONDI AUX-Wall Street recule, le pétrole s'envole sur fond de restrictions américaines sur les puces électroniques et de tensions au Moyen-Orient
              - generic [ref=e329]:
                - generic [ref=e330]:
                  - generic [ref=e332]: Reuters News
                  - generic [ref=e333]: 18:09 (UTC), 18 Décembre 2026
                - link "MARCHÉS EN DIRECT-Maintenant que c'est fait, quelle est la suite pour 2027 ?" [ref=e334] [cursor=pointer]:
                  - /url: /fr-fr/news/marches-en-direct-maintenant-que-c-est-fait-quelle-est-la-suite
                  - strong [ref=e335]: MARCHÉS EN DIRECT-Maintenant que c'est fait, quelle est la suite pour 2027 ?
              - generic [ref=e336]:
                - generic [ref=e337]:
                  - generic [ref=e339]: Reuters News
                  - generic [ref=e340]: 07:07 (UTC), 17 Décembre 2026
                - link "MARCHÉS MONDI AUX-Les Bourses asiatiques rebondissent, portées par le retour en force des titres liés à l'IA à l'approche des décisions des banques centrales" [ref=e341] [cursor=pointer]:
                  - /url: /fr-fr/news/marches-mondi-aux-les-bourses-asiatiques-rebondissent-portees-par-le-retour
                  - strong [ref=e342]: MARCHÉS MONDI AUX-Les Bourses asiatiques rebondissent, portées par le retour en force des titres liés à l'IA à l'approche des décisions des banques centrales
              - generic [ref=e343]:
                - generic [ref=e344]:
                  - generic [ref=e346]: Reuters News
                  - generic [ref=e347]: 01:30 (UTC), 17 Décembre 2026
                - link "MARCHÉS MONDI AUX-Les Bourses progressent dans le sillage de Wall Street, les banques centrales en ligne de mire" [ref=e348] [cursor=pointer]:
                  - /url: /fr-fr/news/marches-mondi-aux-les-bourses-progressent-dans-le-sillage-de-wall
                  - strong [ref=e349]: MARCHÉS MONDI AUX-Les Bourses progressent dans le sillage de Wall Street, les banques centrales en ligne de mire
              - generic [ref=e350]:
                - generic [ref=e351]:
                  - generic [ref=e353]: Reuters News
                  - generic [ref=e354]: 20:36 (UTC), 16 Décembre 2026
                - link "Le dollar atteint de nouveaux sommets grâce aux projections restrictives de la Fed et à de nouvelles données américaines" [ref=e355] [cursor=pointer]:
                  - /url: /fr-fr/news/le-dollar-atteint-de-nouveaux-sommets-grace-aux-projections-restrictives
                  - strong [ref=e356]: Le dollar atteint de nouveaux sommets grâce aux projections restrictives de la Fed et à de nouvelles données américaines
              - generic [ref=e357]:
                - generic [ref=e358]:
                  - generic [ref=e360]: Reuters News
                  - generic [ref=e361]: 09:50 (UTC), 15 Décembre 2026
                - link "MARCHÉS MONDI AUX-Les actions européennes reculent alors que les doutes sur l'IA persistent et que le dollar se raffermit" [ref=e362] [cursor=pointer]:
                  - /url: /fr-fr/news/marches-mondi-aux-les-actions-europeennes-reculent-alors-que-les-doutes
                  - strong [ref=e363]: MARCHÉS MONDI AUX-Les actions européennes reculent alors que les doutes sur l'IA persistent et que le dollar se raffermit
              - generic [ref=e364]:
                - generic [ref=e365]:
                  - generic [ref=e367]: Reuters News
                  - generic [ref=e368]: 07:08 (UTC), 15 Décembre 2026
                - link "MARCHÉS MONDI AUX-Les Bourses asiatiques touchent un plus bas de trois semaines, Nvidia et Oracle aggravant les inquiétudes liées à l'IA" [ref=e369] [cursor=pointer]:
                  - /url: /fr-fr/news/marches-mondi-aux-les-bourses-asiatiques-touchent-un-plus-bas-de
                  - strong [ref=e370]: MARCHÉS MONDI AUX-Les Bourses asiatiques touchent un plus bas de trois semaines, Nvidia et Oracle aggravant les inquiétudes liées à l'IA
              - generic [ref=e371]:
                - generic [ref=e372]:
                  - generic [ref=e374]: Reuters News
                  - generic [ref=e375]: 04:17 (UTC), 15 Décembre 2026
                - link "MARCHÉS MONDI AUX-Bourses asiatiques au plus bas depuis trois semaines, Oracle ne parvient pas à apaiser les inquiétudes liées à l'IA" [ref=e376] [cursor=pointer]:
                  - /url: /fr-fr/news/marches-mondi-aux-bourses-asiatiques-au-plus-bas-depuis-trois-semaines
                  - strong [ref=e377]: MARCHÉS MONDI AUX-Bourses asiatiques au plus bas depuis trois semaines, Oracle ne parvient pas à apaiser les inquiétudes liées à l'IA
        - complementary [ref=e378]:
          - generic [ref=e379]:
            - generic [ref=e381]:
              - strong [ref=e382]: Marchés associés
              - generic [ref=e386]:
                - button "Les plus négociés" [ref=e387]: Les plus négociés
                - button "Top haussiers" [ref=e388] [cursor=pointer]: Top haussiers
                - button "Top baissiers" [ref=e389] [cursor=pointer]: Top baissiers
                - button "Les plus volatils" [ref=e390] [cursor=pointer]: Les plus volatils
              - generic [ref=e391]:
                - generic [ref=e394]:
                  - generic [ref=e396]:
                    - link "Bitcoin/USD" [ref=e397] [cursor=pointer]:
                      - /url: /fr-fr/markets/cryptocurrencies/graphique-de-bitcoin-to-us-dollar
                    - generic [ref=e398]: "48191.90"
                  - button "Négociation" [ref=e399] [cursor=pointer]
                - generic [ref=e401]:
                  - generic [ref=e402]:
                    - generic [ref=e404]:
                      - link "Ripple/USD" [ref=e405] [cursor=pointer]:
                        - /url: /fr-fr/markets/cryptocurrencies/graphique-de-ripple-to-us-dollar
                      - generic [ref=e406]: "0.76897"
                    - button "Négociation" [ref=e407] [cursor=pointer]
                  - generic [ref=e408]:
                    - generic [ref=e410]: "-4.160%"
                    - img "Ripple to US Dollar" [ref=e414]
                - generic [ref=e417]:
                  - generic [ref=e419]:
                    - link "Ethereum/USD" [ref=e420] [cursor=pointer]:
                      - /url: /fr-fr/markets/cryptocurrencies/graphique-de-ethereum-to-us-dollar
                    - generic [ref=e421]: "1534.37"
                  - button "Négociation" [ref=e422] [cursor=pointer]
                - generic [ref=e425]:
                  - generic [ref=e427]:
                    - link "Solana/USD" [ref=e428] [cursor=pointer]:
                      - /url: /fr-fr/markets/cryptocurrencies/graphique-de-sol-to-us-dollar-1
                    - generic [ref=e429]: "58.6964"
                  - button "Négociation" [ref=e430] [cursor=pointer]
                - generic [ref=e433]:
                  - generic [ref=e435]:
                    - link "PEPE/USD" [ref=e436] [cursor=pointer]:
                      - /url: /fr-fr/markets/cryptocurrencies/graphique-de-pepe-to-us-dollar-1
                    - generic [ref=e437]:
                      - text: "0.0"
                      - subscript [ref=e438]: "5"
                      - text: "3724"
                  - button "Négociation" [ref=e439] [cursor=pointer]
            - text: Les cours des actions sont donnés à titre indicatif et peuvent différer des prix du marché en direct.
      - generic [ref=e440]:
        - generic [ref=e441]:
          - generic [ref=e443]:
            - heading "Avis et évaluations des utilisateurs" [level=2] [ref=e444]
            - generic [ref=e445]:
              - text: Consultez les commentaires de nos clients
              - superscript [ref=e446]: "1"
              - text: ", quel que soit leur niveau d'expérience."
          - generic [ref=e447]:
            - region [ref=e448]:
              - generic [ref=e450]:
                - group [ref=e451]:
                  - link [ref=e452] [cursor=pointer]:
                    - /url: https://www.tradingview.com/broker/Capitalcom/
                    - generic [ref=e455]: 2025-05-29
                    - strong [ref=e456]: s*****
                    - paragraph [ref=e458]: C'est vraiment un très bon brokers hyper simple à manipuler
                - group [ref=e460]:
                  - link [ref=e461] [cursor=pointer]:
                    - /url: https://www.tradingview.com/broker/Capitalcom/
                    - generic [ref=e464]: 2025-06-09
                    - strong [ref=e465]: m**********
                    - paragraph [ref=e467]: Très facile d’utilisation, service client impeccable pas de prise de tête, je n’ai pas rencontré de problème pour ma part depuis le début...
                - group [ref=e469]:
                  - link [ref=e470] [cursor=pointer]:
                    - /url: https://www.trustpilot.com/review/capital.com
                    - generic [ref=e473]: 2025-06-10
                    - strong [ref=e474]: A******** F*******
                    - paragraph [ref=e476]: Bonjour je tenais vraiment a remercier le service client qui est actif et qui aide vraiment quand vous faites une erreur, a toute les personnes qui hésite, je vous le recommande a 100%. Un courtier très fiable et digne de cette 5 étoiles
                - group [ref=e478]:
                  - link [ref=e479] [cursor=pointer]:
                    - /url: https://www.trustpilot.com/review/capital.com
                    - generic [ref=e482]: 2025-04-11
                    - strong [ref=e483]: F*****
                    - paragraph [ref=e485]: Bonne interface compréhensible et userfriendly. Facile à utiliser. Les actualités sont biens aussi.
                - group [ref=e487]:
                  - link [ref=e488] [cursor=pointer]:
                    - /url: https://www.tradingview.com/broker/Capitalcom/
                    - generic [ref=e491]: 2025-06-26
                    - strong [ref=e492]: t***********
                    - paragraph [ref=e494]: "Trop bien pour les débutants qui veulent se lancer dans le trading. Les spread son raisonnable et la plate-forme et facile d'accès et d'utilisation. Merci à capital.com pour tout ce qu'il a mis en place pour les débutants. Ex: cours de trading Merci infiniment."
                - group [ref=e496]:
                  - link [ref=e497] [cursor=pointer]:
                    - /url: https://capitalcom.onelink.me/700515151?af_web_dp=https%3A%2F%2Fplay.google.com%2Fstore%2Fapps%2Fdetails%3Fid%3Dcom.capital.trading
                    - generic [ref=e500]: 2025-06-26
                    - strong [ref=e501]: G*****
                    - paragraph [ref=e503]: En bourse depuis plus de 20 ans et perdu une fortune. Ici chez Capital, je ressens que je pourrai récupérer une partie grâce à l' outil qui me plaît, et l' accueil vraiment bien Les "robots" sont super accueillants et nous placent dans une position d' un avenir sympathique possible.
                - group [ref=e505]:
                  - link [ref=e506] [cursor=pointer]:
                    - /url: https://www.trustpilot.com/review/capital.com
                    - generic [ref=e509]: 2025-01-21
                    - strong [ref=e510]: A**** C******
                    - paragraph [ref=e512]: Très bon service, rapide et à l’écoute de tout, j’ai eu un soucis de banque il m’ont très bien indiquer ce que je devais faire et tout est rentré dans l’ordre
                - group [ref=e514]:
                  - link [ref=e515] [cursor=pointer]:
                    - /url: https://www.tradingview.com/broker/Capitalcom/
                    - generic [ref=e518]: 2025-07-02
                    - strong [ref=e519]: a****************
                    - paragraph [ref=e521]: Très bonne app s'agissant du Trading , c'est app est fiable et meme conseillé par les tradeur eux meme
                - group [ref=e523]:
                  - link [ref=e524] [cursor=pointer]:
                    - /url: https://www.tradingview.com/broker/Capitalcom/
                    - generic [ref=e527]: 2025-06-29
                    - strong [ref=e528]: b*********
                    - paragraph [ref=e530]: Une bonne plateforme, répond à toutes mes exigences, une seule demande lors du retrait d'argent d'un compte de trading, j'aimerais le recevoir sur une carte bancaire plus rapidement, mais dans l'ensemble je suis satisfait.
                - group [ref=e532]:
                  - link [ref=e533] [cursor=pointer]:
                    - /url: https://www.tradingview.com/broker/Capitalcom/
                    - generic [ref=e536]: 2025-06-15
                    - strong [ref=e537]: s*******E**********
                    - paragraph [ref=e539]: tres bien une fois bien pris en main. il manque un outil important pour valider l'étude, le market profil avec l'intégralité de ses paramètres modifiable comme son heure d'ouverture pour le près marché à 14h30 etc
                - group [ref=e541]:
                  - link [ref=e542] [cursor=pointer]:
                    - /url: https://www.tradingview.com/broker/Capitalcom/
                    - generic [ref=e545]: 2025-05-25
                    - strong [ref=e546]: y********i*********D******
                    - paragraph [ref=e548]: Je recommande vivement Capital.com pour la qualité de son service de courtage. L’interface est claire, rapide, et facile à utiliser, idéale autant pour les débutants que pour les traders expérimentés. Le service client est réactif et professionnel, et les spreads sont très compétitifs. Un broker fiable, transparent, et efficace. Très satisfait de mon expérience jusqu’à présent ! ✅
                - group [ref=e550]:
                  - link [ref=e551] [cursor=pointer]:
                    - /url: https://capitalcom.onelink.me/700515151?af_web_dp=https%3A%2F%2Fplay.google.com%2Fstore%2Fapps%2Fdetails%3Fid%3Dcom.capital.trading
                    - generic [ref=e554]: 2025-05-12
                    - strong [ref=e555]: N*****
                    - paragraph [ref=e557]: j'ai mis longtemps a faire impeux d'argent mais maintenant c'est bon. je recommande pour toute les personnes super appli
                - group [ref=e559]:
                  - link [ref=e560] [cursor=pointer]:
                    - /url: https://capitalcom.onelink.me/700515151?af_web_dp=https%3A%2F%2Fplay.google.com%2Fstore%2Fapps%2Fdetails%3Fid%3Dcom.capital.trading
                    - generic [ref=e563]: 2025-01-02
                    - strong [ref=e564]: J B G*****
                    - paragraph [ref=e566]: Pas de problème pour moi , cash out rapide . à voir dans le temps. satisfait
                - group "1 of 13" [ref=e568]:
                  - link "2025-05-29 s***** C'est vraiment un très bon brokers hyper simple à manipuler" [ref=e569] [cursor=pointer]:
                    - /url: https://www.tradingview.com/broker/Capitalcom/
                    - generic [ref=e572]: 2025-05-29
                    - strong [ref=e573]: s*****
                    - paragraph [ref=e575]: C'est vraiment un très bon brokers hyper simple à manipuler
                - group "2 of 13" [ref=e577]:
                  - link "2025-06-09 m********** Très facile d’utilisation, service client impeccable pas de prise de tête, je n’ai pas rencontré de problème pour ma part depuis le début..." [ref=e578] [cursor=pointer]:
                    - /url: https://www.tradingview.com/broker/Capitalcom/
                    - generic [ref=e581]: 2025-06-09
                    - strong [ref=e582]: m**********
                    - paragraph [ref=e584]: Très facile d’utilisation, service client impeccable pas de prise de tête, je n’ai pas rencontré de problème pour ma part depuis le début...
                - group "3 of 13" [ref=e586]:
                  - link "2025-06-10 A******** F******* Bonjour je tenais vraiment a remercier le service client qui est actif et qui aide vraiment quand vous faites une erreur, a toute les personnes qui hésite, je vous le recommande a 100%. Un courtier très fiable et digne de cette 5 étoiles" [ref=e587] [cursor=pointer]:
                    - /url: https://www.trustpilot.com/review/capital.com
                    - generic [ref=e590]: 2025-06-10
                    - strong [ref=e591]: A******** F*******
                    - paragraph [ref=e593]: Bonjour je tenais vraiment a remercier le service client qui est actif et qui aide vraiment quand vous faites une erreur, a toute les personnes qui hésite, je vous le recommande a 100%. Un courtier très fiable et digne de cette 5 étoiles
                - group "4 of 13" [ref=e595]:
                  - link "2025-04-11 F***** Bonne interface compréhensible et userfriendly. Facile à utiliser. Les actualités sont biens aussi." [ref=e596] [cursor=pointer]:
                    - /url: https://www.trustpilot.com/review/capital.com
                    - generic [ref=e599]: 2025-04-11
                    - strong [ref=e600]: F*****
                    - paragraph [ref=e602]: Bonne interface compréhensible et userfriendly. Facile à utiliser. Les actualités sont biens aussi.
                - group [ref=e604]:
                  - link [ref=e605] [cursor=pointer]:
                    - /url: https://www.tradingview.com/broker/Capitalcom/
                    - generic [ref=e608]: 2025-06-26
                    - strong [ref=e609]: t***********
                    - paragraph [ref=e611]: "Trop bien pour les débutants qui veulent se lancer dans le trading. Les spread son raisonnable et la plate-forme et facile d'accès et d'utilisation. Merci à capital.com pour tout ce qu'il a mis en place pour les débutants. Ex: cours de trading Merci infiniment."
                - group [ref=e613]:
                  - link [ref=e614] [cursor=pointer]:
                    - /url: https://capitalcom.onelink.me/700515151?af_web_dp=https%3A%2F%2Fplay.google.com%2Fstore%2Fapps%2Fdetails%3Fid%3Dcom.capital.trading&cp_device_id=c06192ba-4a64-4ce4-86b4-3d3454aaaeda&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
                    - generic [ref=e617]: 2025-06-26
                    - strong [ref=e618]: G*****
                    - paragraph [ref=e620]: En bourse depuis plus de 20 ans et perdu une fortune. Ici chez Capital, je ressens que je pourrai récupérer une partie grâce à l' outil qui me plaît, et l' accueil vraiment bien Les "robots" sont super accueillants et nous placent dans une position d' un avenir sympathique possible.
                - group [ref=e622]:
                  - link [ref=e623] [cursor=pointer]:
                    - /url: https://www.trustpilot.com/review/capital.com
                    - generic [ref=e626]: 2025-01-21
                    - strong [ref=e627]: A**** C******
                    - paragraph [ref=e629]: Très bon service, rapide et à l’écoute de tout, j’ai eu un soucis de banque il m’ont très bien indiquer ce que je devais faire et tout est rentré dans l’ordre
                - group [ref=e631]:
                  - link [ref=e632] [cursor=pointer]:
                    - /url: https://www.tradingview.com/broker/Capitalcom/
                    - generic [ref=e635]: 2025-07-02
                    - strong [ref=e636]: a****************
                    - paragraph [ref=e638]: Très bonne app s'agissant du Trading , c'est app est fiable et meme conseillé par les tradeur eux meme
                - group [ref=e640]:
                  - link [ref=e641] [cursor=pointer]:
                    - /url: https://www.tradingview.com/broker/Capitalcom/
                    - generic [ref=e644]: 2025-06-29
                    - strong [ref=e645]: b*********
                    - paragraph [ref=e647]: Une bonne plateforme, répond à toutes mes exigences, une seule demande lors du retrait d'argent d'un compte de trading, j'aimerais le recevoir sur une carte bancaire plus rapidement, mais dans l'ensemble je suis satisfait.
                - group [ref=e649]:
                  - link [ref=e650] [cursor=pointer]:
                    - /url: https://www.tradingview.com/broker/Capitalcom/
                    - generic [ref=e653]: 2025-06-15
                    - strong [ref=e654]: s*******E**********
                    - paragraph [ref=e656]: tres bien une fois bien pris en main. il manque un outil important pour valider l'étude, le market profil avec l'intégralité de ses paramètres modifiable comme son heure d'ouverture pour le près marché à 14h30 etc
                - group [ref=e658]:
                  - link [ref=e659] [cursor=pointer]:
                    - /url: https://www.tradingview.com/broker/Capitalcom/
                    - generic [ref=e662]: 2025-05-25
                    - strong [ref=e663]: y********i*********D******
                    - paragraph [ref=e665]: Je recommande vivement Capital.com pour la qualité de son service de courtage. L’interface est claire, rapide, et facile à utiliser, idéale autant pour les débutants que pour les traders expérimentés. Le service client est réactif et professionnel, et les spreads sont très compétitifs. Un broker fiable, transparent, et efficace. Très satisfait de mon expérience jusqu’à présent ! ✅
                - group [ref=e667]:
                  - link [ref=e668] [cursor=pointer]:
                    - /url: https://capitalcom.onelink.me/700515151?af_web_dp=https%3A%2F%2Fplay.google.com%2Fstore%2Fapps%2Fdetails%3Fid%3Dcom.capital.trading&cp_device_id=c06192ba-4a64-4ce4-86b4-3d3454aaaeda&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
                    - generic [ref=e671]: 2025-05-12
                    - strong [ref=e672]: N*****
                    - paragraph [ref=e674]: j'ai mis longtemps a faire impeux d'argent mais maintenant c'est bon. je recommande pour toute les personnes super appli
                - group [ref=e676]:
                  - link [ref=e677] [cursor=pointer]:
                    - /url: https://capitalcom.onelink.me/700515151?af_web_dp=https%3A%2F%2Fplay.google.com%2Fstore%2Fapps%2Fdetails%3Fid%3Dcom.capital.trading&cp_device_id=c06192ba-4a64-4ce4-86b4-3d3454aaaeda&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
                    - generic [ref=e680]: 2025-01-02
                    - strong [ref=e681]: J B G*****
                    - paragraph [ref=e683]: Pas de problème pour moi , cash out rapide . à voir dans le temps. satisfait
                - group [ref=e685]:
                  - link [ref=e686] [cursor=pointer]:
                    - /url: https://www.tradingview.com/broker/Capitalcom/
                    - generic [ref=e689]: 2025-05-29
                    - strong [ref=e690]: s*****
                    - paragraph [ref=e692]: C'est vraiment un très bon brokers hyper simple à manipuler
                - group [ref=e694]:
                  - link [ref=e695] [cursor=pointer]:
                    - /url: https://www.tradingview.com/broker/Capitalcom/
                    - generic [ref=e698]: 2025-06-09
                    - strong [ref=e699]: m**********
                    - paragraph [ref=e701]: Très facile d’utilisation, service client impeccable pas de prise de tête, je n’ai pas rencontré de problème pour ma part depuis le début...
                - group [ref=e703]:
                  - link [ref=e704] [cursor=pointer]:
                    - /url: https://www.trustpilot.com/review/capital.com
                    - generic [ref=e707]: 2025-06-10
                    - strong [ref=e708]: A******** F*******
                    - paragraph [ref=e710]: Bonjour je tenais vraiment a remercier le service client qui est actif et qui aide vraiment quand vous faites une erreur, a toute les personnes qui hésite, je vous le recommande a 100%. Un courtier très fiable et digne de cette 5 étoiles
                - group [ref=e712]:
                  - link [ref=e713] [cursor=pointer]:
                    - /url: https://www.trustpilot.com/review/capital.com
                    - generic [ref=e716]: 2025-04-11
                    - strong [ref=e717]: F*****
                    - paragraph [ref=e719]: Bonne interface compréhensible et userfriendly. Facile à utiliser. Les actualités sont biens aussi.
                - group [ref=e721]:
                  - link [ref=e722] [cursor=pointer]:
                    - /url: https://www.tradingview.com/broker/Capitalcom/
                    - generic [ref=e725]: 2025-06-26
                    - strong [ref=e726]: t***********
                    - paragraph [ref=e728]: "Trop bien pour les débutants qui veulent se lancer dans le trading. Les spread son raisonnable et la plate-forme et facile d'accès et d'utilisation. Merci à capital.com pour tout ce qu'il a mis en place pour les débutants. Ex: cours de trading Merci infiniment."
                - group [ref=e730]:
                  - link [ref=e731] [cursor=pointer]:
                    - /url: https://capitalcom.onelink.me/700515151?af_web_dp=https%3A%2F%2Fplay.google.com%2Fstore%2Fapps%2Fdetails%3Fid%3Dcom.capital.trading
                    - generic [ref=e734]: 2025-06-26
                    - strong [ref=e735]: G*****
                    - paragraph [ref=e737]: En bourse depuis plus de 20 ans et perdu une fortune. Ici chez Capital, je ressens que je pourrai récupérer une partie grâce à l' outil qui me plaît, et l' accueil vraiment bien Les "robots" sont super accueillants et nous placent dans une position d' un avenir sympathique possible.
                - group [ref=e739]:
                  - link [ref=e740] [cursor=pointer]:
                    - /url: https://www.trustpilot.com/review/capital.com
                    - generic [ref=e743]: 2025-01-21
                    - strong [ref=e744]: A**** C******
                    - paragraph [ref=e746]: Très bon service, rapide et à l’écoute de tout, j’ai eu un soucis de banque il m’ont très bien indiquer ce que je devais faire et tout est rentré dans l’ordre
                - group [ref=e748]:
                  - link [ref=e749] [cursor=pointer]:
                    - /url: https://www.tradingview.com/broker/Capitalcom/
                    - generic [ref=e752]: 2025-07-02
                    - strong [ref=e753]: a****************
                    - paragraph [ref=e755]: Très bonne app s'agissant du Trading , c'est app est fiable et meme conseillé par les tradeur eux meme
                - group [ref=e757]:
                  - link [ref=e758] [cursor=pointer]:
                    - /url: https://www.tradingview.com/broker/Capitalcom/
                    - generic [ref=e761]: 2025-06-29
                    - strong [ref=e762]: b*********
                    - paragraph [ref=e764]: Une bonne plateforme, répond à toutes mes exigences, une seule demande lors du retrait d'argent d'un compte de trading, j'aimerais le recevoir sur une carte bancaire plus rapidement, mais dans l'ensemble je suis satisfait.
                - group [ref=e766]:
                  - link [ref=e767] [cursor=pointer]:
                    - /url: https://www.tradingview.com/broker/Capitalcom/
                    - generic [ref=e770]: 2025-06-15
                    - strong [ref=e771]: s*******E**********
                    - paragraph [ref=e773]: tres bien une fois bien pris en main. il manque un outil important pour valider l'étude, le market profil avec l'intégralité de ses paramètres modifiable comme son heure d'ouverture pour le près marché à 14h30 etc
                - group [ref=e775]:
                  - link [ref=e776] [cursor=pointer]:
                    - /url: https://www.tradingview.com/broker/Capitalcom/
                    - generic [ref=e779]: 2025-05-25
                    - strong [ref=e780]: y********i*********D******
                    - paragraph [ref=e782]: Je recommande vivement Capital.com pour la qualité de son service de courtage. L’interface est claire, rapide, et facile à utiliser, idéale autant pour les débutants que pour les traders expérimentés. Le service client est réactif et professionnel, et les spreads sont très compétitifs. Un broker fiable, transparent, et efficace. Très satisfait de mon expérience jusqu’à présent ! ✅
                - group [ref=e784]:
                  - link [ref=e785] [cursor=pointer]:
                    - /url: https://capitalcom.onelink.me/700515151?af_web_dp=https%3A%2F%2Fplay.google.com%2Fstore%2Fapps%2Fdetails%3Fid%3Dcom.capital.trading
                    - generic [ref=e788]: 2025-05-12
                    - strong [ref=e789]: N*****
                    - paragraph [ref=e791]: j'ai mis longtemps a faire impeux d'argent mais maintenant c'est bon. je recommande pour toute les personnes super appli
                - group [ref=e793]:
                  - link [ref=e794] [cursor=pointer]:
                    - /url: https://capitalcom.onelink.me/700515151?af_web_dp=https%3A%2F%2Fplay.google.com%2Fstore%2Fapps%2Fdetails%3Fid%3Dcom.capital.trading
                    - generic [ref=e797]: 2025-01-02
                    - strong [ref=e798]: J B G*****
                    - paragraph [ref=e800]: Pas de problème pour moi , cash out rapide . à voir dans le temps. satisfait
              - generic:
                - button "Go to last slide" [ref=e802] [cursor=pointer]
                - button "Next slide" [ref=e803] [cursor=pointer]
            - paragraph [ref=e804]: Affichage de nos avis 4 et 5 étoiles. Les détails spécifiques des utilisateurs ont été intentionnellement anonymisés pour protéger leur vie privée conformément aux exigences du RGPD.
          - generic [ref=e806]:
            - link "4.5" [ref=e807] [cursor=pointer]:
              - /url: https://www.tradingview.com/broker/Capitalcom/
              - strong [ref=e810]: "4.5"
            - link "Notes et Avis 4.7" [ref=e813] [cursor=pointer]:
              - /url: https://capitalcom.onelink.me/700515151?cp_device_id=c06192ba-4a64-4ce4-86b4-3d3454aaaeda&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
              - strong [ref=e815]: Notes et Avis
              - strong [ref=e817]: "4.7"
            - link "Notes et Avis 4.6" [ref=e820] [cursor=pointer]:
              - /url: https://capitalcom.onelink.me/700515151?af_web_dp=https%3A%2F%2Fplay.google.com%2Fstore%2Fapps%2Fdetails%3Fid%3Dcom.capital.trading&cp_device_id=c06192ba-4a64-4ce4-86b4-3d3454aaaeda&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
              - strong [ref=e822]: Notes et Avis
              - strong [ref=e824]: "4.6"
            - link "4.6" [ref=e827] [cursor=pointer]:
              - /url: https://www.trustpilot.com/review/capital.com
              - strong [ref=e830]: "4.6"
        - generic [ref=e834]:
          - heading "Trois étapes pour commencer" [level=2] [ref=e836]
          - generic [ref=e837]:
            - button "1. Créez votre compte (sous réserve d'éligibilité)" [ref=e839] [cursor=pointer]
            - generic [ref=e842]: 1. Créez votre compte (sous réserve d'éligibilité)
            - generic [ref=e843]: 2. Déposez à votre convenance
            - generic [ref=e844]: 3. Commencez quand vous êtes prêt
  - contentinfo [ref=e846]:
    - generic [ref=e847]:
      - link "Capital.com" [ref=e848] [cursor=pointer]:
        - /url: /fr-fr
        - img [ref=e849]
      - generic [ref=e853]:
        - link [ref=e854] [cursor=pointer]:
          - /url: https://www.linkedin.com/company/capital.com/
        - link [ref=e855] [cursor=pointer]:
          - /url: https://www.youtube.com/@Capitaltrading/videos
      - generic [ref=e856]:
        - link "App Store" [ref=e857] [cursor=pointer]:
          - /url: https://capitalcom.onelink.me/700515151?cp_device_id=c06192ba-4a64-4ce4-86b4-3d3454aaaeda&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
        - link "Google Play" [ref=e858] [cursor=pointer]:
          - /url: https://capitalcom.onelink.me/700515151?af_web_dp=https%3A%2F%2Fplay.google.com%2Fstore%2Fapps%2Fdetails%3Fid%3Dcom.capital.trading&cp_device_id=c06192ba-4a64-4ce4-86b4-3d3454aaaeda&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
        - link "AppGallery" [ref=e859] [cursor=pointer]:
          - /url: https://capitalcom.onelink.me/dooT/?cp_device_id=c06192ba-4a64-4ce4-86b4-3d3454aaaeda&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
    - generic [ref=e860]:
      - generic [ref=e861]:
        - generic [ref=e862]:
          - generic [ref=e863]:
            - generic [ref=e864]: "Pays / Région:"
            - button "France" [ref=e865] [cursor=pointer]:
              - generic [ref=e867]: France
          - generic [ref=e868]: •
          - generic [ref=e869]:
            - generic [ref=e870]: "Langue:"
            - button "French" [ref=e871] [cursor=pointer]:
              - generic [ref=e872]: French
        - generic [ref=e873]:
          - generic [ref=e874]: Contactez-nous
          - link "+33 187654090" [ref=e877] [cursor=pointer]:
            - /url: tel:+33 187654090
            - strong [ref=e878]: +33 187654090
            - strong
          - generic [ref=e879]: •
          - link "support@capital.com" [ref=e881] [cursor=pointer]:
            - /url: mailto:support@capital.com
            - strong [ref=e882]: support@capital.com
      - generic [ref=e883]:
        - generic [ref=e884]:
          - strong [ref=e886]: Trading et investissement
          - generic [ref=e887]:
            - generic [ref=e888]:
              - generic [ref=e889]: Investissement
              - link "Investir en actions" [ref=e892] [cursor=pointer]:
                - /url: /fr-fr/ways-to-trade/stocks-and-etfs
            - generic [ref=e893]:
              - generic [ref=e894]: Trading
              - generic [ref=e895]:
                - link "Trader des CFD" [ref=e897] [cursor=pointer]:
                  - /url: /fr-fr/ways-to-trade/cfd-trading
                - link "Trader les knock-out" [ref=e899] [cursor=pointer]:
                  - /url: /fr-fr/ways-to-trade/knock-outs
                - link "Compte démo" [ref=e901] [cursor=pointer]:
                  - /url: /fr-fr/trading-platforms/demo-account
                - link "Compte pro" [ref=e903] [cursor=pointer]:
                  - /url: /fr-fr/professional-clients
            - generic [ref=e904]:
              - generic [ref=e905]: Plateformes de trading
              - generic [ref=e906]:
                - link "Plateforme web" [ref=e908] [cursor=pointer]:
                  - /url: /fr-fr/trading-platforms/web-platform
                - link "Application mobile" [ref=e910] [cursor=pointer]:
                  - /url: /fr-fr/trading-platforms/mobile-apps
                - link "TradingView" [ref=e912] [cursor=pointer]:
                  - /url: /fr-fr/trading-platforms/trading-view
            - generic [ref=e913]:
              - generic [ref=e914]: Apprendre
              - generic [ref=e915]:
                - link "Stratégies de trading" [ref=e917] [cursor=pointer]:
                  - /url: /fr-fr/learn/trading-strategies
                - link "Analyse technique" [ref=e919] [cursor=pointer]:
                  - /url: /fr-fr/learn/technical-analysis
                - link "La psychologie du trading" [ref=e921] [cursor=pointer]:
                  - /url: /fr-fr/learn/trading-psychology
                - link "Apprendre" [ref=e923] [cursor=pointer]:
                  - /url: /fr-fr/learn
                - link "Guides du marché" [ref=e925] [cursor=pointer]:
                  - /url: /fr-fr/learn/market-guides
                - link "Glossaire financier" [ref=e927] [cursor=pointer]:
                  - /url: /fr-fr/learn/glossary
                - link "Trading d’IPO" [ref=e929] [cursor=pointer]:
                  - /url: /fr-fr/learn/ipo
        - generic [ref=e930]:
          - strong [ref=e932]: Marchés
          - generic [ref=e933]:
            - generic [ref=e934]:
              - generic [ref=e935]: Nos marchés
              - generic [ref=e936]:
                - link "Les marchés" [ref=e938] [cursor=pointer]:
                  - /url: /fr-fr/markets
                - link "Forex" [ref=e940] [cursor=pointer]:
                  - /url: /fr-fr/markets/forex
                - link "Actions" [ref=e942] [cursor=pointer]:
                  - /url: /fr-fr/markets/shares
                - link "Indices" [ref=e944] [cursor=pointer]:
                  - /url: /fr-fr/markets/indices
                - link "Matières premières" [ref=e946] [cursor=pointer]:
                  - /url: /fr-fr/markets/commodities
                - link "Cryptomonnaies" [ref=e948] [cursor=pointer]:
                  - /url: /fr-fr/markets/cryptocurrencies
                - link "Obligations" [ref=e950] [cursor=pointer]:
                  - /url: /fr-fr/markets/bonds
                - link "Taux d’intérêt" [ref=e952] [cursor=pointer]:
                  - /url: /fr-fr/markets/interest-rates
            - generic [ref=e953]:
              - generic [ref=e954]: Infos marchés
              - generic [ref=e955]:
                - link "Analyse du marché" [ref=e957] [cursor=pointer]:
                  - /url: /fr-fr/analysis
                - link "Cotation des marchés" [ref=e959] [cursor=pointer]:
                  - /url: /fr-fr/about-us/how-our-markets-are-priced
        - link "Tarification" [ref=e962] [cursor=pointer]:
          - /url: /fr-fr/ways-to-trade/fees-and-charges/stocks
          - strong [ref=e963]: Tarification
        - generic [ref=e964]:
          - strong [ref=e966]: Infos
          - generic [ref=e967]:
            - generic [ref=e968]:
              - generic [ref=e969]: Qui nous sommes
              - generic [ref=e970]:
                - link "À propos" [ref=e972] [cursor=pointer]:
                  - /url: /fr-fr/about-us
                - link "Nos bureaux" [ref=e974] [cursor=pointer]:
                  - /url: /fr-fr/about-us/our-offices
                - link "Capital.com est-il sûr ?" [ref=e976] [cursor=pointer]:
                  - /url: /fr-fr/security-measures
                - link "Notre modèle économique" [ref=e978] [cursor=pointer]:
                  - /url: /fr-fr/about-us/how-capital-makes-money
            - generic [ref=e979]:
              - generic [ref=e980]: Travailler avec nous
              - link "Carrières" [ref=e983] [cursor=pointer]:
                - /url: /fr-fr/about-us/careers
            - generic [ref=e984]:
              - generic [ref=e985]: Obtenir du soutien
              - generic [ref=e986]:
                - link "Centre d’aide" [ref=e988] [cursor=pointer]:
                  - /url: /fr-fr/help
                - link "Vulnérabilité du client" [ref=e990] [cursor=pointer]:
                  - /url: /fr-fr/help/client-vulnerability
                - link "Nous contacter" [ref=e992] [cursor=pointer]:
                  - /url: /fr-fr/contact-us
                - link "Protection contre les arnaques" [ref=e994] [cursor=pointer]:
                  - /url: /fr-fr/help/scam-protection
            - generic [ref=e995]:
              - generic [ref=e996]: Documentation juridique
              - generic [ref=e997]:
                - link "Documents légaux" [ref=e999] [cursor=pointer]:
                  - /url: /fr-fr/terms-and-policies
                - link "Procédure de réclamation - Capital Com Group Ltd" [ref=e1001] [cursor=pointer]:
                  - /url: /fr-fr/terms-and-policies/complaints-procedure-cceu
                - link "Procédure de réclamation - Capital Com SV Investments Limited" [ref=e1003] [cursor=pointer]:
                  - /url: /fr-fr/terms-and-policies/complaints-procedure
                - 'link "Conformité et Juridique : trading de CFD" [ref=e1005] [cursor=pointer]':
                  - /url: /fr-fr/terms-and-policies/compliance-and-legals
    - generic [ref=e1007]:
      - paragraph [ref=e1008]:
        - text: "Capital Com SV Investments Limited:"
        - text: Les CFD sont des instruments complexes et comportent un risque élevé de perte d'argent rapide en raison de l'effet de levier.
        - generic [ref=e1009]:
          - generic [ref=e1010]:
            - strong [ref=e1011]: 73% des comptes d'investisseurs particuliers perdent de l'argent en tradant des CFD avec ce fournisseur
            - text: .
          - text: Vous devez vous demander si vous comprenez le fonctionnement des CFD et si vous pouvez vous permettre de prendre le risque élevé de perdre votre capital. Veuillez vous référer à notre
          - link "Déclaration de Divulgation des Risques" [ref=e1012] [cursor=pointer]:
            - /url: https://capital.com/risk-disclosure-policy
      - paragraph [ref=e1013]:
        - text: "Capital Com Group Ltd:"
        - text: Les CFD sont des instruments complexes et comportent un risque élevé de perte rapide d'argent en raison de l'effet de levier.
        - strong [ref=e1014]: Entre 74 et 89 % des comptes d'investisseurs particuliers perdent de l'argent en tradant des CFD.
        - text: Vous devriez considérer si vous comprenez comment les CFD fonctionnent et si vous pouvez vous permettre de prendre le risque élevé de perdre votre argent. Veuillez vous référer à notre
        - link "Déclaration de Divulgation des Risques" [ref=e1015] [cursor=pointer]:
          - /url: https://capital.com/risk-disclosure-policy-cceu
        - text: .
      - paragraph [ref=e1016]:
        - text: "Avertissement sur les risques : La valeur des actions et des ETF achetés via un compte-titres peut baisser et augmenter, ce qui signifie que vous pourriez récupérer moins que le montant initialement investi. Les performances passées ne préjugent pas des résultats futurs."
        - text: Les transactions sur instruments de gré à gré non livrables, tels que les options knock-out et les CFD, sont des produits financiers complexes qui présentent un risque élevé de perdre l'intégralité du capital investi. Ces produits ne conviennent pas à tous les investisseurs, car ils peuvent entraîner à la fois des gains et des pertes significatives. Avant de vous engager dans ce type de trading, vous devez examiner attentivement si vous comprenez le fonctionnement de ces instruments et si vous pouvez vous permettre de prendre le risque élevé de perdre votre argent.
        - text: Pour les clients professionnels, il existe un risque de perdre plus que le dépôt initial. Les informations présentes sur ce site sont de nature générale et ne tiennent pas compte de votre situation financière, de vos objectifs ou de vos besoins. Veuillez consulter nos documents juridiques et vous assurer de bien comprendre les risques avant de prendre toute décision de trading. Nous vous encourageons à utiliser les services de formation de notre société pour mieux comprendre les risques avant de vous engager dans des opérations de trading.
      - paragraph [ref=e1017]:
        - strong [ref=e1018]: Avertissement
        - text: ": capital.com est le seul nom de domaine officiel des deux sociétés susmentionnées, comme il peut être vérifié sur le site officiel de la CySEC (www.cysec.gov.cy). Toutes les pages web et services officiels de Capital.com, y compris les versions en langues locales (par exemple, capital.com/it-it/), sont hébergés sur capital.com ou ses sous-domaines (adresses web se terminant par \".capital.com\", par exemple, help.capital.com). Aucune des deux sociétés n'est associée à, ni responsable d'aucun autre domaine ou site web prétendant la représenter."
      - paragraph [ref=e1019]: "Capital Com SV Investments Limited est une société enregistrée en République de Chypre sous le numéro d'enregistrement HE 354252 et est agrée et régulée par la Cyprus Securities and Exchange Commission (Numéro de licence 319/17). Siège social : 66 Christaki Kranou, 7e étage, City Tower, 4042, Germasogeia, Limassol, Chypre."
      - paragraph [ref=e1020]: "Capital Com Group Ltd est une société enregistrée en République de Chypre sous le numéro d'enregistrement ΗΕ 446198 et est agrée et régulée par la Cyprus Securities and Exchange Commission (Numéro de licence 463/25). Siège social : 66 Christaki Kranou, 7e étage, City Tower, 4042, Germasogeia, Limassol, Chypre."
      - paragraph [ref=e1021]: Les informations sur ce site ne sont pas destinées aux résidents des États-Unis, du Canada et de la Belgique ou de tout autre pays en dehors de l’EEE, et ne sont pas destinées à être distribuées ou utilisées par toute personne dans un pays ou une juridiction où une telle distribution ou utilisation serait contraire à la législation ou à la réglementation locale.
    - generic [ref=e1022]:
      - paragraph [ref=e1023]: © 2026 Capital Com SV Investments Limited
      - generic [ref=e1024]:
        - link "Plan du site" [ref=e1025] [cursor=pointer]:
          - /url: /fr-fr/sitemap
        - link "Paramètres des cookies" [ref=e1026] [cursor=pointer]:
          - /url: ""
        - link "Réglementations" [ref=e1027] [cursor=pointer]:
          - /url: /fr-fr/terms-and-policies/regulations
        - link "Conditions générales et politiques" [ref=e1028] [cursor=pointer]:
          - /url: /fr-fr/terms-and-policies
        - link "Procédure de dépôt de plainte" [ref=e1029] [cursor=pointer]:
          - /url: /fr-fr/terms-and-policies/complaints-procedures
  - button [ref=e1030] [cursor=pointer]
  - alert [ref=e1032]: Négociation Bitcoin to US Dollar - BTC/USD CFD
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