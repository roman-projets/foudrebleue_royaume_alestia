let state = 'creation';

function divinity(clik) {
    const img_center = document.querySelector("#contenu img")
    const title = document.querySelector("#contenu h1")
    const texte = document.querySelector("#contenu p")

    let action = clik;

    if (clik === 'toggle') {
        action = state;

        state =
            (state === 'creation') ? 'destruction' :
                (state === 'destruction') ? 'les_deux' :
                    'creation';
    }

    if (action === 'creation') {
        img_center.src = "Bracelet de la création.png"
        title.innerHTML = "BRACELET DE LA CRÉATION"
        texte.innerHTML = "Artefact lié aux Monts d'Astreyl <br> Né de la première lumière touchant le sommet d'Astreyl, <br> ce bracelet renferme le souffle de la création. <br> Il inspire, il élève, il rappelle que toute chose <br> peut naître, même au cœur des ténèbres. <br> <br> Forgé à partir des premières pierres bleues apparues sur les sommets d’Astreyl, il représente le souffle originel du monde. Aujourd’hui, le bracelet est conservé dans l’une des salles les plus secrètes et protégées du palais royal d’Aurélion. Son existence n’est pas cachée au peuple ; au contraire, beaucoup voient sa présence comme une garantie ultime pour le royaume. Si une catastrophe devait frapper Alestia, le roi pourrait théoriquement utiliser le Bracelet afin de sauver le royaume. Pourtant, aucun souverain ne l’a jamais utilisé. <br> <br> Le Bracelet de la Création possède un pouvoir presque sans limite. Il permet de créer la matière, les métaux, les flammes, les structures, les armes ou même des paysages entiers. Cependant, une règle absolue existe : il lui est impossible de créer une forme de vie. Aucun organisme vivant, aucune âme et aucune conscience ne peuvent naître de son pouvoir. Plus les Monts reconnaissent la dignité de son porteur, plus le Bracelet libère d’énergie. Entre les mains d’une personne ordinaire, il pourrait créer une simple arme ; entre celles d’un élu reconnu par les Monts, il pourrait reconstruire une ville entière."
        img_center.classList.remove("grande-image");
    }
    else if (action === 'destruction') {
        img_center.src = "Bague de la destruction.png"
        title.innerHTML = "BAGUE DE LA DESTRUCTION"
        texte.innerHTML = "Artefact lie aux Monts d'Astreyl <br> <br> Forgée dans les entrailles d'Astreyl, là où le chaos sommeille, <br> cette bague canalise l'essence brute de la destruction. <br> Elle ne corrompt pas celui qui la porte. <br> Elle révèle simplement ce qui sommeillait déjà en lui. <br> <br> Là où le Bracelet donne naissance à la matière, la Bague efface toute chose de l’existence. Elle fut autrefois scellée au fond du Lac de Glace, situé au pied des Monts Astreyl. Les profondeurs du lac de Glace sont trop peu connu et tout un tas de rumeurs tournent autour de lui. Peu de personnes osent s'en approcher. La Bague permet de détruire absolument tout : la matière, les armes, les murailles, les autres artefacts magiques et même les organismes vivants. Aucune défense connue n’est capable d’arrêter totalement son pouvoir. <br> <br> Comme pour le Bracelet, la puissance de la Bague dépend du jugement des Monts. Plus son porteur est reconnu digne, plus l’énergie destructrice devient immense. Malgré cela, la simple existence de la Bague continue d’inquiéter les érudits et les souverains d’Alestia, car beaucoup craignent qu’un jour quelqu’un retrouve son emplacement."
        img_center.classList.remove("grande-image");

    }
    else if (action === 'les_deux') {
        img_center.classList.add("grande-image");
        img_center.src = "Bague de la destruction & Bracelet de la création détaillées.png"
        title.innerHTML = "L'ÉQUILIBRE D'ASTREYL"
        texte.innerHTML = ""
    }
    else if (action === 'montagne') {
        img_center.src = "Monts Astryel.png"
        title.innerHTML = "LEGENDE VIVANTE"
        texte.innerHTML = "Les Monts Astreyl sont considérés comme le cœur ancien d’Alestia. Bien avant la construction d’Aurélion et l’apparition des premières dynasties royales, les peuples vivant autour des montagnes racontaient déjà que les Monts possédaient une conscience propre. Ils ne parlent presque jamais directement, mais ils observent, jugent et reconnaissent certaines personnes à travers des signes que seuls quelques initiés savent interpréter. Contrairement aux croyances populaires, les Monts ne choisissent pas selon le sang, la richesse ou la puissance. Ils jugent une notion bien plus complexe : la dignité. <br> <br> La dignité, selon les anciennes légendes d’Astreyl, ne signifie pas simplement être bon ou juste. Les Monts évaluent la capacité d’une personne à porter un fardeau, à résister à la corruption, à protéger les autres malgré la peur et à agir même lorsque le sacrifice semble inévitable. Personne ne connaît réellement tous leurs critères, pas même Vinicius, l’ultime gardien des secrets des Monts Astreyl. Il est le dernier désigné par l'ancien sage et Astreyl. Aisni, il veille sur les connaissances anciennes et tente de comprendre les signes laissés par les montagnes, mais même lui affirme que les Monts restent impossibles à prévoir."
        img_center.classList.remove("grande-image");
    }
    else if (action === 'profanation') {
        img_center.src = "Jugement des monts astreyl 1.png"
        title.innerHTML = "Profanation d'Astreyl"
        texte.innerHTML = "Dans les anciennes langues d’Alestia, défier les Monts est appelé une Profanation d'Astreyl. Cela peut prendre plusieurs formes : désobéir à un ordre transmis par les Monts, utiliser les artefacts contre leur volonté ou tenter de tromper leur jugement. Les légendes racontent que chaque affront laisse une marque invisible sur l’âme de celui qui l’a commis, et qu’aucun profanateur n’a jamais trouvé une fin paisible. <br> <br> Depuis des millénaires, la lignée royale des Valenor règne sur Alestia. Pourtant, malgré leur ancienneté et leur pouvoir, jamais les Monts n’avaient reconnu un seul membre de cette famille comme héritier légitime du royaume. Cette situation changea avec la naissance de Kaelan Valenor, fils du roi Alaric IV d'Alestia. Pour la première fois dans l’histoire connue, les Monts reconnurent officiellement un Valenor comme seul héritier légitime du trône. Mais cette reconnaissance fut accompagnée d’une injonction terrible : ''Kaelan devra renverser son propre père et régner à sa place''. Cette injection visait la restauration de la grandeur et de la splendeur d'Alestia par Kaelan. Les premiers membres de la lignée Valenor alors  jugée indigne au règne avait toutefois recu la reconnaissance des Monts pour leur détermination. Kaelan refusa immédiatement. Non pas par faiblesse ou par peur, mais parce qu’il avait une confiance totale en son père et refusait de croire qu’il devait être détrôné. Pourtant, au fil des voyages qu’il effectuait avec sa mère à travers le royaume, Kaelan découvrit la souffrance du peuple : des villages abandonnés, des familles affamées, des abus commis par certains nobles et une misère grandissante dans plusieurs régions d’Alestia. Peu à peu, le doute s’installa dans son esprit. <br> <br> Le refus de Kaelan fut considéré comme un affront direct aux Monts Astreyl. Personne avant lui n’avait osé rejeter une reconnaissance ou une injonction venant des montagnes. Depuis ce jour, les Monts sont devenus silencieux. Un silence inhabituel, presque inquiétant. Vinicius lui-même affirme que lorsque les Monts cessent de parler, cela signifie généralement qu’un événement ancien et dangereux est sur le point de se réveiller."
    }
    else if (action === 'centre') {
        img_center.src = "Le Cœur Enseveli.png"
        title.innerHTML = "Le Cœur Enseveli : Les Déflagrations des Artéfacts "
        texte.innerHTML = `Il y a environ 5000 Cycles une fragment céleste percuta les terres, ce fragment abritais en son coeur quelque chose que les légendes qualifient ''d'indescriptible'' qui se fera appeler ''Le Coeur Enseveli''. Au moment même où l'impact eu lieu une chaine de montagnes se formèrent en sortant du sol presque instantannément. Les anciens peuples vivants sur place le nommèrent ''Les Monts d'Astreyl''. 
<br> 
Après cet impact, les terres, les mers et le ciel auraient été déformés par une force incontrôlable. Ce sont ''Les Déflagrations des Artéfacts''. L'origine de cette force proviendrait du Coeur Enseveli d'Astreyl, foyer constant d'un déséquilibre entre la création et la destruction. La magie y était tellement concentré qu'un homme seul ne pût pas parvenir jusqu'au centre du Coeur Enseveli. Des personnes se distinguant par leur courage se mirent en quête de trouver le centre des Monts, convancus qu'à plusieurs il y parviendront, il se firent appelés les premiers gardiens.
<br> <br> 
Vers le Cycle 2450, le souverain Altherys Valenor chercha à exploiter directement le pouvoir des Monts Astreyl. Obnubilé par l’idée de maîtriser l’Astre, il mena plusieurs expéditions interdites au sein des profondeurs sacrées des Monts. Cependant, ils ignoraient qu’en séparant les Artéfacts des Monts d’Astreyl, ils venaient de commettre un affront qui ne serait jamais oublié. Une vengeance devait s’abattre 2550 Cycles plus tard sur la cité futur qui n'existait même pas encore dans l'esprit des anciens peuples. Un présage que Vinicius est parvenu à déchiffrer. Depuis ce jour, les Monts comprirent que leur pouvoir pouvait être divisé, manipulé, fragmenté et soumis à la volonté humaine.
<br> <br> 
Mais selon Vinicius, le silence actuel des Monts est différent de tout ce qui a été observé auparavant. Habituellement, lorsqu’un affront est commis, les Monts réagissent à travers des signes : des tremblements légers, des fissures lumineuses dans les pierres d’Astreyl, des tempêtes soudaines ou des rêves transmis aux gardiens. Pourtant, depuis le refus de Kaelan, plus rien. Aucun signe. Aucun jugement. Aucun avertissement.
<br> <br> 
C’est précisément ce silence qui inquiète Vinicius, d'autres Déflagrations des Artéfact à cause de ce présage qui pourrait rayer de la surface du monde Alestia et tous les Alstéens & Alestéennes.
<br> <br> 
Il pense que les Monts ne jugent plus seulement les hommes. Ils attendent quelque chose.
<br> <br> 
Selon une ancienne prophétie interdite, si un héritier reconnu refuse totalement le destin imposé par les Monts, alors l’équilibre entre création et destruction commence lentement à se rompre. Et lorsque cet équilibre disparaît, le Cœur Enseveli peut commencer à se réveiller sous les Monts Astreyl.
<br> <br> 
Personne ne sait réellement ce qu’est cette chose. Pas même les gardiens.
<br><br> 
Certains pensent qu’il s’agit d’une conscience ancienne capable de remodeler le monde entier. D’autres affirment qu’il ne s’agit pas d’un être vivant, mais d’une force pure, impossible à contrôler, née avant même les royaumes. Les textes les plus anciens la décrivent parfois comme “ce qui existait avant la lumière et avant la fin”.
<br><br> 
Vinicius craint surtout une chose : que le Bracelet et la Bague n’aient jamais été conçus pour protéger le monde… mais pour empêcher cette ancienne puissance de retrouver sa forme originelle.
<br><br> 
Et si cela est vrai, alors le refus de Kaelan pourrait être le premier événement d’une catastrophe annoncée depuis des millénaires.`;
    }
    else if (action === 'reload') {
        img_center.src = "NOCTERIS Vinicius  L’Ombre d’Astreyl.png"
        title.innerHTML = "Vinicius : L'Ultime Gardien des Secrets"
        texte.innerHTML = "Il est le dernier désigné par l'ancien sage et Astreyl. Aisni, il veille sur les connaissances anciennes et tente de comprendre les signes laissés par les montagnes, mais même lui affirme que les Monts restent impossibles à prévoir. <br> Selon Vinicius, les Monts Astreyl ne sont pas seulement des montagnes. Ils seraient les derniers sceaux visibles d’une entité ancienne que les premiers peuples d’Alestia appelaient : <br> <br>  Le Cœur Enseveli. <br> <br>  Très peu de textes parlent réellement de cette existence, car la majorité des archives ont été détruites ou volontairement cachées par les anciens gardiens. Même Vinicius ne possède que des fragments incomplets transmis par les sages précédents. Vinicius refuse catégoriquement de déformer l’histoire. Avec les quelques archives qu’il possède encore, il tente de reconstruire le passé d’Alestia avec une authenticité absolue, sans invention, sans mensonge et sans interprétation volontairement modifiée. Selon lui, la vérité des Monts est déjà suffisamment dangereuse pour ne jamais avoir besoin d’être exagérée. <br> <br> Selon les récits qu’il a pu rassembler, bien avant la naissance du royaume d’Alestia, le monde aurait traversé une période appelée les Déflagrations des Artéfacts. À cette époque, les terres, les mers et le ciel lui-même auraient été déformés par une force incontrôlable née d’un déséquilibre entre la création et la destruction."
        state = 'destruction';
        img_center.classList.remove("grande-image");
    }
}