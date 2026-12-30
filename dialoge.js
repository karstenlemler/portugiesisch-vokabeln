// Je Zeile: Gegenüber (PT/DE), eigener Satz (PT/DE).
const scenes = [
  ["Bäckerei", "Na padaria", "nata", "Mit „Queria …“ bestellst du höflich. Ein Törtchen ist ein pastel de nata, mehrere heißen pastéis de nata.", [
    ["Bom dia! O que vai ser?", "Guten Morgen! Was darf es sein?", "Queria dois pastéis de nata, por favor.", "Ich hätte gern zwei Pastéis de Nata, bitte."],
    ["É para comer aqui?", "Zum Hieressen?", "Não, é para levar.", "Nein, zum Mitnehmen."],
    ["Mais alguma coisa?", "Sonst noch etwas?", "Tem pão de mistura?", "Haben Sie Mischbrot?"],
    ["Temos, sim. Quer um pão inteiro?", "Ja. Möchten Sie ein ganzes Brot?", "Só metade, por favor.", "Nur die Hälfte, bitte."],
    ["Quer que corte o pão?", "Soll ich das Brot schneiden?", "Sim, em fatias finas, se faz favor.", "Ja, bitte in dünne Scheiben."]
  ]],
  ["Restaurant", "No restaurante", "plate", "„A ementa“ ist in Portugal die Speisekarte. Mit „O que recomenda?“ fragst du nach einer Empfehlung.", [
    ["Boa noite! Tem reserva?", "Guten Abend! Haben Sie reserviert?", "Não. Tem uma mesa para duas pessoas?", "Nein. Haben Sie einen Tisch für zwei?"],
    ["Sim. Preferem ficar lá dentro ou na esplanada?", "Ja. Lieber drinnen oder draußen auf der Terrasse?", "Na esplanada, se faz favor.", "Auf der Terrasse, bitte."],
    ["O que desejam beber?", "Was möchten Sie trinken?", "Uma garrafa de água sem gás, por favor.", "Eine Flasche stilles Wasser, bitte."],
    ["Já sabem o que vão comer?", "Wissen Sie schon, was Sie essen möchten?", "Qual é o prato do dia?", "Was ist das Tagesgericht?"],
    ["Hoje temos dourada grelhada.", "Heute gibt es gegrillte Dorade.", "Para mim, a dourada, por favor.", "Für mich die Dorade, bitte."],
    ["Desejam mais alguma coisa?", "Wünschen Sie sonst noch etwas?", "A conta, se faz favor.", "Die Rechnung, bitte."]
  ]],
  ["Café", "No café", "cup", "„Um café“ ist meist ein Espresso. Ein „galão“ ist Milchkaffee im Glas, eine „meia de leite“ kommt in der Tasse.", [
    ["Boa tarde! O que deseja?", "Guten Tag! Was wünschen Sie?", "Queria uma meia de leite.", "Ich hätte gern einen Milchkaffee in der Tasse."],
    ["Com leite normal?", "Mit normaler Milch?", "Tem leite sem lactose?", "Haben Sie laktosefreie Milch?"],
    ["Temos. E para comer?", "Ja. Und zum Essen?", "Uma torrada com manteiga, por favor.", "Einen Toast mit Butter, bitte."],
    ["Quer açúcar?", "Möchten Sie Zucker?", "Sem açúcar, por favor.", "Ohne Zucker, bitte."],
    ["São quatro euros.", "Das macht vier Euro.", "Posso pagar com cartão?", "Kann ich mit Karte bezahlen?"]
  ]],
  ["Bahnhof", "Na estação", "train", "In Portugal heißt der Zug „comboio“. „Só ida“ ist die einfache Fahrt, „ida e volta“ die Hin- und Rückfahrt.", [
    ["Bom dia! Para onde vai?", "Guten Morgen! Wohin fahren Sie?", "Queria um bilhete para o Porto.", "Ich hätte gern eine Fahrkarte nach Porto."],
    ["Só ida ou ida e volta?", "Einfach oder hin und zurück?", "Só ida, por favor.", "Nur die Hinfahrt, bitte."],
    ["Para quando?", "Für wann?", "A que horas sai o próximo comboio?", "Wann fährt der nächste Zug ab?"],
    ["Sai às dez e meia.", "Er fährt um halb elf ab.", "É direto ou tenho de mudar de comboio?", "Fährt er direkt oder muss ich umsteigen?"],
    ["É direto. Aqui tem o bilhete.", "Er fährt direkt. Hier ist Ihre Fahrkarte.", "De que linha sai o comboio?", "Von welchem Gleis fährt der Zug ab?"]
  ]],
  ["Hotel", "No hotel", "bed", "„Pequeno-almoço“ bedeutet Frühstück. Bei der Ankunft kannst du „Tenho uma reserva em nome de …“ mit deinem Namen ergänzen.", [
    ["Boa tarde. Em que posso ajudar?", "Guten Tag. Wie kann ich helfen?", "Tenho uma reserva para duas noites.", "Ich habe eine Reservierung für zwei Nächte."],
    ["Pode mostrar-me o seu passaporte?", "Können Sie mir Ihren Reisepass zeigen?", "Claro, aqui está.", "Natürlich, hier ist er."],
    ["O seu quarto fica no segundo andar.", "Ihr Zimmer ist im zweiten Stock.", "Onde fica o elevador?", "Wo ist der Aufzug?"],
    ["Ali à direita. Aqui tem a chave.", "Dort rechts. Hier ist der Schlüssel.", "O pequeno-almoço está incluído?", "Ist das Frühstück inbegriffen?"],
    ["Sim, das sete às dez.", "Ja, von sieben bis zehn.", "Qual é a palavra-passe do Wi-Fi?", "Wie lautet das WLAN-Passwort?"]
  ]],
  ["Markt", "No mercado", "fruit", "Mit „Quanto custa …?“ fragst du nach dem Preis einer Sache. Bei mehreren sagst du „Quanto custam …?“", [
    ["Bom dia! Temos fruta fresca.", "Guten Morgen! Wir haben frisches Obst.", "Quanto custa o quilo de laranjas?", "Was kostet ein Kilo Orangen?"],
    ["Dois euros. Quantos quilos quer?", "Zwei Euro. Wie viele Kilo möchten Sie?", "Meio quilo, por favor.", "Ein halbes Kilo, bitte."],
    ["Quer provar um figo?", "Möchten Sie eine Feige probieren?", "Sim, posso provar este?", "Ja, kann ich diese hier probieren?"],
    ["Claro! São muito doces.", "Klar! Sie sind sehr süß.", "Levo também quatro figos.", "Ich nehme auch vier Feigen."],
    ["Precisa de um saco?", "Brauchen Sie eine Tüte?", "Não, trouxe o meu.", "Nein, ich habe meine eigene mitgebracht."]
  ]],
  ["Weg fragen", "Na rua", "map", "„À direita“ heißt rechts, „à esquerda“ links. „Sempre em frente“ bedeutet immer geradeaus.", [
    ["Precisa de ajuda?", "Brauchen Sie Hilfe?", "Sim, onde fica a paragem de autocarro?", "Ja, wo ist die Bushaltestelle?"],
    ["Siga em frente e vire à esquerda.", "Gehen Sie geradeaus und biegen Sie links ab.", "Pode repetir mais devagar?", "Können Sie das langsamer wiederholen?"],
    ["Em frente e depois à esquerda.", "Geradeaus und dann links.", "É longe daqui?", "Ist es weit von hier?"],
    ["Não, são cinco minutos a pé.", "Nein, fünf Minuten zu Fuß.", "Pode mostrar-me no mapa?", "Können Sie es mir auf der Karte zeigen?"],
    ["É aqui, ao lado do banco.", "Hier, neben der Bank.", "Muito obrigado pela ajuda! / Muito obrigada pela ajuda!", "Vielen Dank für die Hilfe!"]
  ]],
  ["Apotheke", "Na farmácia", "bag", "„Tenho …“ heißt „Ich habe …“. Für Schmerzen kannst du auch „Dói-me …“ mit dem Körperteil verbinden.", [
    ["Bom dia. O que se passa?", "Guten Morgen. Was ist los?", "Dói-me a garganta.", "Mir tut der Hals weh."],
    ["Há quanto tempo?", "Seit wann?", "Desde ontem à noite.", "Seit gestern Abend."],
    ["Tem febre?", "Haben Sie Fieber?", "Não sei. Tem um termómetro?", "Ich weiß es nicht. Haben Sie ein Thermometer?"],
    ["Sim. Precisa de mais alguma coisa?", "Ja. Brauchen Sie sonst noch etwas?", "Há um centro de saúde aqui perto?", "Gibt es hier in der Nähe ein Gesundheitszentrum?"],
    ["Sim, na rua ao lado.", "Ja, in der Nebenstraße.", "Pode escrever a morada, por favor?", "Können Sie bitte die Adresse aufschreiben?"]
  ]]
].map(([title, name, art, hint, rows]) => ({
  title, name, art, hint,
  lines: rows.map(([cue, meaning, pt, de]) => ({cue, meaning, pt, de, scene: title}))
}));
const phrases = scenes.flatMap(s => s.lines);
