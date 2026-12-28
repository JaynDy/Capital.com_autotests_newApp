# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: cta/generated.cta.spec.js >> commodities page | tradingInstrument | tradedBtn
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
  - text: Les CFD sont des instruments complexes et présentent un risque élevé de perte rapide en raison de l\'effet de levier.
  - strong: 80.96 % des comptes d’investisseurs particuliers perdent de l’argent en tradant des CFD avec ce fournisseur.
  - text: Vous devez vous demander si vous comprenez le fonctionnement des CFD et si vous pouvez vous permettre de prendre le risque élevé de perdre votre argent.
  - link "Capital.com":
    - /url: /fr-int
    - img
  - navigation:
    - button "Trading":
      - button "Trading"
    - button "Marchés":
      - button "Marchés"
    - link "Tarification":
      - /url: /fr-int/ways-to-trade/fees-and-charges
    - button "À propos de nous":
      - button "À propos de nous"
  - button "fr"
  - button "Se connecter"
  - button "Ouvrir un compte"
- paragraph:
  - link "Accueil":
    - /url: /fr-int
  - text: •
  - link "Les marchés":
    - /url: /fr-int/markets
  - text: •
  - link "Matières premières":
    - /url: /fr-int/markets/commodities
  - text: •Gold Spot
- heading "Négociation Gold Spot CFD" [level=1]
- button "Ajouter aux favoris"
- strong: "3595.33"
- text: "-1.14%"
- link:
  - /url: ""
- button "1 m"
- button "5 m"
- button "15 m"
- button "30 m"
- button "1h"
- button "4h"
- button "1j"
- button "1s"
- img "Gold"
- button "Voir le graphique détaillé"
- link "Vendre 3595.33":
  - /url: /instrument?id=27045129890124996
- link "Acheter 3595.83":
  - /url: /instrument?id=27045129890124996
- text: "0.50 Bas: 3585.64 Élevé: 3660.08"
- table
- text: "Vendeurs: 26.72% Acheteurs: 73.28%"
- button "Heures de Trading du Marché (UTC)":
  - paragraph: Heures de Trading du Marché (UTC)
  - strong: Ouvrir maintenant
- strong: . Les cours des actions sont donnés à titre indicatif et peuvent différer des prix du marché en direct.
- button "Résumé"
- button "Données historiques"
- strong: Conditions de trading
- table:
  - rowgroup:
    - 'row "Type Ce marché financier est disponible pour le trading de CFD. En savoir plus sur : CFD CFD"':
      - 'cell "Type Ce marché financier est disponible pour le trading de CFD. En savoir plus sur : CFD CFD"':
        - text: "Type Ce marché financier est disponible pour le trading de CFD. En savoir plus sur :"
        - link "CFD":
          - /url: /fr-int/ways-to-trade/cfd-trading
        - text: CFD
    - row "Écart 0.5":
      - cell "Écart"
      - cell "0.5"
    - row "Frais de session nocturne pour une position longue Frais de session nocturne pour une position longue Marge. Votre investissement $1,000.00 Ajustement des fonds de overnight Frais sur la valeur totale de la position -0.01613 % (-$16.13) Taille de la position avec effet de levier ~$100,000.00 Valeur nominale avec effet de levier ~$99,000.00 Vers la plateforme -0.01613%":
      - cell "Frais de session nocturne pour une position longue Frais de session nocturne pour une position longue Marge. Votre investissement $1,000.00 Ajustement des fonds de overnight Frais sur la valeur totale de la position -0.01613 % (-$16.13) Taille de la position avec effet de levier ~$100,000.00 Valeur nominale avec effet de levier ~$99,000.00 Vers la plateforme":
        - text: Frais de session nocturne pour une position longue
        - strong: Frais de session nocturne pour une position longue
        - table
        - separator
        - table:
          - rowgroup:
            - row "Marge. Votre investissement $1,000.00":
              - cell "Marge. Votre investissement"
              - cell "$1,000.00"
            - row "Ajustement des fonds de overnight Frais sur la valeur totale de la position -0.01613 % (-$16.13)":
              - cell "Ajustement des fonds de overnight Frais sur la valeur totale de la position"
              - cell "-0.01613 % (-$16.13)"
        - paragraph:
          - strong: Taille de la position avec effet de levier ~$100,000.00
        - paragraph:
          - strong: Valeur nominale avec effet de levier ~$99,000.00
        - separator
        - link "Vers la plateforme":
          - /url: ""
      - cell "-0.01613%"
    - row "Frais de session nocturne pour une position courte Frais de session nocturne pour une position courte Marge. Votre investissement $1,000.00 Ajustement des fonds de overnight Frais sur la valeur totale de la position 0.00791 % ($7.91) Taille de la position avec effet de levier ~$100,000.00 Valeur nominale avec effet de levier ~$99,000.00 Vers la plateforme 0.00791%":
      - cell "Frais de session nocturne pour une position courte Frais de session nocturne pour une position courte Marge. Votre investissement $1,000.00 Ajustement des fonds de overnight Frais sur la valeur totale de la position 0.00791 % ($7.91) Taille de la position avec effet de levier ~$100,000.00 Valeur nominale avec effet de levier ~$99,000.00 Vers la plateforme":
        - text: Frais de session nocturne pour une position courte
        - strong: Frais de session nocturne pour une position courte
        - table
        - separator
        - table:
          - rowgroup:
            - row "Marge. Votre investissement $1,000.00":
              - cell "Marge. Votre investissement"
              - cell "$1,000.00"
            - row "Ajustement des fonds de overnight Frais sur la valeur totale de la position 0.00791 % ($7.91)":
              - cell "Ajustement des fonds de overnight Frais sur la valeur totale de la position"
              - cell "0.00791 % ($7.91)"
        - paragraph:
          - strong: Taille de la position avec effet de levier ~$100,000.00
        - paragraph:
          - strong: Valeur nominale avec effet de levier ~$99,000.00
        - separator
        - link "Vers la plateforme":
          - /url: ""
      - cell "0.00791%"
    - row "Horaires des frais de session nocturne 22:00 (UTC)":
      - cell "Horaires des frais de session nocturne"
      - cell "22:00 (UTC)"
    - row "Devise USD":
      - cell "Devise"
      - cell "USD"
    - row "Quantité minimale négociée 0.01":
      - cell "Quantité minimale négociée"
      - cell "0.01"
    - row "Marge 1.00%":
      - cell "Marge"
      - cell "1.00%"
    - row "Bourse":
      - cell "Bourse"
      - cell
    - row "Commission sur trade1 0%":
      - cell "Commission sur trade1":
        - text: Commission sur trade
        - superscript: "1"
      - cell "0%"
    - row "Prime de stop garanti Des frais de stop-loss garanti (SLG) ne sont facturés que si le SLG est déclenché. Veuillez consulter la section 'Tarifs et Frais de notre site web pour plus de détails. 0.03%":
      - cell "Prime de stop garanti Des frais de stop-loss garanti (SLG) ne sont facturés que si le SLG est déclenché. Veuillez consulter la section 'Tarifs et Frais de notre site web pour plus de détails.":
        - text: Prime de stop garanti Des frais de stop-loss garanti (SLG) ne sont facturés que si le SLG est déclenché. Veuillez consulter la section
        - link "'Tarifs et Frais":
          - /url: /fr-int/ways-to-trade/fees-and-charges
        - text: de notre site web pour plus de détails.
      - cell "0.03%"
- paragraph:
  - superscript: "1"
  - text: Notre rémunération pour l’exécution de votre trade correspond au spread, soit la différence entre le prix d’achat et le prix de vente. Veuillez consulter la section
  - link "Frais et Commissions":
    - /url: https://capital.com/fr-int/ways-to-trade/fees-and-charges
  - text: sur notre site internet pour plus d’informations
- main:
  - heading "Négociation Gold Spot" [level=2]
  - heading "Derniers articles sur les matières premières" [level=2]
  - link "Barres de cuivre":
    - /url: /fr-int/analysis/copper-price-prediction
    - img "Barres de cuivre"
  - 'link "Prévisions du prix du cuivre : perspectives tierces"':
    - /url: /fr-int/analysis/copper-price-prediction
  - text: Les prix du cuivre sont revenus au centre de l'attention début 2026 après une période de forte volatilité, les mouvements récents plaçant le métal près de niveaux jamais atteints auparavant sur les principales bourses. 09:53, 15 Janvier 2026
  - link "Prévisions sur le prix de l’aluminium":
    - /url: /fr-int/analysis/aluminium-price-forecast
    - img "Prévisions sur le prix de l’aluminium"
  - 'link "Prévisions sur le prix de l’aluminium : que se passera-t-il après les sommets atteints en 10 ans ?"':
    - /url: /fr-int/analysis/aluminium-price-forecast
  - text: La forte demande et les contraintes de l’offre en Chine continueront-elles à faire grimper les prix de l’aluminium ? 11:01, 2 Décembre 2021
  - strong
  - text: Reuters News 14:49 (UTC), 24 Décembre 2026
  - link "La LBMA rétablit l'accès à son portail de données sur les métaux précieux à l'issue d'une enquête":
    - /url: /fr-int/news/la-lbma-retablit-l-acces-a-son-portail-de-donnees-sur
    - strong: La LBMA rétablit l'accès à son portail de données sur les métaux précieux à l'issue d'une enquête
  - text: Reuters News 13:16 (UTC), 24 Décembre 2026
  - link "MARCHÉS MONDI AUX-Les marchés boursiers profitent d'un coup de pouce de Noël grâce à la trêve commerciale entre les États-Unis et la Chine et à la fermeté du dollar":
    - /url: /fr-int/news/marches-mondi-aux-les-marches-boursiers-profitent-d-un-coup-de-pouce
    - strong: MARCHÉS MONDI AUX-Les marchés boursiers profitent d'un coup de pouce de Noël grâce à la trêve commerciale entre les États-Unis et la Chine et à la fermeté du dollar
  - text: Reuters News 08:56 (UTC), 24 Décembre 2026
  - link "MARCHÉS MONDI AUX-La trêve commerciale entre les États-Unis et la Chine donne un coup de pouce aux actions à l'approche de Noël":
    - /url: /fr-int/news/marches-mondi-aux-la-treve-commerciale-entre-les-etats-unis-et-la
    - strong: MARCHÉS MONDI AUX-La trêve commerciale entre les États-Unis et la Chine donne un coup de pouce aux actions à l'approche de Noël
  - text: Reuters News 06:35 (UTC), 24 Décembre 2026
  - link "MARCHÉS MONDI AUX-La trêve commerciale entre les États-Unis et la Chine donne un coup de pouce aux actions à l'approche de Noël":
    - /url: /fr-int/news/marches-mondi-aux-la-treve-commerciale-entre-les-etats-unis-et-la
    - strong: MARCHÉS MONDI AUX-La trêve commerciale entre les États-Unis et la Chine donne un coup de pouce aux actions à l'approche de Noël
  - text: Reuters News 04:35 (UTC), 24 Décembre 2026
  - link "MARCHÉS MONDI AUX-La trêve commerciale entre les États-Unis et la Chine donne un coup de pouce aux actions à l'approche de Noël":
    - /url: /fr-int/news/marches-mondi-aux-la-treve-commerciale-entre-les-etats-unis-et-la
    - strong: MARCHÉS MONDI AUX-La trêve commerciale entre les États-Unis et la Chine donne un coup de pouce aux actions à l'approche de Noël
  - text: Reuters News 04:25 (UTC), 24 Décembre 2026
  - link "MARCHÉS MONDI AUX-La trêve commerciale entre les États-Unis et la Chine donne un coup de pouce de Noël aux actions":
    - /url: /fr-int/news/marches-mondi-aux-la-treve-commerciale-entre-les-etats-unis-et-la
    - strong: MARCHÉS MONDI AUX-La trêve commerciale entre les États-Unis et la Chine donne un coup de pouce de Noël aux actions
  - text: Reuters News 01:53 (UTC), 24 Décembre 2026
  - link "MARCHÉS MONDI AUX-La trêve commerciale entre les États-Unis et la Chine donne un coup de pouce aux marchés boursiers à l'approche de Noël":
    - /url: /fr-int/news/marches-mondi-aux-la-treve-commerciale-entre-les-etats-unis-et-la
    - strong: MARCHÉS MONDI AUX-La trêve commerciale entre les États-Unis et la Chine donne un coup de pouce aux marchés boursiers à l'approche de Noël
  - text: Reuters News 01:52 (UTC), 24 Décembre 2026
  - link "MARCHÉS MONDI AUX-La trêve commerciale entre les États-Unis et la Chine donne un coup de pouce aux actions à l'approche de Noël":
    - /url: /fr-int/news/marches-mondi-aux-la-treve-commerciale-entre-les-etats-unis-et-la
    - strong: MARCHÉS MONDI AUX-La trêve commerciale entre les États-Unis et la Chine donne un coup de pouce aux actions à l'approche de Noël
  - text: Reuters News 15:07 (UTC), 23 Décembre 2026
  - link "MARCHÉS MONDI AUX-Wall Street et le dollar en hausse après le rapport sur l'inflation aux États-Unis, alors que les doutes sur l'IA persistent":
    - /url: /fr-int/news/marches-mondi-aux-wall-street-et-le-dollar-en-hausse-apres
    - strong: MARCHÉS MONDI AUX-Wall Street et le dollar en hausse après le rapport sur l'inflation aux États-Unis, alors que les doutes sur l'IA persistent
  - text: Reuters News 12:39 (UTC), 23 Décembre 2026
  - link "MARCHÉS MONDI AUX-Les Bourses mondiales progressent avant les chiffres de l'inflation aux États-Unis, tandis que les doutes sur l'IA persistent":
    - /url: /fr-int/news/marches-mondi-aux-les-bourses-mondiales-progressent-avant-les-chiffres-de
    - strong: MARCHÉS MONDI AUX-Les Bourses mondiales progressent avant les chiffres de l'inflation aux États-Unis, tandis que les doutes sur l'IA persistent
- complementary
- heading "Avis et évaluations des utilisateurs" [level=2]
- text: Consultez les commentaires de nos clients, quel que soit leur niveau d'expérience.
- region:
  - group "1 of 13":
    - link "2025-07-02 a**************** Très bonne app s'agissant du Trading , c'est app est fiable et meme conseillé par les tradeur eux meme":
      - /url: https://www.tradingview.com/broker/Capitalcom/
      - text: 2025-07-02
      - strong: a****************
      - paragraph: Très bonne app s'agissant du Trading , c'est app est fiable et meme conseillé par les tradeur eux meme
  - group "2 of 13":
    - link "2025-06-29 b********* Une bonne plateforme, répond à toutes mes exigences, une seule demande lors du retrait d'argent d'un compte de trading, j'aimerais le recevoir sur une carte bancaire plus rapidement, mais dans l'ensemble je suis satisfait.":
      - /url: https://www.tradingview.com/broker/Capitalcom/
      - text: 2025-06-29
      - strong: b*********
      - paragraph: Une bonne plateforme, répond à toutes mes exigences, une seule demande lors du retrait d'argent d'un compte de trading, j'aimerais le recevoir sur une carte bancaire plus rapidement, mais dans l'ensemble je suis satisfait.
  - group "3 of 13":
    - link "2025-06-26 G***** En bourse depuis plus de 20 ans et perdu une fortune. Ici chez Capital, je ressens que je pourrai récupérer une partie grâce à l' outil qui me plaît, et l' accueil vraiment bien Les \"robots\" sont super accueillants et nous placent dans une position d' un avenir sympathique possible.":
      - /url: https://capitalcom.onelink.me/700515151?af_web_dp=https%3A%2F%2Fplay.google.com%2Fstore%2Fapps%2Fdetails%3Fid%3Dcom.capital.trading&cp_device_id=2aebbd42-a02e-43c1-a666-f81feed0d35f&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
      - text: 2025-06-26
      - strong: G*****
      - paragraph: En bourse depuis plus de 20 ans et perdu une fortune. Ici chez Capital, je ressens que je pourrai récupérer une partie grâce à l' outil qui me plaît, et l' accueil vraiment bien Les "robots" sont super accueillants et nous placent dans une position d' un avenir sympathique possible.
  - group "4 of 13":
    - 'link "2025-06-26 t*********** Trop bien pour les débutants qui veulent se lancer dans le trading. Les spread son raisonnable et la plate-forme et facile d''accès et d''utilisation. Merci à capital.com pour tout ce qu''il a mis en place pour les débutants. Ex: cours de trading Merci infiniment."':
      - /url: https://www.tradingview.com/broker/Capitalcom/
      - text: 2025-06-26
      - strong: t***********
      - paragraph: "Trop bien pour les débutants qui veulent se lancer dans le trading. Les spread son raisonnable et la plate-forme et facile d'accès et d'utilisation. Merci à capital.com pour tout ce qu'il a mis en place pour les débutants. Ex: cours de trading Merci infiniment."
  - button "Go to last slide"
  - button "Next slide"
- paragraph: Affichage de nos avis 4 et 5 étoiles. Les détails spécifiques des utilisateurs ont été intentionnellement anonymisés pour protéger leur vie privée conformément aux exigences du RGPD.
- link "4.5":
  - /url: https://www.tradingview.com/broker/Capitalcom/
  - strong: "4.5"
- link "Notes et Avis 4.7":
  - /url: https://capitalcom.onelink.me/700515151?cp_device_id=2aebbd42-a02e-43c1-a666-f81feed0d35f&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
  - strong: Notes et Avis
  - strong: "4.7"
- link "Notes et Avis 4.6":
  - /url: https://capitalcom.onelink.me/700515151?af_web_dp=https%3A%2F%2Fplay.google.com%2Fstore%2Fapps%2Fdetails%3Fid%3Dcom.capital.trading&cp_device_id=2aebbd42-a02e-43c1-a666-f81feed0d35f&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
  - strong: Notes et Avis
  - strong: "4.6"
- link "4.6":
  - /url: https://www.trustpilot.com/review/capital.com
  - strong: "4.6"
- heading "Trois étapes pour commencer" [level=2]
- button "1. Créez votre compte (sous réserve d'éligibilité)"
- text: 1. Créez votre compte (sous réserve d'éligibilité) 2. Déposez à votre convenance 3. Commencez quand vous êtes prêt
- contentinfo:
  - link "Capital.com":
    - /url: /fr-int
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
    - /url: https://capitalcom.onelink.me/700515151?cp_device_id=2aebbd42-a02e-43c1-a666-f81feed0d35f&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
  - link "Google Play":
    - /url: https://capitalcom.onelink.me/700515151?af_web_dp=https%3A%2F%2Fplay.google.com%2Fstore%2Fapps%2Fdetails%3Fid%3Dcom.capital.trading&cp_device_id=2aebbd42-a02e-43c1-a666-f81feed0d35f&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
  - link "AppGallery":
    - /url: https://capitalcom.onelink.me/dooT/?cp_device_id=2aebbd42-a02e-43c1-a666-f81feed0d35f&af_js_web=true&af_ss_ver=2_9_0&pid=organic_web&af_ss_ui=true
  - text: "Pays / Région:"
  - button "Côte d'Ivoire"
  - text: "• Langue:"
  - button "French"
  - text: "Vous pouvez également nous contacter :"
  - link "+442080899989":
    - /url: tel:+442080899989
    - strong: "+442080899989"
    - strong
  - text: •
  - link "support@capital.com":
    - /url: mailto:support@capital.com
    - strong: support@capital.com
  - strong: Trading
  - text: Trading
  - link "Trader des CFD":
    - /url: /fr-int/ways-to-trade/cfd-trading
  - link "Calculateur CFD":
    - /url: /fr-int/ways-to-trade/cfd-trading/cfd-calculator
  - link "Obtenir un compte démo":
    - /url: /fr-int/trading-platforms/demo-account
  - link "Obtenir un compte pro":
    - /url: /fr-int/professional
  - link "Remises":
    - /url: /fr-int/ways-to-trade/rebates
  - text: Plateformes
  - link "Plateforme web":
    - /url: /fr-int/trading-platforms/web-platform
  - link "Application mobile":
    - /url: /fr-int/trading-platforms/mobile-apps
  - text: Intégrations
  - link "TradingView":
    - /url: /fr-int/trading-platforms/trading-view
  - link "MT4":
    - /url: /fr-int/trading-platforms/mt4
  - link "Intégration de l'IA":
    - /url: /fr-int/trading-platforms/ai-integration
  - text: Apprendre
  - link "Stratégies de trading":
    - /url: /fr-int/learn/trading-strategies
  - link "Analyse technique":
    - /url: /fr-int/learn/technical-analysis
  - link "La psychologie du trading":
    - /url: /fr-int/learn/trading-psychology
  - link "Apprendre":
    - /url: /fr-int/learn
  - link "Guides des marchés":
    - /url: /fr-int/learn/market-guides
  - link "Trading d’IPO":
    - /url: /fr-int/learn/ipo
  - strong: Marchés
  - text: Nos marchés
  - link "Les marchés":
    - /url: /fr-int/markets
  - link "Actions":
    - /url: /fr-int/markets/shares
  - link "Forex":
    - /url: /fr-int/markets/forex
  - link "Indices":
    - /url: /fr-int/markets/indices
  - link "Matières premières":
    - /url: /fr-int/markets/commodities
  - link "Cryptomonnaies":
    - /url: /fr-int/markets/cryptocurrencies
  - link "Obligations":
    - /url: /fr-int/markets/bonds
  - link "Taux d’intérêt":
    - /url: /fr-int/markets/interest-rates
  - text: Infos marchés
  - link "Analyse du marché":
    - /url: /fr-int/analysis
  - link "Tarification":
    - /url: /fr-int/ways-to-trade/fees-and-charges
    - strong: Tarification
  - strong: À propos de nous
  - text: Qui nous sommes
  - link "À propos":
    - /url: /fr-int/about-us
  - link "Nos bureaux":
    - /url: /fr-int/about-us/our-offices
  - link "Capital.com est-il sûr ?":
    - /url: /fr-int/security-measures
  - link "Notre modèle économique":
    - /url: /fr-int/about-us/how-capital-makes-money
  - text: Travailler avec nous
  - link "Programmes de partenariat":
    - /url: /fr-int/partnerships
  - link "Parrainez un ami":
    - /url: /fr-int/refer-a-friend
  - text: Aide
  - link "Centre d’aide":
    - /url: /fr-int/help
  - link "Vulnérabilité du client":
    - /url: /fr-int/help/client-vulnerability
  - link "Nous contacter":
    - /url: /fr-int/contact-us
  - text: Mentions légales
  - link "Conditions et politiques":
    - /url: /fr-int/terms-and-policies
  - link "Réclamations":
    - /url: /fr-int/help/complaints
  - paragraph:
    - text: Les CFD sont des instruments complexes et présentent un risque élevé de perte rapide en raison de l\'effet de levier.
    - strong: 80.96 % des comptes d’investisseurs particuliers perdent de l’argent en tradant des CFD avec ce fournisseur.
    - text: Vous devez vous demander si vous comprenez le fonctionnement des CFD et si vous pouvez vous permettre de prendre le risque élevé de perdre votre argent.
  - paragraph
  - paragraph: "Capital Com Online Investments Ltd est une société à responsabilité limitée portant le numéro d\\'enregistrement 209236B. Capital Com Online Investments Ltd est une société enregistrée dans le Commonwealth des Bahamas et autorisée par la Commission des valeurs mobilières des Bahamas sous le numéro de licence SIA-F245. Le bureau enregistré de la société se situe au #3 Bayside Executive Park, Blake Road et West Bay Street, P. O. Box CB 13012, Nassau, Bahamas."
  - paragraph: © 2026 Capital Com Online Investments Ltd
  - link "Plan du site":
    - /url: /fr-int/sitemap
  - link "Paramètres des cookies":
    - /url: ""
  - link:
    - /url: /fr-int
  - link "Conditions Générales et Politiques":
    - /url: /fr-int/terms-and-policies
  - link "Procédure de réclamations (SCB)":
    - /url: /fr-int/help/complaints
- button
- alert: Négociation Gold Spot CFD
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