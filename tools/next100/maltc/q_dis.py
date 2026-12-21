P3 = "Use of force: Mass. District Court Model Jury Instruction 9.262, proposition three (reasonable steps to avoid combat)"
P3N = "Use of force: Mass. District Court Model Jury Instruction 9.261, proposition three"
P5 = "Use of force: Mass. District Court Model Jury Instruction 9.262, proposition five (first aggressor)"
H1A = "Handling: CA DOJ FSC Study Guide ch. 1, additional safety points"

Q = [
    ("Outside the home, what must a person do before resorting to deadly force in self-defense?",
     "Try all reasonable means of avoiding combat",
     ["Fire one warning shot into the ground", "Announce that they hold a license to carry", "Wait until the attacker lands a blow"],
     "The Commonwealth can defeat self-defense by proving the defendant did not use or attempt to use all proper and reasonable means in the circumstances to avoid physical combat.", P3),
    ("An armed license holder is threatened in a parking lot and could safely drive away. What does Massachusetts law expect?",
     "That he retreat",
     ["That he stand his ground", "That he draw and give a warning", "That he hold the man for police"],
     "Outside the castle law, a person must retreat unless they reasonably believe they cannot safely do so.", P3),
    ("When is a person outside the home excused from retreating before using deadly force?",
     "When they reasonably think it unsafe",
     ["When they are lawfully carrying a firearm", "When the other person spoke first", "When they are standing on a public street"],
     "A person must retreat unless they reasonably believe they cannot safely do so. They need not place themselves in danger to escape.", P3),
    ("How far must a person go in trying to escape before using force in self-defense?",
     "Only as far as they safely can",
     ["Through every exit short of death", "At least one full city block", "Until they reach a locked building"],
     "A person need not place themselves in danger or use every means of escape short of death before resorting to self-defense.", P3),
    ('Which circumstance does Massachusetts instruction 9.262 expressly list for deciding whether someone took reasonable steps to avoid combat before using deadly force outside the home?',
     'How much room there was to move away',
     ['How many bystanders offered to mediate', 'How long the verbal dispute lasted', 'How loudly the people involved were speaking'],
     'Jurors consider the room available to maneuver or escape along with the location, the people’s physical abilities and any weapons used.', P3),
    ("Does the duty to avoid a fight apply when only non-deadly force is used?",
     "Yes, before force of any kind",
     ["No, only before deadly force", "No, only when a weapon is in hand", "Yes, but only if they struck first"],
     "For non-deadly force too, the Commonwealth can defeat self-defense by proving the defendant did not take all reasonable steps to avoid physical combat before resorting to force.", P3N),
    ("A man who started a confrontation wants to end it. Besides backing away in good faith, what must he do?",
     "Clearly show he means to stop",
     ["Keep his weapon pointed at the other man", "Leave without a word or a sign", "Wait for the other man to back down"],
     "A first aggressor must withdraw in good faith and clearly communicate, by words or conduct, the intention to withdraw and end the confrontation without further force.", P5),
    ("A license holder feels a roadside argument turning heated. Which choice fits both the safety rules and the duty to avoid combat?",
     "Leave, and keep hands off the gun",
     ["Show the gun so the other driver backs off", "Rest a hand on the grip while talking", "Step closer to settle it face to face"],
     "The handling rules say never to handle a firearm when angry, and the law expects a person to use all reasonable means to avoid physical combat, including leaving when that is safe.", P3 + "; " + H1A),
]
