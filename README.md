Rendu de GAMARRA Damien le 3/12/2026

pour démarrer : 
'cd festival/' 
'npm install && npm run dev'

Justification :

1. React, JavaScript, HTML, CSS, Vite, ces choix sont plutot simple, des technologies que je maitrise et qui est facile a modelé comme je le souhaite

2. Consultation des 12 artistes. Choix entre le samedi et le dimanche. Affichage des horaires, des styles et des scènes. Ajout et retrait des concerts de sa sélection. Consultation de sa sélection. Affichage du nombre de concerts sélectionnés. Adaptation de l'interface aux différentes tailles d'écran.

3. 
#Loi de Fitts :

Les boutons ont une hauteur minimale de 44 pixels afin d'être facilement accessibles sur téléphone. Les boutons Ajouter et Retirer sont placés directement à côté des informations du concert pour faciliter les interactions.

Cela permet à l'utilisateur de sélectionner rapidement un concert sans avoir besoin d'être très précis lorsqu'il appuie sur un bouton.

#Loi de Hick :

L'application propose seulement deux choix principaux dans la navigation : Programme et Ma sélection.

Le choix de la journée est également limité à deux boutons : Samedi et Dimanche. Cela évite de proposer trop d'options et permet à l'utilisateur de prendre une décision rapidement.

#Loi de Miller :

Chaque concert présente uniquement les informations nécessaires : le nom de l'artiste, le style musical, l'horaire, la scène et la journée.

Les concerts sont également séparés par journée afin de ne pas afficher les 12 artistes en même temps dans le programme.

Cela permet de limiter la quantité d'informations à lire et de faciliter la compréhension.

#Lois de Gestalt :

Les informations de chaque concert sont regroupées dans une même carte. Un espace sépare les différents concerts et une ligne distingue les horaires des autres informations.

Ce regroupement permet de comprendre rapidement quelles informations appartiennent à chaque artiste.

Les cartes utilisent également la même organisation pour conserver une cohérence dans l'ensemble de l'application.

#Loi de Jakob :

L'application reprend des éléments que les utilisateurs connaissent déjà, comme une navigation en haut de page, des boutons de sélection et une liste de cartes.

Les boutons Ajouter et Retirer utilisent des termes simples et familiers. Le bouton actif permet également de savoir quelle page ou quelle journée est affichée.

L'utilisateur peut donc comprendre le fonctionnement de l'application sans avoir besoin d'explications.

4. Pour le choix graphique, je suis partie sur des couleurs violette, des boutons assez gros et visible facilement meme sous soleil, des cases simple, compréhensible. J'ai volontairement évité les animations, les effets visuels complexes et les bordures arrondies afin de garder une interface sobre et facile à utiliser.