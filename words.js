// Banque de paires de mots par catégorie : une ligne = "mot A ; mot B".
// Au lancement d'une manche, l'un des deux est tiré au hasard pour les civils,
// l'autre pour les imposteurs.

const RAW = `
# 🍕 Nourriture
Pizza ; Tarte flambée
Croissant ; Pain au chocolat
Baguette ; Pain de mie
Fromage ; Beurre
Camembert ; Brie
Raclette ; Fondue
Crêpe ; Gaufre
Hamburger ; Sandwich
Frites ; Chips
Pâtes ; Riz
Spaghetti ; Tagliatelles
Lasagnes ; Gratin
Sushi ; Maki
Kebab ; Tacos
Hot-dog ; Croque-monsieur
Quiche ; Tarte salée
Omelette ; Œuf au plat
Soupe ; Velouté
Salade ; Taboulé
Couscous ; Paella
Ratatouille ; Tian
Steak ; Côtelette
Poulet ; Dinde
Saucisson ; Jambon
Chorizo ; Salami
Pâté ; Rillettes
Foie gras ; Terrine
Huître ; Moule
Crevette ; Langoustine
Saumon ; Truite
Thon ; Sardine
Homard ; Crabe
Escargot ; Grenouille
Ketchup ; Mayonnaise
Moutarde ; Wasabi
Sel ; Poivre
Sucre ; Miel
Confiture ; Pâte à tartiner
Nutella ; Caramel
Chocolat noir ; Chocolat au lait
Bonbon ; Sucette
Chewing-gum ; Bonbon à la menthe
Glace ; Sorbet
Gâteau ; Tarte
Éclair ; Religieuse
Macaron ; Meringue
Cookie ; Brownie
Muffin ; Cupcake
Donut ; Beignet
Tiramisu ; Panna cotta
Crème brûlée ; Flan
Mousse au chocolat ; Fondant au chocolat
Pancake ; Crêpe
Céréales ; Muesli
Yaourt ; Fromage blanc
Popcorn ; Barbe à papa
Galette des rois ; Bûche de Noël
Pain d'épices ; Spéculoos
Madeleine ; Financier
Brioche ; Pain au lait
Chouquette ; Profiterole
Kinder ; Twix
Mars ; Snickers
Biscotte ; Pain grillé
Cornichon ; Olive
Noix ; Noisette
Amande ; Pistache
Cacahuète ; Noix de cajou

# 🍎 Fruits & légumes
Pomme ; Poire
Orange ; Mandarine
Citron ; Citron vert
Banane ; Plantain
Fraise ; Framboise
Cerise ; Groseille
Myrtille ; Mûre
Pêche ; Abricot
Prune ; Mirabelle
Raisin ; Groseille à maquereau
Melon ; Pastèque
Ananas ; Mangue
Kiwi ; Fruit de la passion
Noix de coco ; Datte
Figue ; Grenade
Avocat ; Concombre
Tomate ; Poivron
Carotte ; Navet
Pomme de terre ; Patate douce
Courgette ; Aubergine
Brocoli ; Chou-fleur
Épinard ; Salade verte
Haricot vert ; Petit pois
Oignon ; Échalote
Ail ; Gingembre
Champignon ; Truffe
Potiron ; Courge
Maïs ; Blé
Radis ; Betterave
Poireau ; Céleri
Artichaut ; Asperge
Persil ; Coriandre
Basilic ; Menthe
Lentille ; Pois chiche

# 🥤 Boissons
Café ; Thé
Expresso ; Cappuccino
Chocolat chaud ; Lait
Eau plate ; Eau gazeuse
Coca ; Pepsi
Limonade ; Sirop
Jus d'orange ; Jus de pomme
Smoothie ; Milkshake
Bière ; Cidre
Vin rouge ; Vin blanc
Champagne ; Prosecco
Rosé ; Sangria
Whisky ; Rhum
Vodka ; Gin
Pastis ; Ricard
Mojito ; Caïpirinha
Cocktail ; Punch
Red Bull ; Monster
Tisane ; Infusion

# 🐶 Animaux
Chien ; Loup
Chat ; Tigre
Lion ; Tigre
Guépard ; Léopard
Cheval ; Âne
Zèbre ; Girafe
Vache ; Taureau
Mouton ; Chèvre
Cochon ; Sanglier
Poule ; Canard
Coq ; Dindon
Lapin ; Lièvre
Souris ; Rat
Hamster ; Cochon d'Inde
Écureuil ; Tamia
Renard ; Loup
Ours ; Panda
Ours polaire ; Pingouin
Pingouin ; Manchot
Aigle ; Faucon
Hibou ; Chouette
Corbeau ; Pie
Pigeon ; Colombe
Perroquet ; Toucan
Flamant rose ; Cigogne
Cygne ; Oie
Dauphin ; Requin
Baleine ; Orque
Phoque ; Otarie
Pieuvre ; Calamar
Méduse ; Étoile de mer
Tortue ; Escargot
Crocodile ; Alligator
Serpent ; Lézard
Grenouille ; Crapaud
Abeille ; Guêpe
Fourmi ; Termite
Papillon ; Libellule
Mouche ; Moustique
Araignée ; Scorpion
Coccinelle ; Scarabée
Chenille ; Ver de terre
Singe ; Gorille
Chimpanzé ; Orang-outan
Éléphant ; Rhinocéros
Hippopotame ; Rhinocéros
Kangourou ; Koala
Chameau ; Dromadaire
Lama ; Alpaga
Cerf ; Élan
Biche ; Chevreuil
Hérisson ; Porc-épic
Taupe ; Blaireau
Chauve-souris ; Vampire
Poisson rouge ; Carpe
Dinosaure ; Dragon
Licorne ; Pégase

# 🏠 Maison & objets
Canapé ; Fauteuil
Chaise ; Tabouret
Table ; Bureau
Lit ; Hamac
Oreiller ; Coussin
Couette ; Couverture
Armoire ; Commode
Étagère ; Bibliothèque
Lampe ; Bougie
Miroir ; Fenêtre
Porte ; Portail
Clé ; Cadenas
Rideau ; Store
Tapis ; Paillasson
Frigo ; Congélateur
Four ; Micro-ondes
Grille-pain ; Bouilloire
Cafetière ; Théière
Lave-linge ; Lave-vaisselle
Aspirateur ; Balai
Serpillière ; Éponge
Fourchette ; Couteau
Cuillère ; Louche
Assiette ; Bol
Verre ; Tasse
Casserole ; Poêle
Bouteille ; Gourde
Brosse à dents ; Dentifrice
Shampoing ; Gel douche
Savon ; Gel hydroalcoolique
Serviette ; Peignoir
Douche ; Baignoire
Lavabo ; Évier
Toilettes ; Bidet
Radiateur ; Cheminée
Ventilateur ; Climatiseur
Parapluie ; Imperméable
Valise ; Sac à dos
Sac à main ; Pochette
Portefeuille ; Porte-monnaie
Montre ; Bracelet
Lunettes ; Lunettes de soleil
Bague ; Collier
Boucles d'oreilles ; Piercing
Ciseaux ; Cutter
Marteau ; Tournevis
Clou ; Vis
Scotch ; Colle
Stylo ; Crayon
Feutre ; Surligneur
Gomme ; Correcteur
Règle ; Équerre
Cahier ; Classeur
Livre ; Magazine
Journal ; Magazine
Carte postale ; Lettre
Enveloppe ; Colis
Calendrier ; Agenda
Réveil ; Horloge
Ballon ; Balle
Poupée ; Peluche
Puzzle ; Lego
Bougie ; Lampe torche
Briquet ; Allumette
Cendrier ; Poubelle
Échelle ; Escabeau
Tondeuse ; Taille-haie
Arrosoir ; Tuyau d'arrosage
Pelle ; Râteau
Brouette ; Chariot
Boîte aux lettres ; Interphone
Sonnette ; Klaxon

# 👕 Vêtements
T-shirt ; Chemise
Pull ; Sweat
Veste ; Manteau
Blouson ; Doudoune
Jean ; Pantalon
Short ; Bermuda
Jupe ; Robe
Chaussettes ; Collants
Baskets ; Chaussures de ville
Bottes ; Bottines
Sandales ; Tongs
Chaussons ; Pantoufles
Casquette ; Bonnet
Chapeau ; Béret
Écharpe ; Foulard
Gants ; Moufles
Cravate ; Nœud papillon
Ceinture ; Bretelles
Pyjama ; Robe de chambre
Maillot de bain ; Bikini
Costume ; Smoking
Tablier ; Blouse
Uniforme ; Déguisement
Kimono ; Kilt

# 🩺 Corps & santé
Main ; Pied
Doigt ; Orteil
Bras ; Jambe
Genou ; Coude
Œil ; Oreille
Nez ; Bouche
Dent ; Langue
Cheveux ; Poils
Barbe ; Moustache
Cœur ; Poumon
Cerveau ; Crâne
Os ; Muscle
Sang ; Larme
Rhume ; Grippe
Fièvre ; Toux
Médecin ; Infirmier
Hôpital ; Clinique
Pharmacie ; Infirmerie
Pansement ; Plâtre
Seringue ; Vaccin
Pilule ; Sirop pour la toux
Dentiste ; Orthodontiste
Ambulance ; Camion de pompiers
Béquilles ; Fauteuil roulant

# 👷 Métiers
Policier ; Gendarme
Pompier ; Secouriste
Boulanger ; Pâtissier
Boucher ; Charcutier
Cuisinier ; Serveur
Professeur ; Instituteur
Avocat ; Juge
Architecte ; Ingénieur
Pilote ; Hôtesse de l'air
Astronaute ; Pilote de chasse
Plombier ; Électricien
Maçon ; Charpentier
Coiffeur ; Barbier
Facteur ; Livreur
Chauffeur de taxi ; Chauffeur de bus
Agriculteur ; Éleveur
Vétérinaire ; Médecin
Journaliste ; Écrivain
Acteur ; Chanteur
Photographe ; Caméraman
Peintre ; Sculpteur
Danseur ; Gymnaste
Magicien ; Clown
Banquier ; Comptable
Caissier ; Vendeur
Pharmacien ; Chimiste
Scientifique ; Inventeur
Détective ; Espion
Soldat ; Gardien
Pirate ; Corsaire
Chevalier ; Mousquetaire
Roi ; Empereur
Reine ; Princesse
Prince ; Duc
Président ; Premier ministre
Maire ; Député
Youtubeur ; Streamer
Influenceur ; Mannequin
DJ ; Rappeur
Développeur ; Hacker
Jardinier ; Paysagiste
Pêcheur ; Marin
Capitaine ; Amiral
Mécanicien ; Garagiste
Fleuriste ; Jardinier
Chirurgien ; Anesthésiste
Psychologue ; Psychiatre
Nounou ; Baby-sitter

# 📍 Lieux
Plage ; Piscine
Montagne ; Colline
Forêt ; Jungle
Désert ; Savane
Lac ; Étang
Rivière ; Fleuve
Mer ; Océan
Île ; Presqu'île
Grotte ; Tunnel
Volcan ; Geyser
Cascade ; Fontaine
Ville ; Village
Rue ; Avenue
Parc ; Jardin
Zoo ; Aquarium
Musée ; Galerie d'art
Cinéma ; Théâtre
Bibliothèque ; Librairie
École ; Collège
Lycée ; Université
Supermarché ; Épicerie
Boulangerie ; Pâtisserie
Restaurant ; Café
Bar ; Boîte de nuit
Hôtel ; Auberge
Camping ; Gîte
Gare ; Aéroport
Port ; Marina
Église ; Cathédrale
Château ; Palais
Prison ; Commissariat
Mairie ; Préfecture
Banque ; Poste
Stade ; Gymnase
Salle de sport ; Piscine
Parc d'attractions ; Fête foraine
Cirque ; Cabaret
Ferme ; Ranch
Usine ; Entrepôt
Bureau ; Open space
Cuisine ; Salle à manger
Chambre ; Salon
Grenier ; Cave
Garage ; Parking
Balcon ; Terrasse
Ascenseur ; Escalator
Pont ; Viaduc
Phare ; Tour
Cimetière ; Catacombes
Station de ski ; Station balnéaire
Centre commercial ; Marché

# 🗺️ Villes & pays
Paris ; Londres
Marseille ; Nice
Lyon ; Bordeaux
Toulouse ; Montpellier
Lille ; Strasbourg
Nantes ; Rennes
New York ; Los Angeles
Rome ; Venise
Madrid ; Barcelone
Berlin ; Munich
Tokyo ; Séoul
Pékin ; Shanghai
Moscou ; Saint-Pétersbourg
Bruxelles ; Amsterdam
Genève ; Lausanne
Dubaï ; Las Vegas
Montréal ; Québec
Rio de Janeiro ; Buenos Aires
France ; Belgique
Suisse ; Autriche
Espagne ; Portugal
Italie ; Grèce
Allemagne ; Pays-Bas
Angleterre ; Irlande
Canada ; États-Unis
Mexique ; Brésil
Japon ; Chine
Inde ; Thaïlande
Maroc ; Tunisie
Algérie ; Sénégal
Égypte ; Turquie
Australie ; Nouvelle-Zélande
Russie ; Ukraine
Suède ; Norvège
Islande ; Groenland
Corse ; Sardaigne
Bretagne ; Normandie

# 🚗 Transports
Voiture ; Camion
Moto ; Scooter
Vélo ; Trottinette
Bus ; Tramway
Métro ; RER
Train ; TGV
Avion ; Hélicoptère
Fusée ; Navette spatiale
Bateau ; Voilier
Paquebot ; Ferry
Canoë ; Kayak
Sous-marin ; Bateau pirate
Taxi ; Uber
Tracteur ; Moissonneuse
Montgolfière ; Dirigeable
Skateboard ; Rollers
Téléphérique ; Télésiège
Jet-ski ; Pédalo
Ambulance ; Voiture de police
Caravane ; Camping-car
Calèche ; Carrosse
Parachute ; Parapente

# ⚽ Sports & loisirs
Football ; Rugby
Basket ; Handball
Tennis ; Badminton
Ping-pong ; Squash
Volley ; Beach-volley
Golf ; Mini-golf
Natation ; Plongée
Surf ; Bodyboard
Ski ; Snowboard
Patin à glace ; Roller
Boxe ; Karaté
Judo ; Lutte
Escrime ; Kendo
Course à pied ; Marathon
Cyclisme ; VTT
Équitation ; Polo
Escalade ; Randonnée
Yoga ; Pilates
Musculation ; Crossfit
Danse ; Zumba
Pétanque ; Bowling
Fléchettes ; Billard
Échecs ; Dames
Poker ; Blackjack
Monopoly ; Cluedo
Uno ; Belote
Tarot ; Bridge
Loto ; Bingo
Puzzle ; Mots croisés
Sudoku ; Mots fléchés
Pêche ; Chasse
Camping ; Pique-nique
Karaoké ; Blind test
Cache-cache ; Chat perché
Balançoire ; Toboggan
Trampoline ; Château gonflable
Jeux olympiques ; Coupe du monde
Arbitre ; Entraîneur
But ; Panier
Médaille d'or ; Trophée
Formule 1 ; Rallye
Tour de France ; Paris-Roubaix

# 🎸 Musique & arts
Guitare ; Basse
Piano ; Orgue
Violon ; Violoncelle
Batterie ; Tambour
Flûte ; Clarinette
Trompette ; Saxophone
Harpe ; Lyre
Accordéon ; Harmonica
Micro ; Haut-parleur
Casque audio ; Écouteurs
Concert ; Festival
Opéra ; Comédie musicale
Rap ; Rock
Jazz ; Blues
Pop ; Électro
Reggae ; Ska
Chorale ; Orchestre
Chef d'orchestre ; Compositeur
Disque vinyle ; CD
Peinture ; Dessin
Aquarelle ; Gouache
Statue ; Sculpture
Tableau ; Affiche
Tatouage ; Henné
Graffiti ; Fresque
Photo ; Selfie
Bande dessinée ; Manga
Roman ; Nouvelle
Poème ; Chanson
Conte ; Fable

# 🎬 Films, séries & personnages
Harry Potter ; Le Seigneur des Anneaux
Star Wars ; Star Trek
Batman ; Superman
Spider-Man ; Iron Man
Hulk ; Thor
Wonder Woman ; Catwoman
Joker ; Dark Vador
Mickey ; Donald
Blanche-Neige ; Cendrillon
La Belle au bois dormant ; Raiponce
Le Roi lion ; Le Livre de la jungle
La Reine des neiges ; Raiponce
Shrek ; L'Âge de glace
Toy Story ; Monstres et Cie
Le Monde de Nemo ; La Petite Sirène
Pinocchio ; Peter Pan
Astérix ; Obélix
Tintin ; Spirou
Les Schtroumpfs ; Les Minions
Pikachu ; Rondoudou
Naruto ; One Piece
Dragon Ball ; Pokémon
Mario ; Luigi
Sonic ; Pac-Man
Zelda ; Link
Titanic ; Avatar
Jurassic Park ; King Kong
Les Bronzés ; Les Visiteurs
Bienvenue chez les Ch'tis ; Intouchables
James Bond ; Mission Impossible
Sherlock Holmes ; Hercule Poirot
Dracula ; Frankenstein
Zombie ; Vampire
Fantôme ; Squelette
Sorcière ; Magicien
Fée ; Elfe
Ogre ; Troll
Sirène ; Triton
Père Noël ; Lutin
Lapin de Pâques ; Petite souris
Robin des Bois ; Zorro
Cendrillon ; Belle
Game of Thrones ; The Witcher
Stranger Things ; Squid Game
Friends ; How I Met Your Mother
Les Simpson ; Family Guy
Bob l'éponge ; Patrick
Scooby-Doo ; Les Razmoket
Netflix ; Disney+
Oscar ; César
Hollywood ; Bollywood

# 💻 Technologie
Téléphone ; Smartphone
Ordinateur ; Tablette
Ordinateur portable ; PC fixe
Clavier ; Souris
Écran ; Télévision
Imprimante ; Scanner
Clé USB ; Disque dur
Wi-Fi ; Bluetooth
Internet ; Intranet
Google ; Wikipédia
Facebook ; Instagram
TikTok ; Snapchat
Twitter ; Threads
WhatsApp ; Messenger
YouTube ; Twitch
Spotify ; Deezer
Amazon ; Cdiscount
iPhone ; Samsung
PlayStation ; Xbox
Nintendo Switch ; Game Boy
Manette ; Joystick
Console ; Borne d'arcade
Robot ; Androïde
Drone ; Avion téléguidé
Appareil photo ; Caméra
Batterie ; Chargeur
Mot de passe ; Code PIN
Email ; SMS
Émoji ; Sticker
Virus ; Bug
Intelligence artificielle ; Robot
Montre connectée ; Bracelet connecté
Télécommande ; Manette
Calculatrice ; Boulier
GPS ; Carte routière

# 🌦️ Nature & météo
Soleil ; Lune
Étoile ; Planète
Comète ; Météorite
Nuage ; Brouillard
Pluie ; Averse
Neige ; Grêle
Orage ; Tempête
Éclair ; Tonnerre
Arc-en-ciel ; Aurore boréale
Vent ; Tornade
Ouragan ; Cyclone
Tremblement de terre ; Tsunami
Été ; Printemps
Hiver ; Automne
Arbre ; Buisson
Fleur ; Plante
Rose ; Tulipe
Marguerite ; Tournesol
Sapin ; Pin
Chêne ; Hêtre
Palmier ; Cocotier
Cactus ; Aloe vera
Herbe ; Mousse
Feuille ; Branche
Sable ; Gravier
Caillou ; Rocher
Glace ; Glaçon
Feu ; Braise
Vague ; Marée
Coquillage ; Galet
Lever de soleil ; Coucher de soleil
Matin ; Soir
Nuit ; Minuit

# 🎉 Fêtes & événements
Noël ; Nouvel An
Halloween ; Carnaval
Pâques ; Chandeleur
Anniversaire ; Fête
Mariage ; Fiançailles
Baptême ; Communion
Saint-Valentin ; Fête des mères
14 Juillet ; Fête de la musique
Feu d'artifice ; Pétard
Sapin de Noël ; Guirlande
Cadeau ; Surprise
Ballon de baudruche ; Confettis
Gâteau d'anniversaire ; Bougie
Enterrement de vie de garçon ; Enterrement de vie de jeune fille
Lune de miel ; Voyage de noces
Vacances ; Week-end
Rentrée ; Examen
Bac ; Brevet
Diplôme ; Certificat
Déménagement ; Emménagement
Soirée pyjama ; Soirée jeux
Barbecue ; Pique-nique
Apéro ; Brunch
Réveillon ; Gala

# 💡 Concepts & divers
Amour ; Amitié
Rêve ; Cauchemar
Sommeil ; Sieste
Rire ; Sourire
Pleurer ; Crier
Joie ; Bonheur
Peur ; Angoisse
Colère ; Jalousie
Argent ; Or
Billet ; Pièce
Carte bancaire ; Chèque
Trésor ; Coffre-fort
Diamant ; Rubis
Or ; Argent
Fer ; Acier
Bois ; Carton
Papier ; Plastique
Verre ; Cristal
Lumière ; Ombre
Silence ; Bruit
Secret ; Mensonge
Vérité ; Promesse
Chance ; Hasard
Victoire ; Défaite
Guerre ; Bataille
Paix ; Trêve
Héros ; Super-héros
Méchant ; Vilain
Voleur ; Cambrioleur
Police ; Armée
Épée ; Sabre
Arc ; Arbalète
Bouclier ; Armure
Pistolet ; Fusil
Bombe ; Grenade
Château fort ; Donjon
Couronne ; Diadème
Trône ; Sceptre
Carte au trésor ; Boussole
Loupe ; Jumelles
Télescope ; Microscope
Horoscope ; Astrologie
Tarot ; Boule de cristal
Fantôme ; Esprit
Ange ; Démon
Paradis ; Enfer
Dieu ; Prophète
Bible ; Coran
Prière ; Méditation
Bébé ; Enfant
Grand-père ; Grand-mère
Frère ; Cousin
Oncle ; Parrain
Voisin ; Colocataire
Mari ; Fiancé
Professeur ; Directeur
Élève ; Étudiant
Patron ; Collègue
Ami ; Meilleur ami
Ennemi ; Rival
Selfie ; Portrait
Musique ; Bruit
Histoire ; Géographie
Mathématiques ; Physique
Français ; Anglais
Anglais ; Allemand
Espagnol ; Italien
Lundi ; Vendredi
Samedi ; Dimanche
Janvier ; Décembre
Matin ; Après-midi
Seconde ; Minute
Heure ; Jour
Mois ; Année
Siècle ; Millénaire
Rouge ; Rose
Bleu ; Turquoise
Vert ; Kaki
Jaune ; Orange
Noir ; Gris
Blanc ; Beige
Violet ; Mauve
Marron ; Bordeaux
Cercle ; Ovale
Carré ; Rectangle
Triangle ; Pyramide
Cube ; Dé
Zéro ; Un
Pile ; Face
Gauche ; Droite
Haut ; Bas
Chaud ; Froid
Grand ; Géant
Petit ; Minuscule
Rapide ; Pressé
Lent ; Paresseux
Riche ; Millionnaire
Pauvre ; Mendiant
Jeune ; Adolescent
Vieux ; Ancien
Beau ; Joli
Moche ; Laid
Fort ; Musclé
Intelligent ; Génie
Fou ; Bizarre
Timide ; Discret
Gourmand ; Glouton
Dormir ; Rêver
Manger ; Boire
Courir ; Marcher
Sauter ; Danser
Nager ; Plonger
Chanter ; Siffler
Lire ; Écrire
Parler ; Chuchoter
Cuisiner ; Pâtisser
Jouer ; Gagner
Voyager ; Explorer
Construire ; Bricoler
Peindre ; Dessiner
Tricher ; Mentir
Embrasser ; Câliner
Applaudir ; Acclamer
Bâiller ; S'étirer
Éternuer ; Tousser
Ronfler ; Respirer

# 🏷️ Marques
Nike ; Adidas
Puma ; Reebok
Converse ; Vans
Apple ; Samsung
McDonald's ; Burger King
KFC ; Quick
Coca-Cola ; Fanta
Orangina ; Oasis
Évian ; Vittel
Ikea ; Conforama
Carrefour ; Leclerc
Lidl ; Aldi
Renault ; Peugeot
Ferrari ; Lamborghini
BMW ; Mercedes
Tesla ; Toyota
Zara ; H&M
Lego ; Playmobil
Haribo ; Carambar
Rolex ; Swatch
Louis Vuitton ; Chanel
Gucci ; Prada
Decathlon ; Intersport
Fnac ; Darty
Danone ; Yoplait
Nesquik ; Ricoré
Chocapic ; Trésor
Bic ; Stabilo
Ray-Ban ; Oakley
Uber ; BlaBlaCar
Starbucks ; Columbus Café
Kinder Bueno ; Kinder Surprise
Oreo ; Prince
Pringles ; Curly
Red Bull ; Monster
Air France ; Ryanair
SNCF ; RATP
Leboncoin ; Vinted
Doliprane ; Efferalgan
Nutella ; Ovomaltine

# 🎮 Jeux vidéo
Mario Kart ; Mario Party
Minecraft ; Roblox
Fortnite ; Apex Legends
Call of Duty ; Battlefield
FIFA ; PES
Pokémon ; Digimon
Tetris ; Candy Crush
Pac-Man ; Space Invaders
GTA ; Red Dead Redemption
Les Sims ; Animal Crossing
League of Legends ; Dota
Among Us ; Loup-garou
Clash of Clans ; Clash Royale
Fall Guys ; Stumble Guys
Overwatch ; Valorant
Counter-Strike ; Rainbow Six
Skyrim ; The Witcher
Dark Souls ; Elden Ring
Street Fighter ; Tekken
Smash Bros ; Brawlhalla
Kirby ; Yoshi
Donkey Kong ; Bowser
Lara Croft ; Nathan Drake
Angry Birds ; Flappy Bird
Subway Surfers ; Temple Run
Wii ; Nintendo DS
Rocket League ; FIFA
Steve ; Creeper
Pokéball ; Master Ball
Boss ; Monstre
Niveau ; Monde
Sauvegarde ; Checkpoint
Point de vie ; Bouclier
Speedrun ; Tournoi
Streamer ; YouTubeur
Casque gamer ; Micro-casque
Borne d'arcade ; Flipper
Multijoueur ; Coopération
Easter egg ; Code de triche
Just Dance ; Guitar Hero

# 📺 Dessins animés & mangas
Goku ; Vegeta
Luffy ; Zoro
Naruto ; Sasuke
Tom ; Jerry
Dingo ; Pluto
Bugs Bunny ; Daffy Duck
Homer ; Bart
Peppa Pig ; T'choupi
Dora ; Diego
Titeuf ; Le Petit Nicolas
Tintin ; Milou
Nemo ; Dory
Woody ; Buzz l'Éclair
Elsa ; Anna
Ariel ; Vaiana
Aladdin ; Jasmine
Simba ; Mufasa
Totoro ; Ponyo
Yu-Gi-Oh ; Pokémon
L'Attaque des Titans ; Demon Slayer
Death Note ; One Punch Man
Gru ; Minion
Garfield ; Snoopy
Winnie l'ourson ; Porcinet
Oui-Oui ; Babar
Petit Ours Brun ; Caillou
Miraculous ; Totally Spies
Pat'Patrouille ; Les Pyjamasques
Lucky Luke ; Les Dalton
Gaston Lagaffe ; Boule et Bill
Anime ; Dessin animé
Cars ; Planes
Ratatouille ; Le Chat Potté
Kung Fu Panda ; Madagascar
Les Indestructibles ; Les Mondes de Ralph
Vice-Versa ; Coco
Stitch ; Lilo
Shrek ; Fiona
Scrat ; Sid
Inspecteur Gadget ; Inspecteur Clouseau

# ✏️ École & bureau
Stylo ; Crayon
Gomme ; Effaceur
Règle ; Équerre
Compas ; Rapporteur
Cahier ; Classeur
Trousse ; Cartable
Tableau noir ; Tableau blanc
Craie ; Feutre
Agrafeuse ; Trombone
Colle ; Scotch
Ciseaux ; Cutter
Surligneur ; Marqueur
Dictionnaire ; Encyclopédie
Manuel ; Cahier d'exercices
Dictée ; Rédaction
Interro ; Contrôle
Devoirs ; Exposé
Récréation ; Cantine
Professeur ; Instituteur
Proviseur ; Principal
Collège ; Lycée
Maternelle ; Primaire
Université ; École de commerce
Bulletin ; Carnet de notes
Heure de colle ; Exclusion
Délégué ; Président
Réunion ; Visioconférence
Bureau ; Open space
Patron ; Manager
Stagiaire ; Apprenti
Salaire ; Prime
CV ; Lettre de motivation
Entretien ; Rendez-vous
Post-it ; Mémo
Photocopieuse ; Imprimante
Machine à café ; Fontaine à eau
Télétravail ; Congé
Lundi matin ; Vendredi soir
PowerPoint ; Excel
Retraite ; Vacances

# 🌍 Cuisine du monde
Sushi ; Sashimi
Ramen ; Pho
Pad thaï ; Nouilles sautées
Nem ; Rouleau de printemps
Dim sum ; Ravioli
Curry ; Tikka masala
Naan ; Chapati
Tajine ; Couscous
Falafel ; Houmous
Shawarma ; Kebab
Burrito ; Fajitas
Nachos ; Tortilla
Guacamole ; Salsa
Chili con carne ; Bolognaise
Pizza margherita ; Pizza 4 fromages
Risotto ; Paella
Carbonara ; Bolognaise
Gnocchi ; Raviolis
Moussaka ; Lasagnes
Feta ; Mozzarella
Bagel ; Muffin anglais
Fish and chips ; Nuggets
Hot pot ; Fondue chinoise
Bibimbap ; Riz cantonais
Poké bowl ; Chirashi
Churros ; Beignet
Baklava ; Loukoum
Strudel ; Tarte aux pommes
Bretzel ; Croissant
Cassoulet ; Choucroute
Bœuf bourguignon ; Pot-au-feu
Blanquette ; Fricassée
Tartiflette ; Raclette
Bouillabaisse ; Soupe de poisson
Ceviche ; Tartare
Samoussa ; Accra
Mafé ; Yassa
Poutine ; Frites
Pastel de nata ; Flan
Gyoza ; Raviolis vapeur

# 🐉 Mythologie & fantastique
Dragon ; Dinosaure
Licorne ; Pégase
Phénix ; Aigle
Minotaure ; Centaure
Cyclope ; Géant
Méduse ; Sirène
Hydre ; Serpent de mer
Zeus ; Poséidon
Hadès ; Diable
Athéna ; Aphrodite
Hercule ; Achille
Thor ; Odin
Loki ; Joker
Anubis ; Râ
Ange ; Démon
Loup-garou ; Vampire
Momie ; Zombie
Gobelin ; Gnome
Nain ; Hobbit
Golem ; Robot
Génie ; Fée
Sorcier ; Druide
Baguette magique ; Bâton magique
Potion ; Élixir
Sort ; Malédiction
Chaudron ; Marmite
Balai volant ; Tapis volant
Boule de cristal ; Miroir magique
Atlantide ; Eldorado
Olympe ; Paradis
Excalibur ; Épée de légende
Merlin ; Gandalf
Yéti ; Bigfoot
Kraken ; Calamar géant
Monstre du Loch Ness ; Serpent de mer
Fantôme ; Esprit
Extraterrestre ; Martien
Soucoupe volante ; OVNI
Super-pouvoir ; Magie
Chevalier ; Paladin

# 🏰 Histoire
Roi ; Empereur
Reine ; Princesse
Chevalier ; Mousquetaire
Château fort ; Palais
Pharaon ; Empereur romain
Pyramide ; Sphinx
Gladiateur ; Soldat romain
Viking ; Pirate
Samouraï ; Ninja
Napoléon ; Louis XIV
Jules César ; Cléopâtre
Jeanne d'Arc ; Marie-Antoinette
Charlemagne ; Clovis
Préhistoire ; Antiquité
Moyen Âge ; Renaissance
Révolution ; Révolte
Guillotine ; Échafaud
Bastille ; Prison
Armure ; Cotte de mailles
Épée ; Lance
Arc ; Arbalète
Catapulte ; Canon
Caverne ; Grotte
Homme de Cro-Magnon ; Néandertalien
Mammouth ; Mammouth laineux
Momie ; Sarcophage
Colisée ; Arène
Trésor ; Butin
Corsaire ; Flibustier
Explorateur ; Conquistador
Christophe Colomb ; Magellan
Galion ; Caravelle
Tranchée ; Bunker
Résistant ; Espion
Paysan ; Serf
Seigneur ; Baron
Duel ; Bataille
Couronne ; Diadème
Trône ; Sceptre
Parchemin ; Papyrus

# 🏖️ Plage & vacances
Plage ; Piscine
Crème solaire ; Après-soleil
Parasol ; Parapluie
Serviette de plage ; Paréo
Maillot de bain ; Bikini
Tongs ; Sandales
Lunettes de soleil ; Lunettes de plongée
Château de sable ; Pâté de sable
Seau ; Pelle
Bouée ; Brassards
Matelas gonflable ; Bouée canard
Pédalo ; Kayak
Jet-ski ; Bateau à moteur
Coup de soleil ; Bronzage
Glacier ; Marchand de beignets
Camping ; Hôtel
Tente ; Camping-car
Valise ; Sac à dos
Passeport ; Carte d'identité
Billet d'avion ; Billet de train
Carte postale ; Souvenir
Croisière ; Voyage organisé
Club de vacances ; Colonie de vacances
Animateur ; Moniteur
Station de ski ; Station balnéaire
Télésiège ; Téléphérique
Chalet ; Refuge
Plongée ; Snorkeling
Sieste ; Grasse matinée
Apéro ; Barbecue
Road trip ; Tour du monde
Guide touristique ; Carte
Aéroport ; Gare
Jet lag ; Mal des transports
Île ; Presqu'île
Cocotier ; Hamac
Cocktail ; Jus de fruits
Mer ; Océan
Lac ; Rivière
Randonnée ; Balade

# 🐞 Insectes & petites bêtes
Abeille ; Guêpe
Frelon ; Bourdon
Fourmi ; Termite
Mouche ; Moustique
Papillon ; Mite
Chenille ; Ver de terre
Coccinelle ; Scarabée
Araignée ; Scorpion
Sauterelle ; Criquet
Grillon ; Cigale
Libellule ; Demoiselle
Escargot ; Limace
Puce ; Pou
Tique ; Punaise
Cafard ; Blatte
Mille-pattes ; Scolopendre
Luciole ; Ver luisant
Mante religieuse ; Phasme
Toile d'araignée ; Ruche
Cocon ; Chrysalide
Larve ; Asticot
Sangsue ; Ver
Fourmilière ; Termitière
Piqûre ; Morsure
Miel ; Cire
Reine ; Ouvrière
Antenne ; Patte
Tarentule ; Veuve noire
Hanneton ; Lucane
Taon ; Moucheron

# 🌊 Mer & océan
Requin ; Dauphin
Baleine ; Orque
Poulpe ; Calamar
Méduse ; Anémone
Étoile de mer ; Oursin
Crabe ; Homard
Hippocampe ; Poisson-clown
Tortue de mer ; Tortue
Phoque ; Otarie
Morse ; Lion de mer
Raie ; Requin-marteau
Corail ; Algue
Sous-marin ; Bathyscaphe
Plongeur ; Scaphandrier
Bateau ; Navire
Voilier ; Catamaran
Phare ; Bouée
Port ; Quai
Ancre ; Gouvernail
Capitaine ; Matelot
Pirate ; Corsaire
Île déserte ; Atoll
Épave ; Naufrage
Marée haute ; Marée basse
Tsunami ; Raz-de-marée
Sirène ; Triton
Filet de pêche ; Canne à pêche
Mouette ; Goéland
Pélican ; Albatros
Iceberg ; Banquise

# 🎲 Jeux & jouets
Poupée ; Barbie
Peluche ; Doudou
Ours en peluche ; Lapin en peluche
Petite voiture ; Voiture télécommandée
Train électrique ; Circuit
Lego ; Kapla
Toupie ; Yo-yo
Cerf-volant ; Drone
Billes ; Osselets
Corde à sauter ; Élastique
Trottinette ; Skateboard
Vélo ; Tricycle
Pâte à modeler ; Slime
Puzzle ; Casse-tête
Rubik's Cube ; Taquin
Dé ; Jeton
Jeu de cartes ; Jeu de l'oie
Scrabble ; Boggle
Trivial Pursuit ; Time's Up
Jenga ; Mikado
Dobble ; Uno
Puissance 4 ; Morpion
Bataille navale ; Mastermind
Pictionary ; Dessiner c'est gagné
Loup-garou ; Mafia
Risk ; Stratego
Catan ; Carcassonne
Dixit ; Codenames
Action ou vérité ; Ni oui ni non
1, 2, 3 soleil ; Jacques a dit
Marelle ; Saute-mouton
Pistolet à eau ; Bombe à eau
Bulles de savon ; Ballon
Pogo stick ; Trampoline
Kinder Surprise ; Œuf de Pâques
Tamagotchi ; Furby
Game Boy ; Tamagotchi
Hula hoop ; Diabolo
Domino ; Mah-jong
Cartes Pokémon ; Panini

# 🔨 Bricolage & jardin
Marteau ; Maillet
Tournevis ; Clé à molette
Perceuse ; Visseuse
Scie ; Hache
Clou ; Vis
Écrou ; Boulon
Pince ; Tenaille
Mètre ; Niveau à bulle
Pinceau ; Rouleau
Peinture ; Vernis
Papier peint ; Crépi
Ponceuse ; Lime
Échelle ; Escabeau
Brouette ; Diable
Tondeuse ; Débroussailleuse
Râteau ; Pelle
Pioche ; Bêche
Arrosoir ; Tuyau d'arrosage
Sécateur ; Taille-haie
Graine ; Bulbe
Pot de fleurs ; Jardinière
Serre ; Véranda
Potager ; Verger
Compost ; Engrais
Haie ; Clôture
Cabane ; Abri de jardin
Gazon ; Pelouse
Mauvaise herbe ; Ortie
Épouvantail ; Nain de jardin
Ruban adhésif ; Chatterton
Colle forte ; Silicone
Ciment ; Plâtre
Brique ; Parpaing
Carrelage ; Parquet
Fusible ; Disjoncteur
Ampoule ; Néon
Rallonge ; Multiprise
Boîte à outils ; Établi
Gants de jardin ; Gants de ménage
Tronçonneuse ; Scie sauteuse

# 🚀 Sciences & espace
Astronaute ; Cosmonaute
Fusée ; Navette spatiale
Satellite ; Station spatiale
Télescope ; Microscope
Mars ; Jupiter
Saturne ; Uranus
Terre ; Lune
Galaxie ; Voie lactée
Trou noir ; Supernova
Big Bang ; Explosion
Astéroïde ; Comète
Gravité ; Apesanteur
Atome ; Molécule
Électron ; Proton
ADN ; Cellule
Virus ; Bactérie
Laboratoire ; Usine
Scientifique ; Inventeur
Einstein ; Newton
Expérience ; Test
Aimant ; Boussole
Électricité ; Magnétisme
Oxygène ; Hydrogène
Volcan ; Geyser
Fossile ; Squelette
Dinosaure ; Mammouth
T-Rex ; Vélociraptor
Éprouvette ; Bécher
Thermomètre ; Baromètre
Loupe ; Jumelles
Calcul ; Équation
Pythagore ; Thalès
Laser ; Lampe torche
Panneau solaire ; Éolienne
Nucléaire ; Charbon
Évolution ; Mutation
Cerveau ; Ordinateur
Clonage ; Jumeaux
Sonde ; Rover
Éclipse ; Pleine lune

# 🗼 Monuments & lieux célèbres
Tour Eiffel ; Tour de Pise
Arc de Triomphe ; Porte de Brandebourg
Notre-Dame ; Sacré-Cœur
Louvre ; Musée d'Orsay
Versailles ; Chambord
Mont-Saint-Michel ; Saint-Malo
Statue de la Liberté ; Christ Rédempteur
Big Ben ; Tower Bridge
Colisée ; Panthéon
Pyramides de Gizeh ; Sphinx
Taj Mahal ; Angkor
Grande Muraille de Chine ; Cité interdite
Machu Picchu ; Chichén Itzá
Stonehenge ; Menhirs de Carnac
Sagrada Família ; Alhambra
Empire State Building ; Burj Khalifa
Golden Gate ; Pont de Brooklyn
Times Square ; Champs-Élysées
Disneyland ; Parc Astérix
Las Vegas ; Monaco
Hollywood ; Broadway
Mont Blanc ; Everest
Sahara ; Désert de Gobi
Amazonie ; Jungle
Niagara ; Chutes Victoria
Grand Canyon ; Gorges du Verdon
Venise ; Amsterdam
Kremlin ; Maison Blanche
Vatican ; La Mecque
Opéra de Sydney ; Opéra Garnier
Acropole ; Parthénon
Île de Pâques ; Tahiti
Pôle Nord ; Pôle Sud
Atomium ; Manneken-Pis
Tour de Londres ; Tour Montparnasse
Central Park ; Jardin du Luxembourg
Pont du Gard ; Aqueduc
Petra ; Pyramides
Château de Neuschwanstein ; Château de la Belle au bois dormant
Mont Fuji ; Kilimandjaro

# 💄 Mode & beauté
Maquillage ; Déguisement
Rouge à lèvres ; Gloss
Mascara ; Eye-liner
Fond de teint ; Poudre
Vernis à ongles ; Faux ongles
Parfum ; Déodorant
Crème hydratante ; Lait corporel
Shampooing ; Après-shampooing
Gel douche ; Savon
Brosse à cheveux ; Peigne
Sèche-cheveux ; Lisseur
Fer à friser ; Bigoudi
Coiffeur ; Barbier
Coupe au bol ; Coupe en brosse
Chignon ; Queue de cheval
Tresse ; Natte
Frange ; Mèche
Teinture ; Balayage
Barbe ; Moustache
Rasoir ; Tondeuse
Épilation ; Rasage
Manucure ; Pédicure
Masque de beauté ; Gommage
Tatouage ; Piercing
Boucles d'oreilles ; Collier
Bague ; Bracelet
Montre ; Bijou
Sac à main ; Pochette
Défilé ; Shooting photo
Mannequin ; Influenceuse
Styliste ; Couturier
Haute couture ; Prêt-à-porter
Soldes ; Black Friday
Friperie ; Vide-dressing
Talons aiguilles ; Escarpins
Lunettes ; Lentilles
Perruque ; Extension
Spa ; Hammam
Sauna ; Jacuzzi
Selfie ; Filtre

# 😂 Émotions & personnalités
Joie ; Bonheur
Tristesse ; Mélancolie
Colère ; Rage
Peur ; Angoisse
Surprise ; Choc
Jalousie ; Envie
Honte ; Gêne
Fierté ; Orgueil
Ennui ; Fatigue
Stress ; Pression
Rire ; Sourire
Pleurer ; Sangloter
Crier ; Hurler
Bisou ; Câlin
Coup de foudre ; Crush
Rupture ; Divorce
Dispute ; Bagarre
Excuse ; Pardon
Mensonge ; Secret
Rumeur ; Potin
Râleur ; Grincheux
Optimiste ; Rêveur
Pessimiste ; Réaliste
Généreux ; Gentil
Radin ; Égoïste
Bavard ; Commère
Maladroit ; Distrait
Têtu ; Borné
Courageux ; Héros
Peureux ; Froussard
Menteur ; Tricheur
Rigolo ; Clown
Sérieux ; Sévère
Patient ; Calme
Curieux ; Fouineur
Romantique ; Charmeur
Paresseux ; Flemmard
Sportif ; Athlète
Gourmet ; Gourmand
Nostalgie ; Souvenir
`;

// "# <emoji> <Nom>" démarre une catégorie
const CATEGORIES = [];
for (const raw of RAW.split('\n')) {
  const line = raw.trim();
  if (!line) continue;
  if (line.startsWith('#')) {
    const [emoji, ...rest] = line.slice(1).trim().split(' ');
    const name = rest.join(' ');
    const id = name.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
    CATEGORIES.push({ id, name, emoji, pairs: [] });
    continue;
  }
  const pair = line.split(';').map((w) => w.trim());
  if (pair.length === 2 && pair[0] && pair[1] && pair[0] !== pair[1] && CATEGORIES.length) {
    CATEGORIES[CATEGORIES.length - 1].pairs.push(pair);
  }
}

module.exports = { CATEGORIES };
