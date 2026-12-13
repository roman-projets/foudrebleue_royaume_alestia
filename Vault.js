function reload(reload) {
    if (reload === "Actualiser") {
        window.location.reload()
    }
}

function alestia(alestia) {
    if (alestia === 'alestia')
        window.location.href = "Alestia.html"
}

function secret(arg) {
    const media = document.querySelector("#media_vault")
    const texte = document.querySelector("#explications")
    const liste = document.querySelector("#fiche_lore")
    if (arg === "jeune") {
        media.innerHTML = `
        <div class="deux_images">
            <img id="photo_vault" src="Valentin à 12 ans.png" alt="">
            <img class="image_secondaire" src="La ville sombre de Saint-Verneuil.png" alt="">
        </div>
    `
        texte.innerHTML = "Valentin a grandi dans les quartiers les plus dangereux de Saint-Verneuil, une ville marquée par la pauvreté, la violence et un chaos permanent. Il n’a jamais connu sa famille. Depuis son plus jeune âge, il a appris une seule règle: survivre seul. À l’âge de 12 Cycles, l’armée royale lance une vaste opération de répression dans son quartier, sur ordre direct du roi Alaric IV d’Alestia. Les rues sont envahies par les soldats. Arrestations. Incendies. Chaos. Grâce à sa petite taille et à son agilité, Valentin parvient à s’échapper. Après plusieurs heures passées caché dans les ruelles de la ville, il finit par tomber sur un homme mystérieux d’une cinquantaine de Cycles. Il sagit du Général Dominicius Ivari de l’organisation criminelle L’Aile de la Nuit. Froid, brutal et calculateur, il remarque immédiatement l’instinct de survie exceptionnel du jeune garçon. Voyant en lui un potentiel rare, il décide de l’intégrer à l’organisation. À partir de ce jour, Valentin se fera appeler Vault. Au sein de L’Aile de la Nuit, Vault est formé aux arts de l’infiltration, de l’espionnage et du combat rapproché. Grâce à ses compétences et à sa détermination, il gravit les échelons à une vitesse inhabituelle. Il atteint très rapidement le grade de Caporal au sein de l’organisation. Son nom est désormais autant respecté que craint parmi les membres. Sa réputation s’est construite principalement lors d’une opération extrêmement dangereuse: la Mission Galactic. Les détails exacts de cette mission restent classifiés au sein de l’organisation. Mais au cours de celle - ci, Vault se retrouve confronté à un haut membre de l’armée royale: Arkhavel Dorn. Le combat est violent. Vault survit… mais il en ressort gravement blessé. Depuis ce jour, une cicatrice marque son visage, souvenir permanent de ce duel."
        liste.innerHTML = ""
    }
    else if (arg === "civil") {
        media.innerHTML = `
        <div class="deux_images">
            <img id="photo_vault" src="Valentin avec cicatrice.png" alt="">
            <img class="image_secondaire" src="CNI Valentin recto.png" alt="">
            <img class="image_tertiaire" src="CNI Valentin verso.jpg" alt="">
        </div>
    `
        texte.innerHTML = "Valentin LATIN est un jeune homme d’origine modeste, né loin des privilèges, sans nom ni fortune. Il a grandi dans les quartiers les plus sombres de Saint-Verneuil, là où l’espoir s’efface vite et où chaque jour est une lutte pour exister. <br><br>" +
            "Aujourd’hui, il vit sous un nom et une identité déclarée, comme un simple civil lambda dans le royaume d’Alestia. Il réside désormais à Névalis, où il gagne sa vie comme armateur sur les quais, ce qui lui permet aussi d’écouter en secret les conversations et les rumeurs qui circulent entre marins et marchands."
        liste.innerHTML = ""
    }
    else if (arg === "organisation") {
        media.innerHTML = `
        <div class="deux_images">
            <img id="photo_vault" src="L'Aile de la Nuit.png" alt="">
            <img class="image_secondaire" src="L'Aile de la Nuit (2).png.jpeg" alt="">
        </div>
    `
        texte.innerHTML = "<h3 style='font-size: 30px;'> L’Aile de la Nuit </h3> <br> L’Aile de la Nuit est une organisation secrète non reconnue opérant dans l’ombre du Royaume d’Alestia. Son objectif est de faire triompher ses idées par tous les moyens, y compris les plus illégaux. L’organisation agit par infiltration, espionnage, sabotage et opérations clandestines. Ses membres sont prêts à tout sacrifier pour atteindre leurs objectifs. L’Aile de la Nuit recrute souvent de nouveaux membres très jeunes, généralement au début de l’adolescence. À cet âge, les individus sont encore mentalement vulnérables et leurs convictions peuvent être façonnées. Les recrues sont alors formées, manipulées et endoctrinées, jusqu’à devenir des membres à part entière de l’organisation. Aujourd’hui, L’Aile de la Nuit compte environ 30 000 membres avec une shère de rang très ficelée :" +
            "<ol>" + "<li onclick=\"secret('maitre')\" style='cursor:pointer; color:cyan;'> Maître : 1 dirigeant suprême" + "<li onclick=\"secret('vice_maitre')\" style='cursor:pointer; color:red;'> Bras droit : 1 </li>" + "<li onclick=\"secret('generaux')\" style='cursor:pointer; color:gold;'> Général : 4 </li> <li> Colonel : 6 </li> <li> Lieutenant : 8 </li> <li> Sergent : 10 </li> <li> Caporal : 12 </li> <li> Capitaine : 20 </li> <li> Commandant: 20 </li> <li> Adjudant : 150 </li> <li> Aspirant 300 </li> <li> Membre : Tout le corps de l'organisation </li> </ol> <br> <br> Vault (Valentin) détient aujourd'hui le grade de Colonel. <br> <br> <br> <br>"
        liste.innerHTML = ""
    }
    else if (arg === "maitre") {
        media.innerHTML = `
            <img id="photo_vault" src="Maître de L'aile de la nuit.png" alt="">
        `
        texte.innerHTML = " <h2 style = 'font-size: 25px;'> Le Maître de l'Aile de la Nuit</h2> Le dirigeant suprême de l'organisation." +
            "<ul> <li> Nom : Valcar </li> <li> Prénom : Kaedryn </li> <li> Âge : 50 Cycles <li> Titre : Maître de l’Aile de la Nuit </li> <li> Origine : Ancien noble mineur du royaume d’Alestia." +
            "<h3 style='font-size: 20px;'> Son passé </h3> Issu d'une lignée noble mais démunie du royaume d'Alestia, Kaedryn Valcar s'engage à 19 Cycles dans l'armée royale avec un dévouement absolu envers la couronne. Son intelligence stratégique et son sang-froid lui permettent de gravir rapidement les échelons, porté par la conviction profonde de servir une cause juste sous les ordres du roi Alaric IV. Cependant, le climat social se dégrade lorsque le souverain décide d'élever grandement les impôts, plongeant les régions déjà pauvres dans une détresse profonde et provoquant des vagues de révoltes. Envoyé pour étouffer ces soulèvements lors d'une vaste campagne militaire de pacification, l'officier de 20 Cycles découvre l'horreur des méthodes royales : villages incendiés, arrestations arbitraires et exécutions publiques. Le point de rupture définitif survient lors de la destruction gratuite d'un village de la province du nord où aucune rébellion n'était pourtant organisée. Témoin de cet anéantissement injustifié, Kaedryn voit son idéalisme se briser et sa loyauté envers le trône se fissurer irrémédiablement." +
            "<h3 style='font-size: 20px;'> La Disparition de Kaedryn Valcar </h3> Deux Cycles après le traumatisme d'Hagsaton, Kaedryn Valcar est devenu un officier respecté au sein de l'armée royale d'Alestia. Cependant, derrière cette façade de succès, sa colère grandit à mesure qu'il réalise que le royaume ne cherche pas la paix, mais le contrôle absolu par la terreur. Lors d'une mission stratégique, Kaedryn disparaît mystérieusement, laissant derrière lui une version officielle floue : déclaré déserteur par les hautes instances, certains de ses pairs affirment pourtant qu'il a succombé lors d'une embuscade. En réalité, Kaedryn a quitté les rangs de son plein gré pour entamer une lutte souterraine. Opérant désormais dans l'ombre, il a commencé à recruter des profils variés pour former une force d'opposition structurée. Autour de lui se rassemblent des anciens soldats désillusionnés, des espions exclus du système royal, des criminels aguerris capables de naviguer dans les zones interdites et des stratèges mécontents de la politique de la couronne. Par la suite, l'organisation va attirer beaucoup d'autres membres, qui la rejoignent plus pour des motivations personnelles plutôt que de servir un inérêt commun. En effet, peu de membres connaissent son but ultime, des hauts membres en connaissent une partie, seule Seraphine Ravenhart en connait la totalité. Cette coalition marque les premiers pas de ce qui pourrait devenir une menace sérieuse pour le trône d'Alaric IV." +
            "<h3 style='font-size: 20px;'> L’opération d'Hagsaton </h3> Hagsaton représente l'un des quartiers les plus précaires et délaissés du royaume d'Alestia. Dans cette zone où la pauvreté est omniprésente, la criminalité a pris le pas sur une autorité royale devenue quasi inexistante. Craignant que ce terreau de misère ne favorise l'émergence de groupes rebelles organisés, le roi Alaric IV ordonne une opération de répression massive pour réaffirmer son contrôle. L'intervention est brutale : les soldats envahissent les rues, transformant le quartier en zone de guerre. Les arrestations arbitraires se multiplient tandis que les maisons sont fouillées sans ménagement. Rapidement, le chaos s'installe et plusieurs habitations sont incendiées pour briser toute tentative de résistance. C'est au milieu de ce brasier et de cette violence systématique que les vies des habitants basculent, marquant une étape sombre et définitive dans l'histoire de la ville sous le règne d'Alaric IV." +
            "<h3 style='font-size: 20px;'> Le Destin de Vault : La Survie au Milieu du Chaos </h3> Au cœur de cette répression sanglante, Valentin, alors âgé de 12 Cycles, affronte seul la fureur des soldats royaux. Livré à lui-même dans les rues violentes de Saint-Verneuil depuis toujours et sans aucun souvenir de ses parents, il comprend instantanément le danger : se faire capturer signifie disparaître à jamais. Utilisant sa petite taille et son agilité naturelle, il se faufile entre les décombres et les ruelles incendiées, échappant aux patrouilles pendant des heures interminables. <br> <br> À la tombée de la nuit, le regard de l'enfant croise celui d'un homme d'une cinquantaine de Cycles au charisme glacial. Cet homme, l'un des Généraux de l’Aile de la Nuit, il observe Valentin avec une attention particulière. L'enrôlement ne se fait pas sans difficulté : face à ce général qui représente une nouvelle forme d'autorité, Valentin réagit avec la méfiance d'un animal traqué. Il ne se laisse pas approcher facilement, forçant l'officier à faire preuve d'une patience inhabituelle et d'une psychologie fine pour ne pas briser l'instinct qu'il cherche justement à exploiter. Il faut plusieurs échanges silencieux et une démonstration de force contenue pour que le garçon accepte finalement de suivre cet inconnu dans les réseaux clandestins. <br> <br> En intégrant l'organisation, Valentin prend le nom de code ‘’Vault’’. Cependant, contrairement aux autres recrues, il ne tire pas un trait définitif sur son passé. S'il revêt l'armure et adopte la discipline de l'Aile de la Nuit pour devenir une arme d'élite, il conserve secrètement une part de son identité civile. Son nom ''Valentin'' reste enfoui en lui, comme un dernier vestige d'humanité ou une porte de sortie qu'il refuse de condamner totalement, faisant de lui un agent aussi dévoué que complexe." +
            "<h3 style='font-size: 20px;'> Les Cycles de Formation : La Forge d'une Ombre </h3> Pendant plus d'une décennie, Vault suit un entraînement rigoureux au sein de l'Aile de la Nuit, façonné pour devenir un agent polyvalent capable d'opérer dans les environnements les plus hostiles. Sa formation, d'une exigence absolue, en fait un expert de l'ombre capable de pénétrer les lieux les plus sécurisés du royaume sans laisser de trace grâce à une maîtrise parfaite de l'infiltration et de l'espionnage. Il apprend également à dominer l'art de la discrétion, développant une habileté rare pour se fondre dans la masse ou disparaître totalement dans l'obscurité selon les besoins de sa mission. Dans le domaine du combat, il acquiert des réflexes foudroyants pour neutraliser une menace en quelques secondes et fait du maniement du sabre sa spécialité, alliant précision chirurgicale et puissance redoutable. <br> <br> Contrairement à la majorité des recrues, Vault progresse avec une rapidité déconcertante qui impressionne les officiers supérieurs. Au-delà de ses capacités physiques, c'est son sang-froid inébranlable qui le distingue : là où d'autres cèdent à la panique, il analyse chaque situation avec une lucidité glaciale. Son instinct de survie, forgé durant ses jeunes Cycles à Saint-Verneuil, reste son atout majeur, lui permettant d'anticiper les dangers avant même qu'ils ne se manifestent." +
            "<h4 style='font-size: 20px;'> Aujourd’hui — Vault À 24 Cycles,</h4> Vault est devenu: Colonel de l’Aile de la Nuit. Il est connu dans l’organisation pour sa réussite lors d’une mission extrêmement dangereuse: La Mission Galactic. Lors de cette opération, Vault doit infiltrer le Congrès Royal de Recherche Militaire pour voler les plans d’une arme secrète: Aptos II. La mission est un succès. Mais pendant l’infiltration, Vault affronte un haut membre de l’armée royale. Le combat dure longtemps. Pour la première fois de sa vie, Vault est grièvement blessé. Une cicatrice traverse désormais sa joue." +
            "<h3 style='font-size: 20px;'> Situation actuelle du monde </h3> Aujourd’hui: le royaume d’Alestia développe Aptos II. L’Aile de la Nuit infiltre de plus en plus les institutions. Vault devient un agent de plus en plus influent. Dans l’ombre, le Maître continue de préparer son objectif ultime: faire tomber la monarchie d’Alestia. <br> <br> <br> <br>";
        liste.innerHTML = ""
    }
    else if (arg === "vice_maitre") {
        media.innerHTML = `
        <div class="deux_images">
            <img id="photo_vault" src="Seraphine Ravenhart.png" alt="">
            <img class="image_secondaire" src="Seraphine Ravenhart montrant l'exemple.jpg" alt="">
        </div>
    `
        texte.innerHTML = "<h2 style='font-size: 30px;'> Le Vice-Maître de l'Aile de la Nuit</h2> Bras droit du dirigeant suprême de l'organisation." +
            "<ul> <li> Nom : Ravenhart </li> <li> Prénom : Seraphine </li> <li> Âge : 34 Cycles <li> Titre : Vice-Maître de l’Aile de la Nuit </li> <li> Taille : 174cm </li> <li> Origine : Cité Voisine <li> Arme :  deux lames courtes jumelles : Les Serres Nocturnes <br> <br> Dans les couloirs obscurs de l’Aile de la Nuit, un simple murmure de son nom suffit à faire taire les conversations. Vice-Maître de l’organisation et bras droit du dirigeant suprême, Seraphine Ravenhart est considérée comme l’une des femmes les plus dangereuses d’Alestia. Grande, élégante et toujours parfaitement maîtrisée, elle dégage une présence froide et écrasante. Son regard semble constamment analyser les faiblesses de ceux qui l’entourent. Peu parlent en sa présence. Encore moins osent la contredire. <br> <br> Seraphine ne croit ni à la pitié, ni aux secondes chances. Pour elle, une recrue incapable met l’organisation en danger. Les faibles deviennent des failles, les hésitants provoquent des morts. C’est pourquoi les entraînements de l’Aile de la Nuit sont réputés pour leur brutalité. Les recrues qui échouent, trahissent ou montrent trop de peur disparaissent souvent sans laisser de trace. Et lorsque l’exécution doit être menée, Seraphine s’en charge elle-même. Ses deux lames jumelles, Les Serres Nocturnes, sont devenues le symbole silencieux de cette justice implacable. Rapides, précises et presque impossibles à voir dans l’obscurité, elles ne laissent que quelques secondes à leurs victimes avant la mort. <br> <br> Pourtant, cette cruauté ne vient pas d’un simple plaisir de tuer. Bien avant de devenir Vice-Maître, Seraphine n’était qu’une enfant née dans les bas-fonds d’une cité frontalière ravagée par la guerre et la famine. À l’âge de dix Cycles, elle assista à l’assassinat de sa famille lors du pillage de son quartier par des mercenaires. Cachée sous les décombres de sa maison en flammes, elle survécut seule pendant plusieurs jours au milieu des ruines et des cadavres. Là où beaucoup auraient perdu toute volonté de vivre, elle continua de lutter avec une rage silencieuse. <br> <br> C’est au cœur de ces ruines qu’elle fut découverte par Valcar Kaedryn. Encore aux débuts de L’Aile de la Nuit, il voit en Seraphine la plus grande arme et pilier pour construire son organisation criminelle. Alors que ses hommes fouillaient la cité détruite, ils trouvèrent la jeune Seraphine cachée sous des poutres effondrées, tenant un simple couteau rouillé face à des assassins entraînés. Tandis que les soldats souhaitaient l’écarter, Valcar leur ordonna de reculer. Il aurait déclaré ce jour-là : <br> <br> « Regardez ses yeux. Cette enfant n’a déjà plus peur de la mort. » <br> <br> Là où d’autres voyaient une survivante condamnée, Valcar aperçut un potentiel exceptionnel. Il décida alors de la ramener avec lui. Cependant, l’Aile de la Nuit n’était pas un refuge. Seraphine ne reçut ni affection, ni douceur. Elle fut façonnée comme une arme à travers des Cycles d’entraînements impitoyables, de privations, de combats à mort entre apprentis et de missions suicides. Beaucoup moururent. Seraphine survécut. Non seulement elle survécut, mais elle surpassa tous les autres. <br> <br> Au fil des Cycles, Valcar devint bien plus qu’un simple supérieur. Il fut son mentor, celui qui forgea son sang-froid, sa discipline et sa vision du monde. Seraphine développa alors une conviction absolue : <br> <br> « La faiblesse tue davantage que les lames. » <br> <br> Cette phrase devint le fondement même de sa philosophie. Aujourd’hui encore, malgré sa réputation terrifiante, la plupart des membres de l’Aile de la Nuit lui vouent une loyauté presque fanatique. Car derrière son apparente cruauté se cache une vérité que peu comprennent : chaque décision qu’elle prend vise à empêcher l’organisation de sombrer dans le chaos et la destruction qu’elle a elle-même connus durant son enfance. <br> <br> Mais cela ne la rend pas moins monstrueuse aux yeux du royaume. Pour beaucoup, Seraphine Ravenhart n’est pas une femme. Elle est l’ombre même de l’Aile de la Nuit. <br> <br> <br> <br>"
        liste.innerHTML = ""
    }
    else if (arg === "generaux") {
        media.innerHTML = `
        <div class="deux_images">
            <img id="photo_vault" src="Généraux Kael Veyron & Darius Varkhan.png" alt="">
            <img class="image_secondaire" src="Le général de l'Aile de la Nuit.png" alt="">
            <img class="image_secondaire" src="Diovault.png" alt="">
        </div>
    `
        texte.innerHTML = "<h2 style='font-size: 30px;'>🔵 Général Kael Veyron </h2>Spécialité: Stratégie & opérations clandestines <br> <br> Froid, méthodique et calculateur, Kael Veyron est l'un des esprits stratégiques les plus redoutables de l'Aile de la Nuit. Il possède une remarquable capacité à anticiper les mouvements de ses adversaires et à exploiter leurs faiblesses avant même qu'ils ne comprennent qu'ils sont pris pour cible. <br> <br> Contrairement aux généraux privilégiant la force brute, Veyron favorise l'infiltration, le renseignement, la manipulation et les opérations chirurgicales. Il est notamment chargé des missions nécessitant une discrétion absolue, l'identification de cibles sensibles et leur élimination lorsque la situation l'exige. <br> <br>Il est à l'origine de la Mission Galactic, conçue avec le Général Darius Varkhan. Là où Varkhan apporte la puissance militaire et l'expérience du combat, Veyron en définit la stratégie, les objectifs et les opérations clandestines nécessaires à sa réussite. <br> <br> <strong>« Une bataille ne se gagne pas lorsque les épées se croisent. Elle se gagne bien avant. » </strong><br><br> Rôle dans Mission Galactic : Architecte stratégique de l'opération." +
            "<h2 style='font-size: 30px;'>🔴 Général Darius Varkhan</h2>Spécialité: Force militaire & opérations offensives <br> <br> Darius Varkhan représente la puissance militaire brute de l’Aile de la Nuit. Vétéran de nombreux affrontements, il est l'un de ses combattants les plus expérimentés. Là où certains généraux privilégient la stratégie, la manipulation ou l'infiltration, Darius est celui que l'organisation envoie lorsque les négociations ont échoué et que la force devient inévitable. <br> <br> Il ne cherche pas à éviter le conflit. <br> <br> Il cherche à le gagner. <br> <br> Sa brutalité n'est cependant pas celle d'un homme incontrôlable. Darius est un militaire discipliné, méthodique et extrêmement patient. Il sait attendre le moment où une intervention directe provoquera le maximum de dégâts chez l'adversaire. Lorsqu'il reçoit une mission, il ne se demande pas si elle sera difficile. Il cherche simplement combien de force sera nécessaire pour l'accomplir. <br> <br> <strong>« Quand l'ombre ne suffit plus, envoyez-moi. »</strong> <br> <br> L'homme que personne n'a vu... <br> <br> Mais ce que personne au sein de l'armée d'Alestia ne sait, c'est que Darius Varkhan n'y existe officiellement pas. <br> <br> Il est infiltré depuis suffisamment longtemps pour avoir effacé toute trace permettant de relier son identité à l'Aile de la Nuit. Il ne porte aucun symbole de l'organisation, ne communique jamais ouvertement avec elle et ne laisse derrière lui aucun élément permettant de révéler sa véritable appartenance. <br> <br> Pour l'armée d'Alestia, il n'est donc pas Darius Varkhan. <br> <br> Personne ne connaît son véritable visage. <br> <br> Il évolue parmi les soldats, et obtient un poste lui permettant de se rapprocher d'Arkhavel Dorn et de le conseiller. Il observe leurs méthodes, leurs formations, leurs chaînes de commandement et leurs capacités militaires. Il recueille des informations sans jamais donner l'impression d'en chercher. <br> <br> Son infiltration est d'autant plus dangereuse qu'il ne se comporte pas comme un espion. <br> <br> Il se comporte comme un militaire parfaitement intégré. <br> <br> Il apprend. <br> <br> Il attend. <br> <br> Et il transmet.<br> <br><strong>La Mission Galctic</strong> <br> <br>Darius joue également un rôle majeur aux côtés du Général Kael Veyron dans la préparation de la Mission Galctic. <br> <br> Kael Veyron apporte la stratégie, l'analyse et la capacité à déterminer comment atteindre l'objectif avec le minimum de risques. <br> <br> Darius, lui, représente ce qui arrive lorsque cette stratégie nécessite une intervention militaire. <br> <br> Les deux généraux sont donc complémentaires. <br> <br> Kael prépare la guerre. <br> <br> Darius sait comment la mener. <br> <br>Cette collaboration permet à l'Aile de la Nuit de préparer la Mission Galctic en disposant à la fois d'une vision stratégique de la situation et d'une connaissance directe de l'armée d'Alestia. <br> <br> Et Darius possède un avantage que Kael ne peut pas avoir : <br> <br> il est déjà à l'intérieur. <br> <br> Pendant qu'Alestia pense préparer ses forces pour faire face à une menace extérieure, l'un des hommes capables de participer à cette préparation travaille secrètement pour l'ennemi. <br> <br> C'est ce qui fait de Darius Varkhan une menace particulièrement dangereuse. <br> <br> L'armée d'Alestia ne cherche pas Darius Varkhan. <br> <br> Elle ignore même qu'elle devrait le chercher." +
            "<h2 style='font-size: 30px;'>⚫ Général Dominicius Ivari </h2> Spécialité : Recrutement & opérations de terrain <br> <br> Froid, brutal et calculateur, Dominicius Ivari est un Général de l’Aile de la Nuit réputé pour son instinct exceptionnel lorsqu’il s’agit d’identifier des individus au potentiel hors du commun. Il sait reconnaître les survivants, les combattants et les esprits capables de s’élever au sein de l’organisation. <br> <br> C’est lui qui découvre Vault, alors âgé de seulement 12 Cycles, au lendemain de l’opération de répression menée par l’armée royale dans les quartiers de Saint-Verneuil. Alors que les autres ne voient qu’un enfant perdu au milieu des ruines et du chaos, Dominicius remarque immédiatement son instinct de survie, sa détermination et ses capacités hors du commun. <br> <br> Convaincu que cet enfant pourrait devenir un élément exceptionnel, il décide de l’intégrer à l’Aile de la Nuit. Il devient ainsi indirectement à l’origine de l’ascension de Vault au sein de l’organisation, même s’il ne pouvait encore imaginer l'importance que celui-ci finirait par prendre. <br> <br> <strong>« Certains naissent dans l’ombre. D’autres doivent apprendre à y survivre. » </strong><br><br>Rôle dans l’histoire de Vault : Celui qui a découvert son potentiel et l’a fait entrer dans l’Aile de la Nuit." +
            "<h2 style='font-size: 30px;'> 🟢 Général Diovault</h2> Spécialité : Brutalité militaire & suprématie au combat <br> <br> Diovault est considéré comme le meilleur général de Valcar. Là où certains officiers se distinguent par leur intelligence tactique, leur capacité d'anticipation ou leur maîtrise des opérations complexes, Diovault s'impose par une qualité que peu d'hommes peuvent prétendre posséder : une supériorité militaire écrasante sur le champ de bataille.<br> <br> Il n'est pas simplement un général puissant.<br> <br> Il est celui que Valcar peut envoyer lorsque la victoire ne doit souffrir d'aucune incertitude.<br> <br> Son nom inspire autant la crainte chez ses ennemis que le respect parmi les soldats placés sous son commandement. Les batailles qu'il mène ne se résument pas à des affrontements entre deux armées. Elles deviennent des démonstrations de force au cours desquelles Diovault cherche à briser non seulement les lignes adverses, mais également la volonté de ceux qui osent lui résister.<br> <br> Il ne cherche pas à impressionner.<br> <br> Il cherche à écraser.<br> <br> Sa brutalité n'est ni impulsive ni désordonnée. Diovault possède une compréhension redoutable de la guerre et sait parfaitement quand frapper, où concentrer ses forces et jusqu'où pousser ses hommes pour obtenir la victoire. Il ne gaspille pas ses soldats dans des assauts inutiles, mais lorsqu'il estime qu'une offensive est nécessaire, il ne laisse aucune place à l'hésitation.<br> <br> Pour lui, la guerre n'est pas un exercice de démonstration.<br> <br> C'est une confrontation dont un seul camp doit sortir victorieux.<br> <br> <strong>« La victoire ne se négocie pas. Elle s'impose. »</strong><br> <br> <strong>Le meilleur général de Valcar...</strong>**<br> <br> Diovault n'a pas obtenu sa réputation grâce à son rang, à son nom ou à la faveur d'un souverain. Sa position repose sur ce qu'il est capable d'accomplir lorsque les armes parlent.<br> <br> Il connaît la violence des affrontements, les conséquences d'une offensive mal préparée et le prix que représente chaque décision prise sur le champ de bataille. Cette expérience ne l'a pas rendu plus clément. Elle l'a rendu plus efficace.<br> <br> Là où d'autres généraux peuvent hésiter devant une position fortifiée, une armée supérieure en nombre ou un adversaire particulièrement dangereux, Diovault évalue les obstacles et détermine la manière de les détruire.<br> <br> Il ne confond pas courage et témérité.<br> <br> Il sait qu'un général incapable de maîtriser sa propre armée ne mérite pas de la commander. Ses ordres sont directs, ses exigences implacables et sa discipline sévère. Il attend de ses soldats qu'ils accomplissent leur devoir, quelles que soient les difficultés rencontrées.<br> <br> Ceux qui servent sous ses ordres savent qu'il ne tolère ni l'incompétence répétée ni la lâcheté lorsque la situation exige de tenir une position. En contrepartie, il ne demande jamais à ses hommes de supporter une épreuve qu'il ne serait pas lui-même prêt à affronter.<br> <br> Diovault ne commande pas depuis un endroit où le danger ne peut l'atteindre.<br> <br> Il avance avec ses forces.<br> <br> Il affronte la résistance.<br> <br> Et lorsque la bataille atteint son paroxysme, il devient souvent le point autour duquel toute l'offensive s'organise.<br> <br> <strong>Il ne se contente pas de diriger la guerre.</strong><br> <br> <strong>Il en devient l'instrument le plus redoutable.</strong>**<br> <br> <strong>La brutalité comme doctrine</strong> <br> <br> Pour Diovault, une guerre prolongée est souvent le signe qu'un adversaire conserve encore la capacité de résister. Tant que cette capacité existe, la victoire demeure incomplète.<br> <br> Il privilégie donc les offensives capables de provoquer une rupture décisive : concentrer la puissance sur un point faible, désorganiser les formations ennemies, éliminer leurs possibilités de renfort et empêcher leurs commandants de reprendre le contrôle de la situation.<br> <br> Sa brutalité se manifeste autant dans ses méthodes que dans les résultats qu'il exige.<br> <br> Il ne cherche pas nécessairement à multiplier les victimes. Il cherche à rendre toute résistance inutile.<br> <br> Une armée qui perd sa cohésion, ses communications et sa confiance en ses propres officiers peut être vaincue avant même que ses dernières lignes ne cèdent. Diovault le comprend mieux que la plupart de ses contemporains.<br> <br> Lorsqu'il prend le commandement d'une opération, il ne considère pas les premières victoires comme une raison de ralentir. Il exploite les faiblesses révélées par chaque affrontement et accentue la pression jusqu'à ce que l'ennemi ne puisse plus rétablir une défense cohérente.<br> <br> Il ne laisse pas volontairement à son adversaire le temps de se reconstruire.<br> <br> Il ne lui offre pas une seconde bataille dans les conditions qu'il aurait choisies lui-même.<br> <br> Et il ne confond jamais la pitié avec une obligation militaire.<br> <br> Pour ses ennemis, affronter Diovault signifie se préparer à une guerre menée sans concession.<br> <br> Pour Valcar, cela signifie disposer d'un général capable de transformer une supériorité militaire en victoire concrète.<br> <br> <strong>Le général que l'on envoie pour gagner\</strong>**<br> <br> Tous les généraux ne remplissent pas la même fonction.<br> <br> Certains préparent les campagnes. D'autres organisent les approvisionnements, négocient les alliances ou élaborent les stratégies qui permettront à une armée de prendre l'avantage.<br> <br> Diovault représente l'étape où ces décisions doivent devenir réalité.<br> <br> </br>Lorsque les plans sont établis, lorsque les objectifs sont définis et lorsque les forces sont prêtes à intervenir, il est celui qui transforme les intentions en résultats.<br> <br> Sa valeur ne repose pas uniquement sur sa force personnelle, mais sur sa capacité à imposer une direction à des milliers de soldats et à maintenir une offensive malgré la résistance rencontrée.<br> <br> Il sait que la puissance d'une armée ne se mesure pas seulement au nombre de ses combattants. Elle dépend également de leur discipline, de leur coordination et de leur confiance dans celui qui les commande.<br> <br> C'est précisément sur ces éléments que Diovault fonde son autorité. <br><br>Il exige une obéissance absolue dans l'action, mais ses décisions ne reposent pas sur la seule intimidation. Ses soldats savent qu'il connaît la guerre, qu'il comprend les risques et qu'il est capable de prendre les décisions difficiles que d'autres préféreraient éviter. <br> <br>Il ne promet pas une victoire facile.<br> <br>Il exige les moyens de la remporter.<br> <br>Et lorsqu'il reçoit le commandement d'une armée, ses adversaires doivent envisager une possibilité particulièrement inquiétante : leur ennemi ne reculera pas simplement parce que le prix de la victoire devient élevé.<br> <br>**La différence entre un général et le meilleur général**<br> <br>Diovault ne prétend pas que toutes les batailles peuvent être gagnées.<br> <br> Il considère simplement qu'un général digne de son rang doit savoir reconnaître celles qui peuvent l'être, identifier ce qui empêche la victoire et prendre les décisions nécessaires pour supprimer ces obstacles. <br> <br> Là où certains voient une ligne ennemie infranchissable, il cherche le point où elle finira par céder. <br> <br> Là où d'autres redoutent une bataille sanglante, il calcule les sacrifices nécessaires pour obtenir un résultat décisif. <br> <br> Là où un commandant ordinaire cherche à préserver sa réputation, Diovault cherche à préserver la capacité de Valcar à imposer sa volonté. <br> <br> Sa réputation ne signifie pas qu'il est invincible. Elle signifie que ceux qui l'affrontent ne peuvent se permettre de le sous-estimer. <br> <br> Car Diovault ne se bat pas pour prouver qu'il est le plus fort. <br> <br>Il se bat pour que son adversaire n'ait plus les moyens de contester sa supériorité. <br><br><strong>Et c'est pour cette raison qu'il demeure le meilleur général de Valcar.</strong>"

    }
    else if (arg === "mission_galactic") {
        media.innerHTML = ` <div class="deux_images">
        <video id="photo_vault" controls autoplay>
            <source src="Mission_galactic.mp4" type="video/mp4">
                .
        </video>
        <img class="image_secondaire" src="Mission ''Galactic''.png" alt="">`
        texte.innerHTML = `
        La Mission Galactic fut ordonnée par deux des quatre généraux de L’Aile de la Nuit. L’objectif de l’opération était de récupérer les plans de construction d’une arme secrète développée par la royauté. Cette arme portait le nom de : ''Aptos II ''. Une arme de destruction massive dont l’existence avait été révélée à l’organisation grâce à son réseau d’espions infiltrés. <br> <br>
        La première étape consistait à identifier l’emplacement exact des plans. Les espions de L’Aile de la Nuit réussirent cette mission avec précision. Les plans étaient conservés dans une installation liée au congrès de recherche militaire royal.
        <br> <br> 
        La deuxième étape consistait à créer une diversion de vaste ampleur, les deux généraux organisèrent une attaque massive contre le congrès de recherche militaire royal. Cette attaque avait pour seul but de créer le chaos et détourner l’attention.
        <br> <br>
        Alors que l’attaque massive contre le Congrès de Recherche Militaire Royal fait rage à l’extérieur, Vault parvient à s’infiltrer dans le bâtiment afin de récupérer les plans de construction de l’arme secrète « Aptos II ».
        <br><br>
        Après avoir progressé à travers l’installation, Vault atteint finalement la zone où sont conservés les documents. Il parvient à mettre la main sur les plans et les dissimule avec lui. Sa mission est presque terminée. Il ne lui reste plus qu’à quitter le bâtiment.
        <br><br>
        Mais alors qu’il brise et saute par une fenêtre, Vault se retrouve soudainement face à un haut membre de l’armée royale : Arkhavel Dorn, un vétéran réputé pour sa maîtrise exceptionnelle du combat rapproché.
        <br><br>
        Les deux hommes s’arrêtent. Ils se fixent silencieusement. Dorn reste parfaitement immobile, son épée tenue verticalement devant lui, la pointe reposant contre le sol. Vault, lui, garde son sabre dans son fourreau.
        <br><br>
        Pendant près de deux minutes, aucun des deux ne fait le moindre mouvement. Le silence contraste avec le chaos qui règne à l’extérieur du bâtiment. Les explosions et les affrontements résonnent au loin, mais de ce côté-là, les deux combattants semblent complètement isolés du reste du monde.
        <br><br>
        Vault comprend rapidement que son adversaire sait exactement pourquoi il est ici. Et surtout, Dorn sait qu’il possède les plans.
        <br><br>
        Finalement, Vault se décide à dégainer.
        <br><br>
        À cet instant, Dorn adopte immédiatement une posture de combat. Le duel commence.
        <br><br>
        L’affrontement est d’une intensité exceptionnelle. Vault, pourtant habitué aux combats rapprochés, se retrouve confronté à un adversaire dont l’expérience et la maîtrise de l’épée dépassent largement ce qu’il avait anticipé.
        <br><br>
        Les deux combattants échangent des coups rapides et précis. Les lames s’entrechoquent dans une succession de mouvements fulgurants. Aucun des deux ne veut céder de terrain.
        <br><br>
        Mais progressivement, Arkhavel Dorn prend l’avantage. Vault tente de résister, multipliant les esquives et les contre-attaques, mais Dorn parvient à lire chacun de ses mouvements.
        <br><br>
        Au cours d’un échange particulièrement violent, Dorn porte finalement un coup au visage de Vault. La lame atteint sa joue et y provoque une profonde entaille.
        <br><br>
        Vault recule sous l’impact. C’est la première blessure grave qu’il reçoit au cours de sa vie. Cette marque restera définitivement gravée sur son visage.
        <br><br>
        Malgré la douleur, Vault refuse d’abandonner. Mais il comprend désormais une chose : il ne peut pas vaincre Dorn dans un affrontement direct.
        <br><br>
        Les plans d’Aptos II sont déjà en sa possession. Son objectif n’est plus de gagner, c’est de survivre et de sortir du bâtiment.
        <br><br>
        Vault profite d’un bref instant d’ouverture pour rompre le combat et prendre ses distances. Dorn se lance immédiatement à sa poursuite, refusant de le laisser s’échapper.
        <br><br>
        Arrivé dans une zone plus dégagée, Vault comprend qu’il ne pourra pas distancer son poursuivant. Il sort alors un petit dispositif de sa tenue : un gaz de dissimulation.
        <br><br>
        Vault l’active. Un épais nuage se répand rapidement dans la zone, brouillant la visibilité et masquant complètement sa position.
        <br><br>
        Dorn tente de retrouver sa trace à travers le nuage, mais Vault a déjà disparu.
        <br><br>
        Profitant de la confusion, Vault atteint une sortie et quitte le bâtiment avec les plans d’Aptos II. Quelques instants plus tard, il disparaît dans la nuit.
        <br><br>
        Dorn reste seul au milieu du bâtiment, comprenant qu’il vient de laisser échapper l’un des agents les plus dangereux qu’il ait jamais affrontés.
        <br><br>
        Le duel est terminé.
        <br><br>
        Mais pour Vault, cette rencontre laissera une marque bien plus durable que la simple cicatrice sur son visage. Pour la première fois de sa vie, il vient de rencontrer un adversaire qu’il ne pouvait pas vaincre.
        <br><br>
        Et il n’oubliera jamais le nom d’Arkhavel Dorn.
        <br><br>
        Cependant, malgré le vol des plans, l’armée royale réussit tout de même à finaliser la construction de la bombe « Aptos II ».
        <br><br>
        Ce qui signifie que le royaume possède désormais une arme capable de détruire une ville ou une cité entière.
        `;
        liste.innerHTML = ""
    }
    else if (arg === "mission_valenor") {
        media.innerHTML = `<div class="deux_images">
        <video id="photo_vault" controls autoplay>
            <source src="Vault VS Kaelan Valenor.mp4" type="video/mp4">
                .
        </video>
         <img id="photo_vault" src="Kaelan Valenor Prince portrait.png" alt="">
        </div>`
        texte.innerHTML = "Mission : Valenor <br> <br> Après avoir entendu parler des exploits de Vault lors de la Mission Galactic, Kaedryn Valcar comprend qu’il tient peut-être enfin l’homme capable d’accomplir une mission d’une importance capitale. Jusqu’à présent, ses ambitions contre la monarchie d’Alestia n’étaient encore que les prémices d’un projet plus vaste. Désormais, il est prêt à mettre en œuvre son plan final : faire tomber la monarchie alestienne de l’intérieur en éliminant son futur souverain. <br> <br> La cible est désignée : Kaelan Valenor, héritier du trône d’Alestia. Sa disparition provoquerait un choc considérable au sein du royaume. Elle fragiliserait la monarchie, bouleverserait la succession et pourrait créer suffisamment de chaos pour permettre à Kaedryn de poursuivre son véritable objectif. Pour cette mission, il ne cherche pas simplement un assassin capable de tuer dans l'ombre. Il veut quelqu’un capable d’affronter directement l’héritier si la situation l’exige. <br> <br> Vault reçoit alors sa nouvelle mission. <br> <br> Lorsqu’il retrouve Kaelan, le combat commence rapidement. Le duel à l’épée est violent et précis. Pourtant, après seulement quelques échanges, Vault comprend que quelque chose ne correspond pas à ce qu’il avait imaginé. Kaelan bloque ses attaques avec une maîtrise remarquable et répond à chacune de ses offensives. Aucun des deux ne parvient réellement à prendre l’ascendant sur l’autre. <br> <br> Vault cesse alors de chercher une victoire rapide et commence à mesurer la puissance de son adversaire. Il observe ses mouvements, sa vitesse, ses réflexes et la force de ses attaques. Plus le combat avance, plus une conclusion s’impose à lui : Kaelan Valenor possède exactement le niveau nécessaire pour lui tenir tête. <br> <br> Pour Vault, le constat est clair. <br> <br> Kaelan Valenor est son égal. <br> <br> Cette découverte ne remet pourtant pas en cause la mission. Vault sait qu’il est capable de tuer Kaelan, mais il sait également que l’inverse est tout aussi vrai. Il ne fait donc plus face à une simple cible vulnérable, mais à un adversaire capable de mettre sa propre vie en jeu. <br> <br> Cependant, Vault connaît également l’existence d’un homme dont la puissance dépasse la leur : Arkhavel Dorn. Dans son esprit, la hiérarchie devient évidente : Arkhavel Dorn > Kaelan Valenor = Vault. Cette information pourrait devenir déterminante pour la suite du plan de Kaedryn, car éliminer l’héritier ne signifierait pas pour autant que la monarchie serait sans défense. <br> <br> Lorsque Vault fait finalement son rapport à Kaedryn, ce dernier attend de savoir si l’héritier est mort. La réponse est négative. Pourtant, Vault ne considère pas cela comme un échec. Il a obtenu quelque chose de bien plus précieux : une mesure précise de la puissance de Kaelan. <br> <br> Si Vault ne considère pas sa mission comme un échec, Seraphine Ravenhart si, elle ne supporte pas l'échec et encore moins que Kaedryn Valcar le lui fasse encore confiance. Pour cela elle voudrait lui imposer une mission en guise de seconde chance, dérober au Palais d'Astréon le Bracelet de la Création. Elle justifie cela auprès de Kaedryn comme une évidence pour la suite de la mission et qu'elle se chargerait personnellement d'aller au Lac de Glace pour s'emparer de la Bague de la Destruction garantissant une réussite des deux missions. <br> <br> La mission prend alors une nouvelle dimension. Kaedryn voulait éliminer l’héritier pour commencer à faire tomber la monarchie. Vault, lui, vient de découvrir que cet héritier n’est pas un simple symbole politique. <br> <br> Il est un combattant de son niveau. <br> <br> Et derrière lui se trouve quelqu’un de plus puissant encore. <br> <br> Arkhavel Dorn. <br> <br> La chute de la monarchie d’Alestia vient peut-être de commencer, mais Kaedryn comprend désormais qu'il devra affronter bien plus de résistance qu'il ne l'avait prévu."
        liste.innerHTML = ""
    }
    else if (arg === "missions") {

        media.innerHTML = `
        <div class="deux_images">
            <img id="photo_vault" src="L'Aile de la Nuit.png" alt="">
            <img class="image_secondaire" src="L'Aile de la Nuit (2).png.jpeg" alt="">
        </div>
    `

        texte.innerHTML =
            "Kaedryn Valcar n’a désormais plus qu’un seul objectif : faire tomber la monarchie d’Alestia." +
            "<br><br>" +

            "Convaincu que le royaume repose sur un pouvoir devenu corrupteur, il voit dans le projet Aptos II la preuve ultime que la Cour est prête à trahir l’héritage des Monts Astreyl pour conserver son autorité." +
            "<br><br>" +

            "La réussite de la mission Galactic marqua un tournant décisif. Au terme d’une infiltration menée par Vault, les plans complets d’Aptos II furent dérobés aux laboratoires royaux. Les révélations qu’ils contenaient confirmèrent les pires craintes de Kaedryn : l’arme exploitait directement le pouvoir du Bracelet de la Création afin de produire une force capable d’égaler les anciennes Déflagrations des Artéfacts." +
            "<br><br>" +

            "Pour Kaedryn Valcar, une telle arme ne pouvait exister. Craignant qu’Alaric IV ne condamne le royaume tout entier au nom de la survie de son trône, il prit une décision irréversible. Deux opérations furent alors ordonnées :" +
            "<br><br>" +

            "<h1><span onclick=\"secret('mission_I')\" style='cursor:pointer; color:rgb(255, 191, 72);'>I. L’Opération du Bracelet</span></h1>" +

            "<p>" +
            "Vault reçut pour mission d’infiltrer le Palais Royal d’Astréon afin de dérober le Bracelet de la Création." +
            "<br><br>" +
            "Protégé au cœur même des quartiers royaux, l’artefact est considéré comme l’un des objets les plus surveillés du royaume." +
            "<br><br>" +
            "Mais pour Kaedryn, le Bracelet devait disparaître avant qu’Aptos II ne puisse être activée." +
            "</p>" +

            "<h1><span onclick=\"secret('mission_II')\" style='cursor:pointer; color:#374276;'>II. L’Expédition du Lac de Glace</span></h1>" +

            "<p>" +
            "La gestion de cette mission est confiée à Séraphine Ravenhart." +
            "<br><br>" +
            "Son objectif : plonger dans les profondeurs du Lac de Glace afin d’y retrouver la Bague de la Destruction, disparue depuis des siècles." +
            "<br><br>" +
            "Selon les archives royales, l’artefact aurait été scellé au fond du lac après avoir provoqué des catastrophes incontrôlables lors des premiers conflits d’Alestia." +
            "<br><br>" +
            "Les eaux du Lac de Glace sont réputées mortelles. On raconte que ceux qui tentent d’atteindre les profondeurs entendent des voix, voient des silhouettes sous la glace… puis ne remontent jamais." +
            "<br><br>" +
            "Malgré cela, Séraphine accepta la mission sans hésitation." +
            "<br><br>" +
            "Car si Kaedryn parvient à réunir le Bracelet de la Création et la Bague de la Destruction, alors il pourra utiliser pleinement les pouvoirs du Bracelet de la Création, de la Bague de la Destruction ainsi que d’Aptos II pour réduire totalement à Néant la famille royale et tout ce qui la représente." +
            "</p>"

        liste.innerHTML = ""
    }

    else if (arg === "mission_I") {

        media.innerHTML = `
        <video id="photo_vault" controls poster="Mission_I.png">
            <source src="I. L’Opération du Bracelet.mp4" type="video/mp4">
                .
        </video>`
        texte.innerHTML = ""
        liste.innerHTML = ""
    }

    else if (arg === "mission_II") {

        media.innerHTML = `
        <video id="photo_vault" controls poster="Mission_II.png">
            <source src="II. L’Expédition du Lac de Glace.mp4" type="video/mp4">
                .
        </video>`

        texte.innerHTML = ""
        liste.innerHTML = ""
    }

    else if (arg === "arme") {
        media.innerHTML = `<img id="photo_vault" src="Vault armé.png" alt="">`
        texte.innerHTML = "Après le combat contre Aerkhavel Dorn, Vault comprit ses limites au corps à corps. Il choisit alors de s’équiper d’un rifle, une arme capable de rétablir l’équilibre face à des adversaires bien plus dangereux dans la mêlée."
        liste.innerHTML = ""
    }
    else if (arg === "QG") {
        media.innerHTML = `
            <img id="photo_vault" src="QG secret de l'aile de la nuit.png" alt="">
        `
        texte.innerHTML = "<strong style='font-size: 30px;'> Le Sanctuaire de l’Aile de la Nuit — Sanctuaire Noctis </strong> <br> <br> Caché à l’abri des regards de la Couronne, dans les profondeurs d’immenses cavernes oubliées sous Alestia, le quartier général de l’Aile de la Nuit est connu sous le nom de <strong> Sanctuaire Noctis </strong> . Peu connaissent son emplacement exact, et ceux qui le découvrent ne quittent généralement jamais les lieux. Enfoui sous les terres du royaume, loin des cités et de la lumière du jour, ce sanctuaire constitue le cœur même de l’organisation. <br> <br> Construit au sein d’un gigantesque réseau souterrain traversé par des rivières obscures et des cascades éternelles, le Sanctuaire Noctis ressemble davantage à une cité interdite qu’à une simple forteresse. D’immenses arches gothiques dominent les lieux, tandis que des flammes bleues éclairent faiblement les ponts de pierre et les galeries noyées dans l’ombre. Au centre du sanctuaire se dresse la grande porte noire marquée de l’emblème ailé de l’Aile de la Nuit, symbole de l’autorité absolue exercée par Valcar Kaedryn et ses dirigeants. <br> <br> L’eau omniprésente possède également une valeur symbolique. Dans la doctrine de l’Aile de la Nuit, les profondeurs représentent le silence, le secret et la survie. Chaque membre apprend que la surface est le monde des royaumes et des mensonges… tandis que l’obscurité révèle la véritable nature des hommes. <br> <br> Le Sanctuaire Noctis n’est pas uniquement un repaire criminel. C’est une véritable cité souterraine où vivent assassins, espions, stratèges et recrues formées dès leur plus jeune âge dans une discipline impitoyable. Chaque couloir, chaque passerelle et chaque salle ont été pensés pour protéger les secrets de l’organisation. Dans ces profondeurs règne une loi simple : la faiblesse n’a pas sa place. <br> <br> C’est également dans ces ténèbres que réside Seraphine Ravenhart, l’ombre silencieuse du Sanctuaire. Pour beaucoup, sa présence seule suffit à rappeler ce qu’est réellement l’Aile de la Nuit : une organisation née du secret, forgée par la peur et maintenue par une loyauté absolue. <br> <br> <strong style='font-size: 30px;'> Une forteresse vivante </strong> <br> <br> Des recrues y sont entraînées dès leur plus jeune âge. Des assassins, espions, mercenaires et stratèges y vivent dans une discipline absolue. Les ponts de pierre et les canaux servent autant au transport qu’à la défense, tandis que les salles supérieures accueillent les dirigeants de l’organisation. <br> <br> Au centre du sanctuaire de l’Aile de la Nuit siège Valcar Kaedryn, entouré de ses plus fidèles commandants, dont Seraphine Ravenhart. <br> <br> Selon certaines rumeurs, les profondeurs sous le sanctuaire continueraient encore bien plus loin sous les montagnes d’Alestia, vers des ruines bien plus anciennes que l’organisation elle-même. <br> <br> <br> <br>"
        liste.innerHTML = ""
    }
    else if (arg === "vault") {
        media.innerHTML =
            `<h1>Vault</h1>
        <video id="photo_vault" controls poster="Vault_sabre.jpeg">
            <source src="Vault.mp4" type="video/mp4">
                .
        </video>`
        texte.innerHTML = ""
        liste.innerHTML = `<ul id="fiche_lore">
            <li>Nom : LATIN</li>
            <li>Prénom : Valentin</li>
            <li>Pseudonyme : Vault</li>
            <li>Âge : 24 Cycles</li>
            <li>Taille : 180 cm</li>
            <li>Genre : Masculin</li>
            <li>Origine : <a href="#" class="lien-lore" onclick="secret('saint-verneuil'); return false;">Saint-Verneuil</a> </li>
            <li>Secret : <a href="#" class="lien-lore" onclick="secret('Monts-Astreyl'); return false;">Élu</a> </li>
        </ul>`
    }
    else if (arg === "saint-verneuil") {
        media.innerHTML = `
        <h1>Saint-Verneuil</h1>
         <div class="images-saint-verneuil">
        <img class="images-saint-verneuil_paisible" src="Saint-Verneuil.png" alt="">
        <img src="La ville sombre de Saint-Verneuil.png" alt="">
        </div>
    `;
        texte.innerHTML = "";
        liste.innerHTML = "";
    }
    else if (arg === "Monts-Astreyl") {
        media.innerHTML = `
        <h1>La Naissance d'une Puissance Semi-Divine</h1>
          <video id="photo_vault" controls poster="Monts Astryel.png">
            <source src="Choix des Monts.mp4" type="video/mp4">
                .
        </video>
    `;
        texte.innerHTML = `<h2>Vault — L’Ascension de l’Élu</h2>

        Depuis le combat de la Mission Galactic face à Arkhavel Dorn, Vault n’est plus tout à fait le même. 
        <br> <br>
        Après cet affrontement, Vault fut choisi par les Monts et reçut une puissance divine. Il entreprit alors de gravir les Monts Astreyl afin de découvrir jusqu’où cette force pouvait le mener. Au sommet, les montagnes lui révélèrent une puissance qui dépassait les limites de son humanité.
        <br> <br>
        Vault comprit alors qu’il n’était plus un simple mortel. Il était devenu un demi-dieu, capable de mourir malgré cette ascension divine. Une vérité qu’il est le seul à avoir comprise.
        <br> <br>
        Les Monts Astreyl ne lui accordent cependant pas librement leurs pouvoirs. Ils décident eux-mêmes du moment où Vault peut accéder à cette puissance, faisant de son ascension un don autant qu'une épreuve.
        <br> <br>
        Durant cette ascension, Vaelith était présente. La déesse observa silencieusement la transformation de Vault, témoin d’un événement dont lui seul mesure véritablement la portée.
        <br> <br>
        Depuis ce jour, Vault porte en lui une puissance qui pourrait bouleverser l’équilibre d’Alestia. Mais tant qu’il garde le silence sur sa véritable nature, le royaume ignore qu’un nouvel être divin est né au sein de l’Aile de la Nuit.
        `;
        liste.innerHTML = "";
    }
}
