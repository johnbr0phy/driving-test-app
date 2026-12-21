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
    ('In a Massachusetts public place, what level of danger can excuse taking a particular escape route before using deadly force under Commonwealth v. Pike?',
     'A risk to personal safety',
     ['A near certainty of fatal injury', 'A near certainty of permanent injury', 'A risk to personal property'],
     'The duty extends to every reasonable avenue of escape. It does not require retreat at the cost of personal safety.', 'Use of force: Commonwealth v. Pike, 428 Mass. 393, 396-398'),
    ('In Commonwealth v. Kendrick, what detail of the doorway did the Massachusetts court identify as relevant to the self-defense claim?',
     'How much room there was to move away',
     ['How well the outside steps were lit', 'How easily the door could be locked', 'How far the door opened into the room'],
     'The court directed jurors to consider the space for maneuvering or escaping from the doorway.', 'Use of force: Commonwealth v. Kendrick, 351 Mass. 203, 212'),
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
